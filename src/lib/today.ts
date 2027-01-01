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

/** 2026-11-25 → 11月25日 */
export function monthDay(date: string) {
  const [, month, day] = date.split("-").map(Number);
  return `${month}月${day}日`;
}
