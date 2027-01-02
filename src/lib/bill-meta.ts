import type { Bill } from "./types";
import { resultOf, voteLabel } from "./votes";

/** 「2026年9月・議案第66号」。同じ見出しの議案を、どの議会のどれかで見分ける */
const whichOf = (bill: Bill) => `${bill.session.plain.replace(/の議会$/, "")}・${bill.number}`;

/** 検索結果とブラウザのタブに出す題。市の名前で調べる人に、合志市のことだと分かるようにする */
export const billSearchTitle = (bill: Bill) => `【合志市議会】${bill.title}（${whichOf(bill)}）`;

/** 検索結果とLINEに出す説明。中身の説明がない議案は、正式な名前を出す */
export function billDescription(bill: Bill): string {
  const about = bill.lead.startsWith("くわしい") ? `正式な名前は「${bill.official}」です。` : bill.lead;
  return `${resultOf(bill.votes).label}（${voteLabel(bill.votes)}）。${about}（合志市議会 ${whichOf(bill)}）`;
}
