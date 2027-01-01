import { describe, expect, it } from "vitest";
import { type ListItem, search } from "@/lib/list-item";

const item = (title: string, over: Partial<ListItem> = {}): ListItem => ({
  slug: title,
  group: "条例",
  theme: "子育て・教育",
  title,
  official: "",
  when: "2024年7月の議会",
  result: "可決",
  votes: "",
  split: false,
  passed: true,
  ...over,
});
const items = [
  item("学校給食を無料にする請願", { split: true }),
  item("ごみ袋の値段", { theme: "ごみ・環境" }),
  item("タブレットを買う議案"),
];
const find = (words: string, theme = "", splitOnly = false) =>
  search(items, { words, theme, splitOnly }).map((b) => b.title);

describe("議案を探す", () => {
  it("何も入れなければ全部", () => expect(find("")).toHaveLength(3));
  it("空白で区切った言葉を、両方ふくむ", () => {
    expect(find("給食　請願")).toEqual(["学校給食を無料にする請願"]);
    expect(find("給食 ごみ")).toEqual([]);
  });
  it("ひらがなでもカタカナが見つかる", () => expect(find("たぶれっと")).toEqual(["タブレットを買う議案"]));
  it("全角の数字でも見つかる", () => expect(find("２０２４年")).toHaveLength(3));
  it("テーマと賛否を重ねてしぼる", () => {
    expect(find("", "ごみ・環境")).toEqual(["ごみ袋の値段"]);
    expect(find("", "ごみ・環境", true)).toEqual([]);
    expect(find("", "", true)).toEqual(["学校給食を無料にする請願"]);
  });
});
