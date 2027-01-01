// 「市議会のしくみ」の5ページの並び。かさま議会ノート（AGPL-3.0）の構成をもとに、合志市の事実で作り直した
export const GUIDE_PAGES = [
  { key: "overview", href: "/council/", title: "市議会とは" },
  { key: "organization", href: "/council/organization/", title: "市議会の組織" },
  { key: "operation", href: "/council/operation/", title: "市議会の運営" },
  { key: "powers", href: "/council/powers/", title: "市議会の権限" },
  { key: "petitions", href: "/council/petitions/", title: "請願・陳情とは" },
] as const;

export type GuideKey = (typeof GUIDE_PAGES)[number]["key"];

/** 前と次のページ。端では null */
export function neighborsOf(key: GuideKey) {
  const at = GUIDE_PAGES.findIndex((p) => p.key === key);
  return { prev: GUIDE_PAGES[at - 1] ?? null, next: GUIDE_PAGES[at + 1] ?? null };
}

/** 議会の概要（合志市議会）と、議員定数条例。次の選挙から変える改正は、2026年11月の例規集にない */
export const SEAT_HISTORY = [
  { from: "2006年2月の合併から", seats: 33 },
  { from: "2007年から", seats: 24 },
  { from: "2011年から", seats: 21 },
  { from: "2015年5月から", seats: 19 },
];

/** 議員報酬の条例 第2条の月額 */
export const PAY = [
  { role: "議長", yen: 440000 },
  { role: "副議長", yen: 390000 },
  { role: "委員長", yen: 380000 },
  { role: "議員", yen: 370000 },
];

/** 令和8年第4回定例会の日程表の順 */
export const MEETING_FLOW = [
  { name: "本会議（初日）", items: ["市長などが、議案を出して説明する"] },
  { name: "本会議（一般質問）", items: ["議員が、市の仕事について質問する"] },
  { name: "本会議（質疑）", items: ["議案について質問し、担当の委員会に回す"] },
  { name: "委員会", items: ["担当の委員会で、くわしく調べる"] },
  {
    name: "本会議（最終日）",
    items: ["委員会の報告を聞く", "反対・賛成の意見を述べる（討論）", "採決で決める"],
    strong: true,
  },
];

/** 委員会条例 第2条の受け持ち。特別委員会は、市議会構成表の3つ */
export const COMMITTEE_ROLES = [
  { name: "総務常任委員会", text: "総務部、市長公室、市民生活部など" },
  { name: "文教経済常任委員会", text: "教育委員会、産業振興部、都市建設部、水道局など" },
  { name: "健康福祉常任委員会", text: "健康福祉部、こども部など" },
  { name: "予算決算常任委員会", text: "市の予算と決算" },
  { name: "議会運営委員会", text: "議会の日程や進め方" },
  {
    name: "特別委員会",
    text: "必要なときに作ります。いまは、議会の広報、半導体の拠点づくり、広い地域の交通の3つです",
  },
];

export const OTHER_POWERS = [
  { name: "選ぶ", text: "議長と副議長などを、選挙で選びます。" },
  { name: "同意する", text: "市長が副市長や監査委員などを選ぶとき、賛成か反対かを決めます。" },
  { name: "意見書を出す", text: "市のためになることについて、国や県などに意見を出します。" },
  {
    name: "市長を信任しないと決める",
    text: "不信任の議決といいます。市長は、知らせを受けてから10日以内に議会を解散しなければ、職を失います。",
  },
];

/** このサイトの賛否の画面に出る言葉 */
export const RESULT_WORDS = [
  { name: "可決・否決", text: "条例や予算などの議案に、賛成して決めることが可決。決めないことが否決。" },
  { name: "認定", text: "1年間のお金の使い方をまとめた決算を、認めること。" },
  { name: "承認", text: "市長が先に決めたこと（専決処分）を、あとから認めること。" },
  { name: "同意・適任", text: "市長が選んだ人に賛成すること。人権擁護委員の候補には「適任」と答えます。" },
  { name: "採択・不採択", text: "請願に賛成することが採択。賛成しないことが不採択。" },
];

/** 請願及び陳情取扱い要綱と、会議規則 第141〜147条の順 */
export const PETITION_FLOW = [
  { name: "出す", items: ["議長が受け付ける"] },
  { name: "本会議", items: ["内容をまとめた表を議員に配り、担当の委員会に回す"] },
  { name: "委員会", items: ["調べて、採択するべきかどうかの意見をまとめる"] },
  { name: "本会議", items: ["採択か不採択かを決める"], strong: true },
  { name: "知らせる", items: ["結果を、出した人に知らせる", "必要なときは、市長などに送る"] },
];
