import type { Bill } from "./types";
import { isSplit, resultOf, voteLabel } from "./votes";

/** 一覧と検索で画面に渡す、小さくした議案 */
export interface ListItem {
  slug: string;
  group: string;
  theme: string;
  title: string;
  official: string;
  when: string;
  result: string;
  votes: string;
  split: boolean;
  passed: boolean;
}

export const toListItem = (b: Bill): ListItem => ({
  slug: b.slug,
  group: b.group,
  theme: b.theme,
  title: b.title,
  official: b.official,
  when: b.session.plain,
  result: resultOf(b.votes).label,
  votes: voteLabel(b.votes),
  split: isSplit(b.votes),
  passed: b.passed,
});

/** 全角・半角と、ひらがな・カタカナのちがいで見つからないことがないようにそろえる */
export const fold = (text: string) =>
  text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

export interface Query {
  words: string;
  theme: string;
  splitOnly: boolean;
}

/** 空白で区切った言葉を全部ふくむ議案だけを、順番を変えずに返す */
export function search(items: ListItem[], { words, theme, splitOnly }: Query): ListItem[] {
  const needles = fold(words).split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    if (theme && item.theme !== theme) return false;
    if (splitOnly && !item.split) return false;
    const text = fold(`${item.title} ${item.official} ${item.theme} ${item.group} ${item.when}`);
    return needles.every((word) => text.includes(word));
  });
}
