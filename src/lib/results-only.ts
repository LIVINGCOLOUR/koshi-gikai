import { RESULTS_ONLY, type ResultRow } from "@/data/results";
import { groupOf, readKey, routineText } from "./classify";

const LABEL: Record<string, string> = { 原案可決: "可決", 適任とする: "適任" };

function toItem({ key, official, result, title, note }: ResultRow) {
  const label = LABEL[result];
  const shown = title ?? routineText(key, official)?.title;
  if (!label) throw new Error(`${key}: 結果の「${result}」を知りません`);
  if (!shown) throw new Error(`見出しがありません: ${key} ${official}`);
  const { number, slug } = readKey(key);
  return { key, slug, official, title: shown, note, label, number, group: groupOf(key, official) };
}

/** 賛否がまだ載っていない議会に、かならず添える注 */
export const VOTES_LATER = "いまは結果だけです。議員ごとの賛否は未だ未公開です。";

/** 賛否がまだ載っていない議会。新しい順 */
export const PENDING = RESULTS_ONLY.map((session) => {
  const items = session.rows.map(toItem);
  const picks = session.picks.map(({ keys, text, when }) => ({
    text,
    when,
    items: keys.map((key) => {
      const hit = items.find((item) => item.key === key);
      if (!hit) throw new Error(`${session.id}: トップに出す議案がありません: ${key}`);
      return hit;
    }),
  }));
  return { ...session, items, picks };
});
export type PendingSession = (typeof PENDING)[number];
