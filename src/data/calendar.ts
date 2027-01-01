// 議会の期間。市議会の「定例会のお知らせ」が出たら足す（新しい順）
export interface Meeting {
  plain: string;
  official: string;
  /** YYYY-MM-DD */
  start: string;
  end: string;
  /** 議員別の賛否がまだなく、このサイトに載せていないとき、市の結果のページ */
  resultUrl?: string;
}

export const MEETINGS: Meeting[] = [
  {
    plain: "2026年12月の議会",
    official: "令和8年第4回定例会",
    start: "2026-11-25",
    end: "2026-12-17",
    resultUrl: "https://www.city.koshi.lg.jp/gikai/kiji00326062/index.html",
  },
];

/**
 * この日までは、次の議会がないと見てよい。過ぎたら「閉会中」と言い切らず、直近の議会だけを出す。
 * 1月にも臨時会が開かれることがある（2026年は1月13日）。市のお知らせを見た日から1週間だけにする
 */
export const CHECKED_UNTIL = "2027-01-08";
