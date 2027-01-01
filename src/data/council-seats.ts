// 委員会と会派。市議会が公表した表をそのまま写す。変わったら、ここを表ごと直す
import { COUNCIL_TABLE, FACTION_TABLE } from "./sources";

interface Body {
  name: string;
  chair: string;
  vice: string;
  members: string[];
}

/** 令和8年4月30日現在の「合志市議会構成表」 */
export const SEATS_AS_OF = "2026年4月";
export const SEATS_SOURCE = COUNCIL_TABLE;
export const SPEAKER = "青木 照美";
export const VICE_SPEAKER = "来海 恵子";

export const COMMITTEES: Body[] = [
  {
    name: "総務常任委員会",
    chair: "後藤 祐二",
    vice: "大塚 薫",
    members: ["坂本 武人", "後藤 修一", "齋藤 正昭", "辻 大二郎"],
  },
  {
    name: "文教経済常任委員会",
    chair: "辻 藍",
    vice: "中元 緑",
    members: ["吉永 健司", "上田 欣也", "濱元 幸一郎", "澤田 雄二"],
  },
  {
    name: "健康福祉常任委員会",
    chair: "永清 和寛",
    vice: "村上 香織",
    members: ["来海 恵子", "西嶌 隆博", "青山 隆幸", "犬童 正洋"],
  },
  {
    name: "議会運営委員会",
    chair: "西嶌 隆博",
    vice: "後藤 祐二",
    members: ["来海 恵子", "吉永 健司", "坂本 武人", "辻 藍", "永清 和寛"],
  },
  {
    name: "予算決算常任委員会",
    chair: "西嶌 隆博",
    vice: "青山 隆幸",
    members: [
      "来海 恵子",
      "吉永 健司",
      "坂本 武人",
      "上田 欣也",
      "濱元 幸一郎",
      "後藤 修一",
      "齋藤 正昭",
      "澤田 雄二",
      "犬童 正洋",
      "後藤 祐二",
      "辻 大二郎",
      "辻 藍",
      "永清 和寛",
      "大塚 薫",
      "村上 香織",
      "中元 緑",
    ],
  },
  {
    name: "議会広報調査特別委員会",
    chair: "辻 大二郎",
    vice: "中元 緑",
    members: ["辻 藍", "永清 和寛", "大塚 薫", "村上 香織"],
  },
  {
    name: "半導体拠点整備促進特別委員会",
    chair: "坂本 武人",
    vice: "後藤 修一",
    members: ["青木 照美", "来海 恵子", "吉永 健司", "西嶌 隆博", "後藤 祐二"],
  },
  {
    name: "広域公共交通ネットワーク網構築推進特別委員会",
    chair: "吉永 健司",
    vice: "澤田 雄二",
    members: ["青木 照美", "来海 恵子", "坂本 武人", "青山 隆幸", "辻 大二郎"],
  },
];

/** 令和8年4月30日現在の「会派別構成表」。無会派の3人は表に名前がなく、市議会だより第78号（2025年9月）に無会派とある */
export const FACTIONS_SOURCE = FACTION_TABLE;
export const FACTIONS: { name: string; members: Record<string, string> }[] = [
  {
    name: "九思会",
    members: {
      "坂本 武人": "代表",
      "澤田 雄二": "幹事長",
      "来海 恵子": "",
      "吉永 健司": "",
      "後藤 修一": "",
      "西嶌 隆博": "",
      "青山 隆幸": "",
      "後藤 祐二": "",
      "辻 大二郎": "",
      "辻 藍": "",
      "永清 和寛": "",
      "村上 香織": "",
    },
  },
  { name: "日本共産党合志市議団", members: { "濱元 幸一郎": "代表" } },
  { name: "公明党", members: { "大塚 薫": "代表" } },
  { name: "立志会", members: { "中元 緑": "代表" } },
];
export const NO_FACTION = ["上田 欣也", "齋藤 正昭", "犬童 正洋"];
