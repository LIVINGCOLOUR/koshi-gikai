// 議会だよりの賛否一覧表の誤植。市議会の議決結果の一覧（別の資料）と照らして見つけたもの
export const CORRECTIONS: Record<string, { result?: string; number?: string; note: string }> = {
  "r7-2/議41": {
    result: "可",
    note: "市議会だよりの表では「承認」ですが、市議会の議決結果の一覧に合わせて「可決」としています。",
  },
  "r7-1-rinji/同1": {
    number: "同意第16号",
    note: "市議会だよりの表では「同1」ですが、市議会の議決結果の一覧に合わせて「同意第16号」としています。",
  },
};
