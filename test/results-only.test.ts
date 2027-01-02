import { expect, it } from "vitest";
import { LATEST, SESSIONS } from "@/lib/bills";
import { PENDING } from "@/lib/results-only";

it("2026年12月の議会は、議案78〜102号と、諮問・委員会・議員の提出が1件ずつの28件", () => {
  const items = PENDING.find((s) => s.id === "r8-4")?.items ?? [];
  const bills = Array.from({ length: 25 }, (_, i) => `議${78 + i}`);
  expect(items.map((i) => i.key).sort()).toEqual([...bills, "諮2", "委提1", "議提6"].sort());
  expect(items.filter((i) => i.label === "可決")).toHaveLength(27);
  expect(items.find((i) => i.key === "諮2")?.label).toBe("適任");
});

it("賛否を載せた議会は、結果だけの一覧に残さない", () => {
  const done = SESSIONS.map((s) => s.session.id);
  for (const s of PENDING) expect(done).not.toContain(s.id);
});

it("市の一覧で分からない中身（金額・ボーナス・値上げ）を、資料なしで見出しに書かない", () => {
  // 確かめた資料（note）がある議案だけは、書いてよい。その資料へのリンクが画面に出る
  const items = PENDING.flatMap((s) => s.items);
  for (const item of items.filter((i) => !i.note)) expect(item.title).not.toMatch(/円|ボーナス|上げ|下げ/);
  for (const { note } of items) if (note) expect(note.source.url).toMatch(/^https:/);
});

it("結果だけの議会は、賛否のあるどの議会よりも新しく、先頭が最新になっている", () => {
  const order = (name: string) => {
    const [, year, nth] = /^令和(\d+)年第(\d)回定例会$/.exec(name) ?? [];
    return Number(year) * 10 + Number(nth);
  };
  const newest = PENDING.map((s) => order(s.name));
  expect(newest).toEqual([...newest].sort((a, b) => b - a));
  expect(newest.at(-1)).toBeGreaterThan(order(LATEST.session.name));
});

it("トップに出す議案は、可決したものだけ。一覧で分からない中身を書かない", () => {
  const picks = PENDING.find((s) => s.id === "r8-4")?.picks ?? [];
  expect(picks.map((p) => p.items.map((i) => i.slug))).toEqual([
    ["g79"],
    ["g92", "g93"],
    ["g102"],
    ["g101"],
    ["g88"],
  ]);
  for (const { text, items } of picks) {
    // 金額や上げ下げを書けるのは、確かめた資料（note）がある議案だけ
    if (!items.some((item) => item.note)) expect(text).not.toMatch(/円|ボーナス|上げ|下げ/);
    for (const item of items) expect(item.label).toBe("可決");
  }
});
