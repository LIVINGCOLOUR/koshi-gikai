// 議員のプロフィール。19人とも同じ決まりで書く
// party は2023年4月の市議選の届け出、terms は市の広報（2023年6月号）の「合併後の期数」、
// career は選挙公報に本人が書いた、最後の学校・仕事・議会の外での役・過去の議会の役だけ
import type { MEMBERS } from "./members";

export interface Profile {
  party: "無所属" | "公明党" | "日本共産党";
  /** 党の役を、本人か党が公にしているときだけ */
  partyRole?: string;
  terms: number;
  career: string[];
  /** 本人・後援会・党の公式ページ */
  link?: { label: string; url: string };
}

type Name = (typeof MEMBERS)[number]["name"];

export const PROFILES: Record<Name, Profile> = {
  "中元 緑": {
    party: "無所属",
    terms: 1,
    career: [
      "熊本大学大学院 修了（公共政策学）",
      "小学校・中学校の講師",
      "JICA海外協力隊（ルワンダで2年間）",
      "元 合志市役所職員",
    ],
  },
  "村上 香織": {
    party: "無所属",
    terms: 1,
    career: ["東稜高校 卒業", "区長を5年間", "合志市区長連絡協議会 副会長（2021年度）", "合志市消防団員"],
  },
  "大塚 薫": {
    party: "公明党",
    partyRole: "党の熊本県本部 女性局次長（党のサイト、2027年1月に確認）",
    terms: 1,
    career: [],
    link: { label: "公明党の議員ページ", url: "https://www.komei.or.jp/member/detail/43216122" },
  },
  "永清 和寛": {
    party: "無所属",
    partyRole: "自民党熊本県連 青年局次長（本人が2023年の選挙公報に記載）",
    terms: 2,
    career: [
      "九州測量専門学校 卒業",
      "建設・法律・介護の仕事、不動産会社",
      "県議会議員と参議院議員の秘書",
      "合志楓の森中学校PTA 会長（2023年）",
    ],
    link: { label: "本人の公式サイト", url: "https://nagakiyo.jp/" },
  },
  "辻 藍": { party: "無所属", terms: 2, career: [] },
  "辻 大二郎": {
    party: "無所属",
    terms: 2,
    career: ["元 自衛隊員", "合志市青少年育成推進員", "西合志南小 安全パトロール隊"],
  },
  "後藤 祐二": { party: "無所属", terms: 2, career: [] },
  "犬童 正洋": {
    party: "無所属",
    terms: 2,
    career: [
      "熊本商科大学（いまの熊本学園大学）卒業",
      "元 陸上自衛隊員",
      "元 区長・区長会副会長",
      "恵楓園ボランティアガイド",
    ],
  },
  "澤田 雄二": {
    party: "無所属",
    terms: 3,
    career: [
      "青山学院大学経営学部 卒業",
      "大蔵省（いまの財務省）主計局、熊本国税局",
      "合志中学校 地域学校協働活動推進委員",
      "前 菊池環境保全組合 議長",
    ],
    link: { label: "後援会の公式サイト", url: "https://www.sawada-koshi.net/" },
  },
  "齋藤 正昭": {
    party: "無所属",
    terms: 3,
    career: ["西南学院大学 卒業", "元 市の総務企画部長・事業部長", "行政書士、防災士"],
  },
  "青山 隆幸": {
    party: "無所属",
    terms: 3,
    career: ["専修大学文学部 卒業", "黒石団地地区 防犯パトロール隊長"],
  },
  "西嶌 隆博": {
    party: "無所属",
    terms: 4,
    career: ["九州測量専門学校 卒業", "合志市軟式野球連盟 会長"],
  },
  "後藤 修一": {
    party: "無所属",
    terms: 4,
    career: ["駒澤大学経済学部 卒業", "元 日本たばこ産業（JT）社員"],
  },
  "濱元 幸一郎": {
    party: "日本共産党",
    terms: 5,
    career: [],
    link: { label: "日本共産党の議員ページ", url: "https://www.jcp.or.jp/list/member/4321641" },
  },
  "上田 欣也": { party: "無所属", terms: 5, career: [] },
  "坂本 武人": {
    party: "無所属",
    terms: 6,
    career: ["建設省建設大学 中退", "市議会議長（2023年4月の時点）"],
  },
  "吉永 健司": {
    party: "無所属",
    terms: 6,
    career: ["元 市議会議長", "元 菊池広域連合議会議長"],
  },
  "来海 恵子": {
    party: "無所属",
    terms: 6,
    career: ["日本大学法学部 卒業", "合志市社会福祉協議会 理事"],
  },
  "青木 照美": {
    party: "無所属",
    terms: 5,
    career: ["元 市議会副議長", "市の監査委員（2023年4月の時点）"],
  },
};
