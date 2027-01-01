// 出典。本文はすべて、ここにある公式資料から起こしている
const PAGE = "https://www.city.koshi.lg.jp/gikai/kiji00";

/** 市議会だより。号数 → ページの番号と発行の月 */
const DAYORI: Record<number, { page: string; month: string }> = {
  70: { page: "322743", month: "2023年9月" },
  71: { page: "322908", month: "2023年10月" },
  72: { page: "323202", month: "2024年2月" },
  73: { page: "323375", month: "2024年4月" },
  74: { page: "323712", month: "2024年9月" },
  75: { page: "323928", month: "2024年10月" },
  76: { page: "324204", month: "2025年3月" },
  77: { page: "324415", month: "2025年5月" },
  78: { page: "324703", month: "2025年9月" },
  79: { page: "324999", month: "2025年12月" },
  80: { page: "325204", month: "2026年3月" },
  81: { page: "325579", month: "2026年3月" },
  82: { page: "325790", month: "2026年8月" },
  83: { page: "326058", month: "2026年11月" },
};

export interface Source {
  label: string;
  url: string;
}

export function dayori(issue: number): Source {
  const hit = DAYORI[issue];
  if (!hit) throw new Error(`市議会だより第${issue}号のページが、sources.ts にありません`);
  return {
    label: `合志市 議会だより 第${issue}号（${hit.month}発行）`,
    url: `${PAGE}${hit.page}/index.html`,
  };
}

export const RESULTS: Source = {
  label: "定例会・臨時会の結果（合志市議会）",
  url: "https://www.city.koshi.lg.jp/gikai/list00703.html",
};

export const QUESTION_LIST: Source = {
  label: "令和8年第3回定例会 一般質問の通告（合志市議会）",
  url: `${PAGE}325741/index.html`,
};

export const QUESTION_LISTS: Source = {
  label: "定例会の一般質問の通告と結果（合志市議会）",
  url: "https://www.city.koshi.lg.jp/gikai/list00810.html",
};

/** 前の構成表が付いている、臨時会の結果のページ */
export const SEATS_HISTORY: Source[] = [
  { label: "市議会構成表 2023年5月（第2回臨時会の結果、合志市議会）", url: `${PAGE}322488/index.html` },
  { label: "市議会構成表 2025年5月（第1回臨時会の結果、合志市議会）", url: `${PAGE}324434/index.html` },
];

export const GOMI: Source = {
  label: "指定ごみ袋料金を改定します（合志市）",
  url: "https://www.city.koshi.lg.jp/kiji00325821/index.html",
};

const LIST = "https://www.city.koshi.lg.jp/gikai/list00";

export const COUNCIL = {
  outline: { label: "議会の概要（合志市議会）", url: `${PAGE}313259/index.html` },
  listen: { label: "議会の傍聴（合志市議会）", url: `${PAGE}313261/index.html` },
  petition: { label: "請願・陳情の書き方と書式の例（合志市議会）", url: `${PAGE}313262/index.html` },
  schedule: { label: "市議会日程表（合志市議会）", url: `${PAGE}324337/index.html` },
  flow: { label: "令和8年第4回定例会の日程（合志市議会）", url: `${PAGE}325985/index.html` },
  video: { label: "本会議インターネット中継（合志市議会）", url: `${LIST}709.html` },
  minutes: { label: "会議録（合志市議会）", url: `${LIST}708.html` },
  members: { label: "選挙の種類（合志市）", url: "https://www.city.koshi.lg.jp/kiji00313017/index.html" },
  charter: {
    label: "合志市自治基本条例と解説（合志市、PDF）",
    url: "https://www.city.koshi.lg.jp/kiji00325076/3_25076_up_803yui04.pdf",
  },
} satisfies Record<string, Source>;

/** 市の条例と規則。1本ずつのアドレスがないので、名前を添えて入り口を指す */
export const rules = (names: string): Source => ({
  label: `合志市例規集：${names}`,
  url: "https://krr308.legal-square.com/HAS-Shohin/page/SJSrbLogin.jsf",
});

export const AUTONOMY_LAW: Source = {
  label: "地方自治法（e-Gov 法令検索）",
  url: "https://laws.e-gov.go.jp/law/322AC0000000067",
};

/** 「市議会のしくみ」の5ページと、トップの形のもと */
export const KASAMA: Source = {
  label: "かさま議会ノート",
  url: "https://kasama-gikai-note.jp/council",
};

export const COUNCIL_TABLE: Source = {
  label: "市議会構成表（合志市議会）",
  url: `${PAGE}318227/index.html`,
};

export const ROSTER: Source = {
  label: "議員名簿（合志市議会）",
  url: `${PAGE}318226/index.html`,
};

export const FACTION_TABLE: Source = {
  label: "会派別構成（合志市議会）",
  url: `${PAGE}318745/index.html`,
};

const CITY = "https://www.city.koshi.lg.jp/kiji00";

/** 2023年4月の市議選。公報の写しは選挙情報サイトにあり、市のサイトでは見つからない */
export const ELECTION: Source[] = [
  {
    label: "2023年4月の市議選の開票結果（合志市選挙管理委員会）",
    url: `${CITY}313016/3_13016_24887_up_yvrydhzv.pdf`,
  },
  {
    label: "市議会議員の紹介（広報こうし 2023年6月号）",
    url: `${CITY}322544/3_22544_up_jhuzuqhn.pdf`,
  },
  {
    label: "2023年4月の市議選の選挙公報（選挙情報サイトにある写し）",
    url: "https://prod-cdn.go2senkyo.com/public/senkyo_koho/24029/%E5%BA%83%E5%A0%B1387%E5%90%88%E5%BF%97%E5%B8%82%E8%AD%B0%E4%BC%9A%E8%AD%B0%E5%93%A1%E9%81%B8%E6%8C%99_24029_45568_compressed.pdf",
  },
];
