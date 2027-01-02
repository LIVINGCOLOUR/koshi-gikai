import assert from "node:assert/strict";
import test from "node:test";
import { handle } from "../api/contact.js";
import { canReceive, clean, domainOf, isHuman } from "../server/contact-rules.js";

const good = { subject: "件名", body: "本文\n2行目", reply: "a@example.jp" };
test("件名・本文・メールは、どれも要る", () => {
  assert.deepEqual(clean({ ...good, subject: " 件名 " }), good);
  for (const k of Object.keys(good))
    for (const v of ["", "   ", undefined, 3, "あ".repeat(2001)])
      assert.equal(clean({ ...good, [k]: v }), null, `${k}=${String(v).slice(0, 5)}`);
  assert.equal(clean({ ...good, reply: "abc" }), null);
  assert.equal(clean(null), null);
  assert.equal(clean({ ...good, subject: "a\nb" }), null);
});
test("アドレスの形", () => {
  assert.equal(domainOf("a.b+c@Example.co.jp"), "example.co.jp");
  assert.equal(domainOf("a@日本語.jp"), "xn--wgv71a119e.jp");
  for (const m of [
    "abc",
    "a@b",
    "@example.jp",
    "a@@example.jp",
    "a b@example.jp",
    "a@example.jp/x",
    "a@example.jp?x=1",
    "a@example.",
    "a@example.jp,b@example.jp",
  ])
    assert.equal(domainOf(m), null, m);
});
test("人の確かめは、成功・この操作・このサイトの3つがそろったときだけ", () => {
  const ok = { success: true, action: "contact", hostname: "koshi-gikai.vercel.app" };
  assert.equal(isHuman(ok), true);
  for (const bad of [
    null,
    {},
    { ...ok, success: false },
    { ...ok, action: "login" },
    { ...ok, hostname: "evil.example" },
  ])
    assert.equal(isHuman(bad), false);
  const trial = { success: true, hostname: "example.com", metadata: { result_with_testing_key: true } };
  assert.equal(isHuman(trial, "127.0.0.1"), true);
  assert.equal(isHuman(trial, "koshi-gikai.vercel.app"), false);
  assert.equal(isHuman({ ...trial, metadata: {} }, "127.0.0.1"), false);
});
const dns = (table) => async (_, type) => table[type] ?? { Status: 0 };
test("メールを受け取れるドメインか", async () => {
  const mx = (data) => ({ MX: { Status: 0, Answer: [{ type: 15, data }] } });
  assert.equal(await canReceive("x", dns(mx("10 mail.x."))), "yes");
  assert.equal(await canReceive("x", dns(mx("0 ."))), "no");
  assert.equal(await canReceive("x", dns({ MX: { Status: 3 } })), "no");
  assert.equal(await canReceive("x", dns({ MX: { Status: 2 } })), "unknown");
  assert.equal(
    await canReceive("x", dns({ A: { Status: 0, Answer: [{ type: 1, data: "1.2.3.4" }] } })),
    "yes",
  );
  assert.equal(
    await canReceive("x", dns({ AAAA: { Status: 0, Answer: [{ type: 28, data: "::1" }] } })),
    "yes",
  );
  assert.equal(await canReceive("x", dns({})), "no");
  assert.equal(await canReceive("x", dns({ A: { Status: 2 } })), "unknown");
});

const env = {
  TURNSTILE_SECRET: "s",
  FORM_ACTION: "https://form.test/r",
  FORM_SUBJECT: "entry.1",
  FORM_BODY: "entry.2",
  FORM_REPLY: "entry.3",
};
const human = { success: true, action: "contact", hostname: "koshi-gikai.vercel.app" };
async function call(
  t,
  {
    input = { ...good, token: "t" },
    turnstile = human,
    mx = { Status: 0, Answer: [{ type: 15, data: "10 m." }] },
    form = 200,
    e = env,
  } = {},
) {
  const sent = [];
  t.mock.method(console, "error", () => {});
  t.mock.method(globalThis, "fetch", async (url, o) => {
    if (String(url).includes("siteverify")) return Response.json(turnstile);
    if (String(url).includes("dns-query")) {
      if (mx === "down") throw new Error("down");
      return Response.json(mx);
    }
    sent.push(Object.fromEntries(o.body));
    return new Response(null, { status: form });
  });
  const r = await handle(
    new Request("https://koshi-gikai.vercel.app/api/contact", {
      method: "POST",
      body: typeof input === "string" ? input : JSON.stringify(input),
    }),
    e,
  );
  t.mock.restoreAll();
  return { status: r.status, sent };
}
test("受け口：通るときだけ、フォームに1回送る", async (t) => {
  assert.deepEqual(await call(t), {
    status: 200,
    sent: [{ "entry.1": "件名", "entry.2": "本文\n2行目", "entry.3": "a@example.jp" }],
  });
  assert.equal((await call(t, { mx: "down" })).status, 200);
  const stop = [
    [{ turnstile: { success: false } }, 403],
    [{ turnstile: { success: false, "error-codes": ["timeout-or-duplicate"] } }, 403],
    [{ turnstile: { success: false, "error-codes": ["invalid-input-secret"] } }, 503],
    [{ input: good }, 403],
    [{ mx: { Status: 3 } }, 422],
    [{ input: "{" }, 400],
    [{ input: { ...good, token: "t", reply: "" } }, 400],
    [{ input: "x".repeat(20001) }, 413],
    [{ e: { ...env, FORM_REPLY: "" } }, 503],
  ];
  for (const [o, status] of stop) assert.deepEqual(await call(t, o), { status, sent: [] });
});
test("受け口：フォームが受け取らなければ、送れたと言わない", async (t) => {
  for (const form of [302, 400, 500]) assert.equal((await call(t, { form })).status, 502);
});
test("秘密の鍵：まわりの空白を落として使い、違うときも鍵そのものは記録に出さない", async (t) => {
  const logs = [];
  let used;
  t.mock.method(console, "error", (...a) => logs.push(a.join(" ")));
  t.mock.method(globalThis, "fetch", async (_, o) => {
    used = o.body.get("secret");
    return Response.json({ success: false, "error-codes": ["invalid-input-secret"] });
  });
  const request = new Request("https://koshi-gikai.vercel.app/api/contact", {
    method: "POST",
    body: JSON.stringify({ ...good, token: "t" }),
  });
  await handle(request, {
    ...env,
    TURNSTILE_SECRET: " himitsu\n",
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: "himitsu",
  });
  assert.equal(used, "himitsu");
  assert.match(logs.join("\n"), /"length":7,"isSiteKey":true/);
  assert.doesNotMatch(logs.join("\n"), /himitsu/);
});
