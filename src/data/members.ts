// いまの議員（議会だより第83号の並び）。id はページのアドレスに使う。席が変わっても、この人の id は変えない
export const MEMBERS = [
  { id: "1", name: "中元 緑", kana: "なかもと みどり" },
  { id: "2", name: "村上 香織", kana: "むらかみ かおり" },
  { id: "3", name: "大塚 薫", kana: "おおつか かおる" },
  { id: "4", name: "永清 和寛", kana: "ながきよ かずひろ" },
  { id: "5", name: "辻 藍", kana: "つじ あい" },
  { id: "6", name: "辻 大二郎", kana: "つじ だいじろう" },
  { id: "7", name: "後藤 祐二", kana: "ごとう ゆうじ" },
  { id: "8", name: "犬童 正洋", kana: "いぬどう まさひろ" },
  { id: "9", name: "澤田 雄二", kana: "さわだ ゆうじ" },
  { id: "10", name: "齋藤 正昭", kana: "さいとう まさあき" },
  { id: "11", name: "青山 隆幸", kana: "あおやま たかゆき" },
  { id: "12", name: "西嶌 隆博", kana: "にしじま たかひろ" },
  { id: "13", name: "後藤 修一", kana: "ごとう しゅういち" },
  { id: "14", name: "濱元 幸一郎", kana: "はまもと こういちろう" },
  { id: "15", name: "上田 欣也", kana: "うえだ きんや" },
  { id: "16", name: "坂本 武人", kana: "さかもと たけと" },
  { id: "17", name: "吉永 健司", kana: "よしなが けんし" },
  { id: "18", name: "来海 恵子", kana: "らいかい けいこ" },
  { id: "19", name: "青木 照美", kana: "あおき てるみ" },
] as const;

export type Member = (typeof MEMBERS)[number];

/** 賛否一覧表の書き方（空きなし）にそろえた名前 */
export const plainName = (member: { name: string }) => member.name.replace(" ", "");
