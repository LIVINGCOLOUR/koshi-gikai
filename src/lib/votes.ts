import type { Mark, Session, VoteRow } from "./types";

export const MARK_LABEL: Record<Mark, string> = {
  yes: "賛成",
  no: "反対",
  absent: "欠席",
  left: "退席",
  recused: "除斥",
};

const RESULT: Record<string, { label: string; passed: boolean }> = {
  可: { label: "可決", passed: true },
  否: { label: "否決", passed: false },
  認: { label: "認定", passed: true },
  可認: { label: "認定", passed: true },
  承: { label: "承認", passed: true },
  同: { label: "同意", passed: true },
  適: { label: "適任", passed: true },
  採: { label: "採択", passed: true },
  不: { label: "不採択", passed: false },
};

const count = (row: VoteRow, mark: Mark) => row.marks.filter((m) => m === mark).length;

/** 表の印の数・印刷された人数・結果の3つが合うか。合わなければ理由を返す */
export function checkRow(row: VoteRow, voters: number): string | null {
  const result = RESULT[row.result];
  if (!result) return `${row.key}: 結果の記号「${row.result}」を知りません`;
  if (row.unanimous) {
    if (row.no !== 0 || row.marks.length !== 0) return `${row.key}: 全会一致なのに、反対か印があります`;
    if (row.yes !== voters) return `${row.key}: 全会一致なのに、賛成が${row.yes}人です`;
  } else {
    if (row.marks.length !== voters) return `${row.key}: 印が${row.marks.length}人分です`;
    if (count(row, "yes") !== row.yes || count(row, "no") !== row.no)
      return `${row.key}: 印の数と人数が合いません`;
  }
  if (row.yes === row.no) return `${row.key}: 賛否が同数です。議長の裁決を資料で確かめてください`;
  return row.yes > row.no === result.passed ? null : `${row.key}: 人数と結果が食い違います`;
}

export const resultOf = (row: VoteRow) => {
  const hit = RESULT[row.result];
  if (!hit) throw new Error(`${row.key}: 結果の記号「${row.result}」を知りません`);
  return hit;
};

/** 賛成と反対の両方がいた議案 */
export const isSplit = (row: VoteRow) => row.yes > 0 && row.no > 0;

export function voteLabel(row: VoteRow): string {
  const rest = (["absent", "left", "recused"] as const)
    .filter((mark) => count(row, mark) > 0)
    .map((mark) => `・${MARK_LABEL[mark]}${count(row, mark)}`)
    .join("");
  // 退席した人がいるときは「全員」と言わない
  const everyone = row.no === 0 && count(row, "left") === 0 && count(row, "recused") === 0;
  return everyone ? `全員が賛成${rest}` : `賛成${row.yes}・反対${row.no}${rest}`;
}

/** その議会での、その人の賛否。議長は採決に加わらないので null */
export function markOf(row: VoteRow, session: Pick<Session, "voters" | "chair">, name: string): Mark | null {
  if (name === session.chair) return null;
  const index = session.voters.indexOf(name);
  if (index < 0) throw new Error(`${name}さんは、この議会の表にいません`);
  if (row.unanimous) return "yes";
  const mark = row.marks[index];
  if (!mark) throw new Error(`${row.key}: ${name}さんの印がありません`);
  return mark;
}
