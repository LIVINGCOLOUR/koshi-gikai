import type { Meeting } from "@/data/calendar";

export type Status = "open" | "closed" | "unknown";

/** 日本の日付を YYYY-MM-DD で返す */
export const japanDate = (now: Date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo" }).format(now);

/** きょうが議会の期間か。予定を確かめていない日は「分からない」を返す */
export function statusOn(today: string, meetings: Meeting[], checkedUntil: string): Status {
  if (meetings.some((m) => m.start <= today && today <= m.end)) return "open";
  return today <= checkedUntil ? "closed" : "unknown";
}

/** きょうの時点で、まだ決まっていない議案がある議会。終わりの日を過ぎたら出さない */
export function talkingOn(today: string, meetings: Meeting[]) {
  const meeting = meetings.findLast((m) => m.agenda && today <= m.end);
  if (!meeting?.agenda) return null;
  const { items, questions } = meeting.agenda;
  return {
    ...meeting,
    items,
    questions: questions && today <= questions.until ? questions : undefined,
    phase: today < meeting.start ? "soon" : today < meeting.end ? "now" : "last",
  } as const;
}

/** 2026-11-25 → 11月25日 */
export function monthDay(date: string) {
  const [, month, day] = date.split("-").map(Number);
  return `${month}月${day}日`;
}
