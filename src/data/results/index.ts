import type { Source } from "@/data/sources";
import r8_4 from "./r8-4.json";

export interface ResultRow {
  key: string;
  official: string;
  /** 市の一覧にある書き方（原案可決、適任とする） */
  result: string;
  /** 会計ごとの予算と人事は、lib/classify.ts が正式な名前から作るので書かない */
  title?: string;
}

/** 結果は出たが、議員ごとの賛否がまだ公開されていない議会。市議会だよりで賛否を足したら、ここから消す */
export const RESULTS_ONLY: {
  id: string;
  name: string;
  plain: string;
  year: number;
  period: string;
  source: Source;
  rows: ResultRow[];
  /** トップに出す議案の番号。くらしや議員に関わるものを選ぶ。中身を足して書かない */
  picks: string[];
}[] = [
  {
    id: "r8-4",
    name: "令和8年第4回定例会",
    plain: "2026年12月の議会",
    year: 2026,
    period: "11月25日〜12月17日",
    source: {
      label: "令和8年第4回定例会の結果（合志市議会）",
      url: "https://www.city.koshi.lg.jp/gikai/kiji00326062/index.html",
    },
    rows: r8_4,
    picks: ["議102", "議101", "議88", "議79", "議92"],
  },
];
