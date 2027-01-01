import { describe, expect, it } from "vitest";
import { groupOf, readKey, routineText } from "@/lib/classify";

describe("議案の番号", () => {
  it.each([
    ["議66", "g66", "議案第66号"],
    ["議提4", "gt4", "議員提出議案第4号"],
    ["委提1", "it1", "委員会提出議案第1号"],
    ["同2〜15", "d2-15", "同意第2〜15号"],
  ])("%s", (key, slug, number) => expect(readKey(key)).toEqual({ slug, number }));
  it("知らない番号で止まる", () => expect(() => readKey("報3")).toThrow("読めません"));
});

describe("種類", () => {
  it.each([
    ["承2", "専決処分(合志市税条例等の一部を改正する条例の制定)の承認", "条例"],
    ["承4", "専決処分(令和6年度合志市一般会計補正予算(第6号)の決定)の承認", "予算"],
    ["委提3", "学校教職員の充足と教育環境の充実を求める意見書", "意見書・請願"],
    ["議64", "財産の取得", "契約・財産・裁判"],
    ["議46", "合志市道路線の廃止", "その他"],
    ["諮1", "人権擁護委員候補者の推薦につき意見を求めること", "人事"],
  ])("%s", (key, official, want) => expect(groupOf(key, official)).toBe(want));
});

describe("名前から作る見出し", () => {
  const title = (key: string, official: string) => routineText(key, official)?.title ?? null;
  it("工業用水道と下水道を、水道とまちがえない", () => {
    expect(title("議1", "令和6年度合志市工業用水道事業会計補正予算(第1号)")).toBe(
      "工業用水道の2024年度の予算を変える議案",
    );
    expect(title("議1", "令和6年度合志市下水道事業会計予算")).toBe("下水道の2024年度の予算を決める議案");
  });
  it("利益の使いみちがある決算", () =>
    expect(title("認7", "令和7年度合志市水道事業会計利益の処分及び決算")).toBe(
      "水道の2025年度の決算と、利益の使いみちを認める議案",
    ));
  it("一般会計の予算と条例は、作らずに人の説明を求める", () => {
    expect(title("議1", "令和6年度合志市一般会計予算")).toBeNull();
    expect(title("議1", "合志市介護保険条例の一部を改正する条例")).toBeNull();
  });
});
