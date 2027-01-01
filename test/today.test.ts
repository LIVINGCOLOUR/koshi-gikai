import { expect, it } from "vitest";
import { CHECKED_UNTIL, MEETINGS } from "@/data/calendar";
import { japanDate, leadWords, monthDay, statusOn, talkingOn } from "@/lib/today";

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

const source = { label: "", url: "" };
const agenda = {
  items: [{ text: "下水道代、上がる？", source }],
  questions: { days: "11月26日・27日", until: "2026-11-27", people: 6, about: "", source },
};
const upcoming = { plain: "次", official: "", start: "2026-11-25", end: "2026-12-17", agenda };

it("話し合い中の欄は、始まる前から終わりの日まで出し、過ぎたら消す。終わりの日は「まだ」と言わない", () => {
  const phase = (day: string) => talkingOn(day, [upcoming])?.phase;
  expect(["2026-11-24", "2026-11-25", "2026-12-16", "2026-12-17", "2026-12-18"].map(phase)).toEqual([
    "soon",
    "now",
    "now",
    "last",
    undefined,
  ]);
});

it("大きな見出しを入れ替えるのは、lead を書いた議会の、始まりの日から終わりの日まで", () => {
  const led = { ...upcoming, agenda: { ...agenda, lead: true } };
  const lead = (day: string) => talkingOn(day, [led])?.lead;
  expect(["2026-11-24", "2026-11-25", "2026-12-17", "2026-12-18"].map(lead)).toEqual([
    false,
    true,
    true,
    undefined,
  ]);
  expect(talkingOn("2026-12-01", [upcoming])?.lead).toBe(false);
  expect(leadWords({ ...led, items: agenda.items })).toEqual({
    when: "12月17日に決まる予定",
    title: ["下水道代、", "上がる？"],
  });
});

it("一般質問の予定は、最後の日を過ぎたら消す", () => {
  const people = (day: string) => talkingOn(day, [upcoming])?.questions?.people;
  expect([people("2026-11-27"), people("2026-11-28")]).toEqual([6, undefined]);
});

it("議案を書いていない議会では出さない。2つあれば、先に開かれる方を出す", () => {
  expect(talkingOn("2026-12-01", meetings)).toBeNull();
  const later = { ...upcoming, plain: "その次", start: "2027-02-20", end: "2027-03-19" };
  expect(talkingOn("2026-12-01", [later, upcoming])?.plain).toBe("次");
  expect(talkingOn("2026-12-20", [later, upcoming])?.plain).toBe("その次");
});

it("決まる前の議案は3つまでで、「〜？」と書く", () => {
  for (const { agenda } of MEETINGS) {
    if (!agenda) continue;
    expect(agenda.items.length).toBeGreaterThan(0);
    expect(agenda.items.length).toBeLessThanOrEqual(3);
    if (agenda.lead) {
      // LINEで送ったときの絵からはみ出さない長さ
      const { title } = leadWords({ end: "2026-12-17", items: agenda.items });
      expect(title.length).toBeLessThanOrEqual(2);
      for (const part of title) expect(part.length).toBeLessThanOrEqual(9);
    }
    for (const item of agenda.items) {
      expect(item.text).toMatch(/？$/);
      // この欄は開いた人の側で出すので、書き出しの「出さない言葉」の検査にかからない
      expect(item.text).not.toMatch(/AI|ＡＩ/);
    }
  }
});
