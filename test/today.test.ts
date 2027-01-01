import { expect, it } from "vitest";
import { CHECKED_UNTIL, MEETINGS } from "@/data/calendar";
import { japanDate, monthDay, statusOn } from "@/lib/today";

const meetings = [{ plain: "", official: "", start: "2026-11-25", end: "2026-12-17" }];
const on = (day: string) => statusOn(day, meetings, "2027-01-20");

it("始まりの日と終わりの日は、議会の期間に入る", () => {
  expect(["2026-11-24", "2026-11-25", "2026-12-17", "2026-12-18"].map(on)).toEqual([
    "closed",
    "open",
    "open",
    "closed",
  ]);
});

it("予定を確かめていない日は、閉会中と言い切らない", () => {
  expect([on("2027-01-20"), on("2027-01-21")]).toEqual(["closed", "unknown"]);
});

it("日付は日本の時刻で数える", () => {
  expect(japanDate(new Date("2026-11-24T15:00:00Z"))).toBe("2026-11-25");
  expect(monthDay("2026-11-05")).toBe("11月5日");
});

it("議会の期間は新しい順で、確かめた日より前に終わる", () => {
  const starts = MEETINGS.map((m) => m.start);
  expect(starts).toEqual([...starts].sort().reverse());
  for (const m of MEETINGS) expect(m.start < m.end && m.end <= CHECKED_UNTIL).toBe(true);
});
