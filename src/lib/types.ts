import type { Source } from "@/data/sources";

export type Mark = "yes" | "no" | "absent" | "left" | "recused";

export const GROUPS = ["条例", "予算", "決算", "契約・財産・裁判", "人事", "意見書・請願", "その他"] as const;
export type Group = (typeof GROUPS)[number];

export const THEMES = [
  "子育て・教育",
  "福祉・健康",
  "ごみ・環境",
  "防災・安全",
  "道路・まちづくり",
  "仕事・産業",
  "市役所・税金",
  "議会・国への意見",
] as const;
export type Theme = (typeof THEMES)[number];

/** 賛否一覧表の1行（scripts/read-votes.py が書く） */
export interface VoteRow {
  key: string;
  official: string;
  result: string;
  yes: number;
  no: number;
  unanimous: boolean;
  /** SessionVotes.voters と同じ順の印。全会一致の行は表に印がないので空 */
  marks: Mark[];
}

/** 1つの議会の賛否一覧表。議席は途中で変わるので、名前の並びを議会ごとに持つ */
export interface SessionVotes {
  id: string;
  name: string;
  period: string;
  issue: number;
  voters: string[];
  chair: string;
  rows: VoteRow[];
}

export interface Price {
  size: string;
  before: number;
  after: number;
}

/** 読む人のための説明。人数や賛否はここに書かない */
export interface BillText {
  key: string;
  theme: Theme;
  title: string;
  lead: string;
  points: string[];
  pickup?: number;
  prices?: Price[];
  note?: string;
  /** 同じ議会の、関係の深い議案の key */
  related?: string;
  sources?: Source[];
}

export interface Bill extends BillText {
  slug: string;
  number: string;
  official: string;
  group: Group;
  session: Session;
  votes: VoteRow;
  passed: boolean;
}

export interface Session {
  id: string;
  /** 令和8年第3回定例会 */
  name: string;
  /** 2026年9月の議会 */
  plain: string;
  year: number;
  period: string;
  issue: number;
  voters: string[];
  chair: string;
}

export interface Question {
  name: string;
  title: string;
  pairs: { q: string; a: string }[];
  others: string[];
}
