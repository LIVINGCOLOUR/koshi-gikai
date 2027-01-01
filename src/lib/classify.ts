import type { BillText, Group, Theme } from "./types";

const PREFIX: Record<string, { slug: string; name: string }> = {
  議提: { slug: "gt", name: "議員提出議案" },
  委提: { slug: "it", name: "委員会提出議案" },
  議: { slug: "g", name: "議案" },
  認: { slug: "n", name: "認定" },
  承: { slug: "s", name: "承認" },
  同: { slug: "d", name: "同意" },
  諮: { slug: "m", name: "諮問" },
  請: { slug: "q", name: "請願" },
};

/** 「議提4」→ { slug: "gt4", number: "議員提出議案第4号" } */
export function readKey(key: string): { slug: string; number: string } {
  const hit = /^(議提|委提|議|認|承|同|諮|請)(\d+)(?:[〜~](\d+))?$/.exec(key);
  const prefix = hit?.[1] && PREFIX[hit[1]];
  if (!hit || !prefix) throw new Error(`議案の番号を読めません: ${key}`);
  const [, , from, to] = hit;
  return {
    slug: `${prefix.slug}${from}${to ? `-${to}` : ""}`,
    number: to ? `${prefix.name}第${from}〜${to}号` : `${prefix.name}第${from}号`,
  };
}

/** 正式な名前から、議案の種類を決める。上から順に当てはめる */
export function groupOf(key: string, official: string): Group {
  if (key.startsWith("認")) return "決算";
  if (/^(同|諮)/.test(key)) return "人事";
  if (key.startsWith("請") || /意見書|決議/.test(official)) return "意見書・請願";
  if (/予算/.test(official)) return "予算";
  if (/契約|財産|訴え|和解/.test(official)) return "契約・財産・裁判";
  if (/条例/.test(official)) return "条例";
  return "その他";
}

const FUNDS: { word: string; name: string; theme: Theme }[] = [
  { word: "介護保険", name: "介護保険", theme: "福祉・健康" },
  { word: "国民健康保険", name: "国民健康保険", theme: "福祉・健康" },
  { word: "後期高齢者医療", name: "75歳以上の医療", theme: "福祉・健康" },
  { word: "工業団地整備", name: "工業団地づくり", theme: "仕事・産業" },
  { word: "用地先行取得", name: "土地を先に買う会計", theme: "道路・まちづくり" },
  { word: "工業用水道", name: "工業用水道", theme: "仕事・産業" },
  { word: "下水道", name: "下水道", theme: "道路・まちづくり" },
  { word: "水道", name: "水道", theme: "道路・まちづくり" },
  { word: "一般会計", name: "市", theme: "市役所・税金" },
];

const PEOPLE: [RegExp, string, Theme][] = [
  [/監査委員/, "市のお金の使い方を調べる監査委員を選ぶ議案", "市役所・税金"],
  [/固定資産評価審査/, "固定資産税の不服を調べる委員を選ぶ議案", "市役所・税金"],
  [/固定資産評価員/, "固定資産の値段を調べる評価員を選ぶ議案", "市役所・税金"],
  [/教育委員会委員|教育長/, "教育委員会の人を選ぶ議案", "子育て・教育"],
  [/人権擁護/, "人権の相談を受ける委員の候補に、意見を言う議案", "福祉・健康"],
  [/農業委員/, "農業委員会の委員を選ぶ議案", "仕事・産業"],
  [/副市長/, "副市長を選ぶ議案", "市役所・税金"],
];

const SEE_SOURCE = "くわしい中身は、もとの資料で確かめてください。";

/**
 * 毎年くり返す、会計ごとの予算・決算と人事は、正式な名前から見出しを作る。
 * それ以外は null（資料を読んで書いた説明が要る）
 */
export function routineText(key: string, official: string): BillText | null {
  const base = { key, lead: SEE_SOURCE, points: [] };
  if (/^(同|諮)/.test(key)) {
    const hit = PEOPLE.find(([pattern]) => pattern.test(official));
    return hit ? { ...base, title: hit[1], theme: hit[2] } : null;
  }
  const fund = FUNDS.find((f) => official.includes(f.word));
  const year = /令和(\d+)年度/.exec(official);
  if (!fund || !year) return null;
  const when = `${2018 + Number(year[1])}年度`;
  if (key.startsWith("認")) {
    const profit = official.includes("利益の処分") ? "と、利益の使いみち" : "";
    return { ...base, title: `${fund.name}の${when}の決算${profit}を認める議案`, theme: fund.theme };
  }
  if (!official.includes("予算") || fund.word === "一般会計") return null;
  const verb = official.includes("補正") ? "変える" : "決める";
  return { ...base, title: `${fund.name}の${when}の予算を${verb}議案`, theme: fund.theme };
}
