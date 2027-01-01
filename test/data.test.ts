import { describe, expect, it } from "vitest";
import { MEMBERS, plainName } from "@/data/members";
import { QUESTIONS } from "@/data/questions/r8-3";
import {
  BILLS,
  findBill,
  LATEST,
  PICKUPS,
  plainSession,
  relatedBill,
  SESSIONS,
  SPLIT_BILLS,
} from "@/lib/bills";
import type { Mark } from "@/lib/types";
import { markOf } from "@/lib/votes";

const names = (slug: string, mark: Mark) => {
  const { votes, session } = findBill(slug);
  return MEMBERS.filter((m) => markOf(votes, session, plainName(m)) === mark).map((m) => m.name);
};

// 数は、表の行を別のやり方（右端の「長 18 0」の行を数える）で数えたもの
it("23の議会・427件がそろっている", () => {
  expect(SESSIONS).toHaveLength(23);
  const byIssue: Record<number, number> = {};
  for (const b of BILLS) byIssue[b.session.issue] = (byIssue[b.session.issue] ?? 0) + 1;
  expect(byIssue).toEqual({
    70: 26,
    71: 23,
    72: 29,
    73: 45,
    74: 16,
    75: 29,
    76: 34,
    77: 36,
    78: 28,
    79: 31,
    80: 32,
    81: 37,
    82: 33,
    83: 28,
  });
});

it("新しい順に並び、いちばん新しい定例会がトップに出る", () => {
  expect(LATEST.session.id).toBe("r8-3");
  expect(SESSIONS.at(-1)?.session.plain).toBe("2023年5月の臨時の議会");
});

it("どの議会の表にも、いまの議員19人がそろっている", () => {
  const want = MEMBERS.map(plainName).sort();
  for (const { session } of SESSIONS) expect([...session.voters, session.chair].sort()).toEqual(want);
});

// 正解は、議会だよりの画像を目で見て書いたもの
describe("だれが反対したか", () => {
  it("第83号 ごみ袋と、2つの意見書", () => {
    expect(names("r8-3-g66", "no")).toEqual(["濱元 幸一郎"]);
    expect(names("r8-3-gt5", "no")).toEqual(["中元 緑", "大塚 薫", "濱元 幸一郎", "上田 欣也"]);
    expect(names("r8-3-gt4", "no")).toHaveLength(13);
  });
  it("第75号 議長が代わる前の席でも、同じ人を指す", () =>
    expect(names("r6-3-g53", "no")).toEqual(["濱元 幸一郎"]));
  it("第82号 欠席した人", () => expect(names("r8-2-rinji-s2", "absent")).toEqual(["辻 大二郎"]));
});

it("誤植を直した議案は、結果が正しく、注がつく", () => {
  expect(findBill("r7-2-g41").votes.result).toBe("可");
  expect(findBill("r7-2-g41").note).toContain("可決");
});

it("アドレスが重ならず、関連する議案は互いを指す", () => {
  expect(new Set(BILLS.map((b) => b.slug)).size).toBe(BILLS.length);
  for (const b of BILLS) {
    const other = relatedBill(b);
    if (other) expect(relatedBill(other)?.slug).toBe(b.slug);
  }
});

it("目玉は1番から順に並ぶ", () => expect(PICKUPS.map((b) => b.pickup)).toEqual([1, 2, 3, 4]));
it("割れた議案には、賛成と反対の両方がいる", () => {
  expect(SPLIT_BILLS.length).toBeGreaterThan(40);
  for (const b of SPLIT_BILLS) expect(b.votes.yes * b.votes.no).toBeGreaterThan(0);
});
it("質問した人は、いまの議員で、重ならない", () => {
  expect(new Set(QUESTIONS.map((q) => q.name)).size).toBe(QUESTIONS.length);
  for (const q of QUESTIONS) expect(MEMBERS.some((m) => m.name === q.name)).toBe(true);
});
it("説明が長すぎず、空でもない", () => {
  for (const b of BILLS) {
    expect(b.title.length, b.slug).toBeLessThanOrEqual(40);
    expect(b.lead.length, b.slug).toBeGreaterThan(5);
  }
});

it.each([
  ["定例会", "6月14日〜7月5日", "2024年6月の議会"],
  ["定例会", "2月20日〜3月15日", "2024年3月の議会"],
  ["定例会", "1月30日〜2月20日", "2024年2月の議会"],
  ["臨時会", "4月30日", "2024年4月の臨時の議会"],
])("%s %s → %s", (kind, period, want) =>
  expect(plainSession({ id: "r6-1", name: `令和6年第1回${kind}`, period }).plain).toBe(want),
);
