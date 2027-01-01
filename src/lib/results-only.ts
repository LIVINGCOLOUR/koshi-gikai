import { RESULTS_ONLY, type ResultRow } from "@/data/results";
import { groupOf, readKey, routineText } from "./classify";

const LABEL: Record<string, string> = { 原案可決: "可決", 適任とする: "適任" };

function toItem({ key, official, result, title }: ResultRow) {
  const label = LABEL[result];
  const shown = title ?? routineText(key, official)?.title;
  if (!label) throw new Error(`${key}: 結果の「${result}」を知りません`);
  if (!shown) throw new Error(`見出しがありません: ${key} ${official}`);
  return { key, official, title: shown, label, number: readKey(key).number, group: groupOf(key, official) };
}

/** 賛否がまだ出ていない議会。新しい順 */
export const PENDING = RESULTS_ONLY.map((session) => ({ ...session, items: session.rows.map(toItem) }));
export type PendingSession = (typeof PENDING)[number];
