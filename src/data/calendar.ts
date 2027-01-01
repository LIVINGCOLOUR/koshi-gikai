import type { Source } from "./sources";

// 議会の期間。市議会の「定例会のお知らせ」が出たら足す（新しい順）
export interface Meeting {
  plain: string;
  official: string;
  /** YYYY-MM-DD */
  start: string;
  end: string;
  /** 決まる前の議案。書くと、終わりの日までトップに出る */
  agenda?: Agenda;
}

export interface Agenda {
  /**
   * true なら、期間中（始まりの日から終わりの日まで）、先頭の議案がトップの大きな見出しになる。
   * お金や学校のように、くらしに直接ひびく議案のときだけ。LINEで送ったときの絵も、書き出した日で替わる
   */
  lead?: boolean;
  /**
   * くらしに近いものを3つまで。先頭が見出しになるので、いちばん自分の話だと感じるものを置く。
   * text は「〜？」で終える（例：下水道代、50円上がる？）。良い・悪いや、議員の名前は書かない
   */
  items: { text: string; detail?: string; source: Source }[];
  /** 一般質問の予定。市の「一般質問について」のページから。until（YYYY-MM-DD、最後の日）を過ぎたら出さない */
  questions?: {
    days: string;
    until: string;
    people: number;
    /** 聞く予定のことから、くらしに近いものをいくつか */
    about: string;
    source: Source;
  };
}

export const MEETINGS: Meeting[] = [
  {
    plain: "2026年12月の議会",
    official: "令和8年第4回定例会",
    start: "2026-11-25",
    end: "2026-12-17",
  },
];

/**
 * この日までは、次の議会がないと見てよい。過ぎたら「閉会中」と言い切らず、直近の議会だけを出す。
 * 1月にも臨時会が開かれることがある（2026年は1月13日）。市のお知らせを見た日から1週間だけにする
 */
export const CHECKED_UNTIL = "2027-01-08";
