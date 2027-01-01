// 議長のほかの役。市議会構成表（2023年5月9日・2025年5月9日・2026年4月30日）の写し。議長は賛否の表から分かるので書かない。
// 特別委員会の2つの副委員長は、2025年5月の表と市議会だより第78号（2025年9月）で人が違い、替わった日は分からない
export interface Role {
  name: string;
  post: "副議長" | "委員長" | "副委員長";
  body: string;
  /** この役だったと確かめた、最初と最後の定例会 */
  from: string;
  to: string;
  when: string;
}

type Seat = [body: string, chair: string | null, vice: string | null];
type Term = Pick<Role, "from" | "to" | "when">;

const FIRST: Term = { from: "r5-2", to: "r7-1", when: "2023年5月から2025年5月まで" };
const SECOND: Term = { from: "r7-2", to: "r8-3", when: "2025年5月から" };
const SWAPPED: Term = { from: "r7-3", to: "r8-3", when: "2025年9月の市議会だよりから" };

const SPECIAL = {
  chips: "半導体拠点整備促進特別委員会",
  transit: "広域公共交通ネットワーク網構築推進特別委員会",
};

const seats = (term: Term, rows: Seat[]): Role[] =>
  rows.flatMap(([body, chair, vice]) => [
    ...(chair ? [{ ...term, body, name: chair, post: "委員長" as const }] : []),
    ...(vice ? [{ ...term, body, name: vice, post: "副委員長" as const }] : []),
  ]);

export const ROLES: Role[] = [
  { ...FIRST, name: "澤田 雄二", post: "副議長", body: "" },
  { ...SECOND, name: "来海 恵子", post: "副議長", body: "" },
  ...seats(FIRST, [
    ["総務常任委員会", "青山 隆幸", "犬童 正洋"],
    ["文教経済常任委員会", "辻 大二郎", "永清 和寛"],
    ["健康福祉常任委員会", "辻 藍", "後藤 祐二"],
    ["予算決算常任委員会", "澤田 雄二", "西嶌 隆博"],
    ["議会運営委員会", null, "青山 隆幸"],
    ["議会広報調査特別委員会", "永清 和寛", "犬童 正洋"],
    [SPECIAL.chips, null, "来海 恵子"],
    [SPECIAL.transit, null, "青木 照美"],
  ]),
  ...seats(SECOND, [
    ["総務常任委員会", "後藤 祐二", "大塚 薫"],
    ["文教経済常任委員会", "辻 藍", "中元 緑"],
    ["健康福祉常任委員会", "永清 和寛", "村上 香織"],
    ["予算決算常任委員会", "西嶌 隆博", "青山 隆幸"],
    ["議会運営委員会", null, "後藤 祐二"],
    ["議会広報調査特別委員会", "辻 大二郎", "中元 緑"],
  ]),
  ...seats(SWAPPED, [
    [SPECIAL.chips, null, "後藤 修一"],
    [SPECIAL.transit, null, "澤田 雄二"],
  ]),
  ...seats({ from: "r5-2", to: "r8-3", when: "2023年5月から" }, [
    ["議会運営委員会", "西嶌 隆博", null],
    [SPECIAL.chips, "坂本 武人", null],
    [SPECIAL.transit, "吉永 健司", null],
  ]),
];
