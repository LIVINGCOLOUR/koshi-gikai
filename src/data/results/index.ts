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
  /** トップの見出し。「〜に決まったこと」は、全部の議決の日がその月のときだけ使う */
  heading: string;
  /** トップに出す議案。くらしや議員に関わるものを選び、正式な名前から分かることだけを、ふだんの言葉で書く */
  picks: { keys: string[]; text: string }[];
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
    heading: "2026年12月に決まったこと",
    picks: [
      { keys: ["議92", "議93"], text: "市議や市長などの、報酬や給料のきまりを変えることに。" },
      { keys: ["議102"], text: "御代志市民センターを、長く使うために工事することに。" },
      { keys: ["議101"], text: "ユーパレス弁天を大きく直す工事の、契約を変えることに。" },
      { keys: ["議88"], text: "「ふれあい館」の運営を任せる相手が、決まりました。" },
      { keys: ["議79"], text: "下水道のきまりを変えることに。" },
    ],
  },
];
