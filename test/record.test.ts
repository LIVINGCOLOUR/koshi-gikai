import { expect, it } from "vitest";
import { COMMITTEES, VICE_SPEAKER } from "@/data/council-seats";
import { MEMBERS, plainName } from "@/data/members";
import { ASKED, CANCELLED } from "@/data/questions";
import { ROLES } from "@/data/roles";
import { REGULARS, recordCells } from "@/lib/record";

const at = (name: string, state: string) =>
  recordCells(name)
    .filter((c) => c.state === state)
    .map((c) => `${c.year}-${c.month}`);
const posts = (name: string, id: string) => recordCells(name).find((c) => c.id === id)?.posts;

it("臨時会を入れず、今の任期の定例会を古い順に並べる", () => {
  const cells = recordCells("辻 藍").map((c) => `${c.year}-${c.month}`);
  expect([cells.length, cells[0], cells.at(-1)]).toEqual([14, "2023-6", "2026-9"]);
  expect(Object.keys(ASKED).sort()).toEqual(REGULARS.map((s) => s.id).sort());
});

// 市の「一般質問について」のページにある、質問通告者の人数（中止を除いたあとの数）
it("質問した人の数は、市が出した通告者の数と同じ", () => {
  const counts = REGULARS.map((s) => ASKED[s.id]?.length);
  expect(counts).toEqual([6, 7, 8, 7, 10, 4, 6, 8, 7, 6, 5, 5, 6, 6]);
});

it("質問は1人に1つ。名前は今の議員で、質問と答えがそろっている", () => {
  for (const asked of Object.values(ASKED)) {
    expect(new Set(asked.map((q) => q.name)).size).toBe(asked.length);
    for (const q of asked) {
      expect(MEMBERS.some((m) => m.name === q.name)).toBe(true);
      expect(q.pairs.length).toBeGreaterThan(0);
      for (const pair of q.pairs) expect(pair.q && pair.a).toBeTruthy();
    }
  }
});

it("どの議員も、マスを作れる（議長の議会に質問がない）", () => {
  const all = MEMBERS.flatMap((m) => recordCells(m.name));
  expect(all).toHaveLength(MEMBERS.length * 14);
  expect(all.filter((c) => c.state === "asked")).toHaveLength(Object.values(ASKED).flat().length);
});

it("議長や中止を「質問なし」と出さない", () => {
  expect(at("後藤 修一", "chair")).toHaveLength(8);
  expect(at("青木 照美", "chair")[0]).toBe("2025-6");
  expect(at("青木 照美", "asked")).toEqual(["2023-12", "2024-12"]);
  for (const name of CANCELLED["r7-4"] ?? []) expect(at(name, "cancelled")).toEqual(["2025-12"]);
});

it("役は、替わった議会で切りかわる", () => {
  expect([posts("澤田 雄二", "r7-1"), posts("澤田 雄二", "r7-2"), posts("澤田 雄二", "r7-3")]).toEqual([
    ["副議長", "委員長"],
    [],
    ["副委員長"],
  ]);
  expect(posts("辻 藍", "r5-2")).toEqual(["委員長"]);
  expect(posts("西嶌 隆博", "r8-3")).toEqual(["委員長"]);
});

it("いまの役は、議員のページの委員会の表と同じ", () => {
  const now = ROLES.filter((r) => r.to === REGULARS.at(-1)?.id).map((r) => `${r.body}/${r.post}/${r.name}`);
  const table = COMMITTEES.flatMap((c) => [`${c.name}/委員長/${c.chair}`, `${c.name}/副委員長/${c.vice}`]);
  expect(now.sort()).toEqual([...table, `/副議長/${VICE_SPEAKER}`].sort());
  for (const r of ROLES) expect(MEMBERS.map(plainName)).toContain(plainName(r));
});
