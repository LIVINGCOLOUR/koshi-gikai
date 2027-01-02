// お問い合わせの受け口（Vercel Functions）。人か → メールを受け取れるドメインか を確かめてから、Google フォームへ渡す。
// 設定（Vercel の環境変数）：TURNSTILE_SECRET、FORM_ACTION（…/formResponse）、FORM_SUBJECT・FORM_BODY・FORM_REPLY（entry.数字）
// フォームの場所はここだけが知っている。ページに書くと、確かめを飛ばして直接送りこまれるため
import { canReceive, clean, domainOf, isHuman } from "../server/contact-rules.js";

const NEEDED = ["TURNSTILE_SECRET", "FORM_ACTION", "FORM_SUBJECT", "FORM_BODY", "FORM_REPLY"];
const WAIT = 8000,
  MAX_BYTES = 20000;
const answer = (status, error) =>
  Response.json(error ? { error } : { ok: true }, { status, headers: { "Cache-Control": "no-store" } });

async function askTurnstile(env, token, ip) {
  if (typeof token !== "string" || !token || token.length > 2048) return null;
  const body = new URLSearchParams({ secret: env.TURNSTILE_SECRET.trim(), response: token });
  if (ip) body.set("remoteip", ip);
  const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body,
    signal: AbortSignal.timeout(WAIT),
  });
  return r.json();
}

async function lookup(name, type) {
  const r = await fetch(
    `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${type}`,
    { headers: { accept: "application/dns-json" }, signal: AbortSignal.timeout(WAIT) },
  );
  if (!r.ok) throw new Error(`dns ${r.status}`);
  return r.json();
}

async function toForm(env, mail) {
  const body = new URLSearchParams({
    [env.FORM_SUBJECT]: mail.subject,
    [env.FORM_BODY]: mail.body,
    [env.FORM_REPLY]: mail.reply,
  });
  const r = await fetch(env.FORM_ACTION, {
    method: "POST",
    body,
    redirect: "manual",
    signal: AbortSignal.timeout(WAIT),
  }); // ログインが要るフォームは別の所へ回されるので、追いかけずに失敗とする
  if (r.status !== 200) throw new Error(`form ${r.status}`);
}

// 通らなかった訳を記録する。鍵のまちがいは送る人には直せないので、「開き直して」と言わない
function refuse(checked, env) {
  const codes = checked?.["error-codes"] ?? [];
  const { action, hostname } = checked ?? {};
  console.error("人の確かめが通りません", JSON.stringify({ codes, action, hostname }));
  const wrongKey = codes.some((code) => code.endsWith("input-secret"));
  if (!wrongKey) return answer(403, "human");
  const key = env.TURNSTILE_SECRET.trim(); // 鍵そのものは出さず、取り違えを見分ける手がかりだけを残す
  const isSiteKey = key === env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  console.error("秘密の鍵が違います", JSON.stringify({ length: key.length, isSiteKey }));
  return answer(503, "server");
}

export async function handle(request, env) {
  const missing = NEEDED.filter((k) => !env[k]);
  if (missing.length) {
    console.error("設定が足りません", missing.join(" "));
    return answer(503, "server");
  }
  const text = await request.text();
  if (text.length > MAX_BYTES) return answer(413, "input");
  let input;
  try {
    input = JSON.parse(text);
  } catch {
    return answer(400, "input");
  }
  const mail = clean(input);
  if (!mail) return answer(400, "input");
  try {
    const checked = await askTurnstile(env, input.token, request.headers.get("x-real-ip"));
    if (!isHuman(checked, new URL(request.url).hostname)) return refuse(checked, env);
    const able = await canReceive(domainOf(mail.reply), lookup).catch(() => "unknown"); // 調べる側の不調で、まともな人を止めない
    if (able === "no") return answer(422, "mail");
    await toForm(env, mail);
  } catch (e) {
    console.error("送れませんでした", e.message);
    return answer(502, "server");
  } // 本文やアドレスは記録に出さない
  return answer(200);
}

export const POST = (request) => handle(request, process.env);
