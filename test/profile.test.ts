import { describe, expect, it } from "vitest";
import { COMMITTEES, FACTIONS, NO_FACTION, SPEAKER } from "@/data/council-seats";
import { MEMBERS } from "@/data/members";
import { PROFILES } from "@/data/profiles";
import { committeesOf, councilRoleOf, factionOf } from "@/lib/profile";

const names = MEMBERS.map((m) => m.name) as string[];

it("会派の表に、19人が1回ずついる", () => {
  const all = [...FACTIONS.flatMap((f) => Object.keys(f.members)), ...NO_FACTION, SPEAKER];
  expect([...all].sort()).toEqual([...names].sort());
});

it("会派の人数が、会派別構成表と同じ", () => {
  expect(FACTIONS.map((f) => [f.name, Object.keys(f.members).length])).toEqual([
    ["九思会", 12],
    ["日本共産党合志市議団", 1],
    ["公明党", 1],
    ["立志会", 1],
  ]);
});

describe("プロフィール", () => {
  const all = Object.values(PROFILES);
  // 市の広報（2023年6月号）の顔ぶれ：1期3人、2期5人、3期3人、4期2人、5期3人、6期3人
  it("19人いて、期数ごとの人数が広報と同じ", () => {
    expect(Object.keys(PROFILES)).toEqual(names);
    expect([1, 2, 3, 4, 5, 6].map((n) => all.filter((p) => p.terms === n).length)).toEqual([
      3, 5, 3, 2, 3, 3,
    ]);
  });
  // 開票結果の当選者19人のうち、党の届け出は2人
  it("届け出の党派が、開票結果と同じ", () => {
    expect(all.filter((p) => p.party !== "無所属").map((p) => p.party)).toEqual(["公明党", "日本共産党"]);
  });
  it("住所・電話・生まれた日・年齢・家族を載せない", () => {
    const text = JSON.stringify(all.map(({ link, ...rest }) => rest));
    expect(text).not.toMatch(/\d{2,4}-\d{2,4}|〒|番地|在住|生まれ|歳|才|[妻夫父母娘]|息子|長男|長女|の子/);
  });
});

// 人数は、市議会構成表に印刷された番号の最後
it("委員会の人数が、表と同じ", () => {
  const size = COMMITTEES.map((c) => [c.chair, c.vice, ...c.members]);
  expect(size.map((m) => m.length)).toEqual([6, 6, 6, 7, 18, 6, 7, 7]);
  for (const members of size) {
    expect(new Set(members).size).toBe(members.length);
    for (const name of members) expect(names).toContain(name);
  }
});

it("3つの常任委員会に、議長のほかの18人が1回ずついる", () => {
  const all = COMMITTEES.slice(0, 3).flatMap((c) => [c.chair, c.vice, ...c.members]);
  expect([...all].sort()).toEqual(names.filter((n) => n !== SPEAKER).sort());
});

describe("見せ方", () => {
  it("役があれば、かっこで添える", () => {
    expect(factionOf("坂本 武人")).toBe("九思会（代表）");
    expect(factionOf("村上 香織")).toBe("九思会");
    expect(committeesOf("大塚 薫")[0]).toBe("総務常任委員会（副委員長）");
  });
  it("議長と無会派", () => {
    expect(factionOf("青木 照美")).toContain("議長のため");
    expect(factionOf("上田 欣也")).toBe("なし（無会派）");
    expect(councilRoleOf("来海 恵子")).toBe("副議長");
    expect(councilRoleOf("大塚 薫")).toBeNull();
  });
});
