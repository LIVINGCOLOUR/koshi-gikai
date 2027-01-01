import { describe, expect, it } from "vitest";
import type { VoteRow } from "@/lib/types";
import { checkRow, isSplit, markOf, resultOf, voteLabel } from "@/lib/votes";

const row = (over: Partial<VoteRow> = {}): VoteRow => ({
  key: "議1",
  official: "条例",
  result: "可",
  yes: 2,
  no: 1,
  unanimous: false,
  marks: ["yes", "no", "yes"],
  ...over,
});

describe("賛否の照合", () => {
  it("印・人数・結果が合えば通る", () => expect(checkRow(row(), 3)).toBeNull());
  it("人数が1つずれたら止まる", () => expect(checkRow(row({ yes: 3 }), 3)).toMatch("合いません"));
  it("印が1人分足りなければ止まる", () =>
    expect(checkRow(row({ marks: ["yes", "no"] }), 3)).toMatch("2人分"));
  it("全会一致なのに反対がいれば止まる", () =>
    expect(checkRow(row({ unanimous: true, marks: [] }), 3)).toMatch("全会一致なのに"));
  it("全会一致なのに人数が足りなければ止まる", () =>
    expect(checkRow(row({ unanimous: true, marks: [], no: 0 }), 3)).toMatch("賛成が2人"));
  it("賛成が多いのに否決なら止まる", () => expect(checkRow(row({ result: "否" }), 3)).toMatch("食い違い"));
  it("知らない結果の記号で止まる", () => expect(checkRow(row({ result: "?" }), 3)).toMatch("知りません"));
  it("同数は勝手に決めない", () =>
    expect(checkRow(row({ yes: 1, marks: ["yes", "no", "absent"] }), 3)).toMatch("同数"));
});

describe("賛否の言葉", () => {
  it("全会一致", () => expect(voteLabel(row({ unanimous: true, marks: [], no: 0 }))).toBe("全員が賛成"));
  it("欠席がいても、いた人が全員賛成", () =>
    expect(voteLabel(row({ no: 0, marks: ["yes", "yes", "absent"] }))).toBe("全員が賛成・欠席1"));
  it("退席した人がいれば、全員とは言わない", () =>
    expect(voteLabel(row({ no: 0, marks: ["yes", "yes", "left"] }))).toBe("賛成2・反対0・退席1"));
  it("割れたのは、賛成と反対の両方がいるときだけ", () => {
    expect(isSplit(row())).toBe(true);
    expect(isSplit(row({ no: 0, marks: ["yes", "yes", "left"] }))).toBe(false);
  });
  it.each([
    ["可", "可決", true],
    ["可認", "認定", true],
    ["否", "否決", false],
    ["不", "不採択", false],
  ])("%s → %s", (result, label, passed) => expect(resultOf(row({ result }))).toEqual({ label, passed }));
});

describe("だれの印か", () => {
  const before = { voters: ["あ", "い", "う"], chair: "え" };
  const after = { voters: ["え", "い", "う"], chair: "あ" };
  it("議長が代わって席がずれても、名前で引く", () => {
    const votes = row({ marks: ["no", "yes", "yes"] });
    expect(markOf(votes, before, "あ")).toBe("no");
    expect(markOf(votes, before, "え")).toBeNull();
    expect(markOf(votes, after, "え")).toBe("no");
    expect(markOf(votes, after, "あ")).toBeNull();
  });
  it("表にいない人で止まる", () => expect(() => markOf(row(), before, "お")).toThrow("表にいません"));
});
