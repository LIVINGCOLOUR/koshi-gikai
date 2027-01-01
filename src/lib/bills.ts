import { CORRECTIONS } from "@/data/corrections";
import { MEMBERS, plainName } from "@/data/members";
import { SESSION_VOTES } from "@/data/sessions";
import { TEXTS } from "@/data/texts";
import { groupOf, readKey, routineText } from "./classify";
import type { Bill, BillText, Session, SessionVotes, VoteRow } from "./types";
import { checkRow, isSplit, resultOf } from "./votes";

const REGULAR_MONTHS = [3, 6, 9, 12];

/**
 * 「2024年6月の議会」という呼び方を、会期から作る。
 * 月をまたぐ会期では、定例会の月（3・6・9・12月）を選ぶ。なければ終わりの日の月
 */
export function plainSession({ id, name, period }: Pick<SessionVotes, "id" | "name" | "period">) {
  const year = 2018 + Number(/^r(\d+)/.exec(id)?.[1]);
  const first = period.split("〜")[0]?.match(/(\d+)月/)?.[1];
  const last = [...period.matchAll(/(\d+)月/g)].at(-1)?.[1];
  if (!first || !last || Number.isNaN(year)) throw new Error(`議会の日付が読めません: ${id}`);
  const months = Array.from({ length: Number(last) - Number(first) + 1 }, (_, i) => Number(first) + i);
  const extra = name.endsWith("臨時会");
  const month = (extra ? undefined : months.find((m) => REGULAR_MONTHS.includes(m))) ?? last;
  return { year, plain: `${year}年${month}月の${extra ? "臨時の" : ""}議会` };
}

function toBill(session: Session, raw: VoteRow, texts: Map<string, BillText>): Bill {
  const fix = CORRECTIONS[`${session.id}/${raw.key}`];
  const votes = { ...raw, result: fix?.result ?? raw.result };
  const problem = checkRow(votes, session.voters.length);
  if (problem) throw new Error(`${session.name} ${problem}`);
  const text = texts.get(raw.key) ?? routineText(raw.key, raw.official);
  if (!text) throw new Error(`説明がありません: ${session.id} ${raw.key} ${raw.official}`);
  const { slug, number } = readKey(raw.key);
  return {
    ...text,
    note: [text.note, fix?.note].filter(Boolean).join("") || undefined,
    slug: `${session.id}-${slug}`,
    number: fix?.number ?? number,
    official: raw.official,
    group: groupOf(raw.key, raw.official),
    session,
    votes,
    passed: resultOf(votes).passed,
  };
}

function load(source: SessionVotes): { session: Session; bills: Bill[] } {
  const { rows, ...rest } = source;
  const session: Session = { ...rest, ...plainSession(source) };
  const texts = new Map((TEXTS[source.id] ?? []).map((text) => [text.key, text]));
  for (const key of texts.keys())
    if (!rows.some((row) => row.key === key)) throw new Error(`賛否のない議案: ${source.id} ${key}`);
  return { session, bills: rows.map((row) => toBill(session, row, texts)) };
}

/** 新しい順 */
export const SESSIONS = SESSION_VOTES.map(load);
export const BILLS = SESSIONS.flatMap((s) => s.bills);

/** 議員ごとの賛否がある中で、いちばん新しい定例会。結果だけの議会は lib/results-only.ts */
export const LATEST = (() => {
  const hit = SESSIONS.find((s) => s.session.name.endsWith("定例会"));
  if (!hit) throw new Error("定例会がありません");
  return hit;
})();

export const PICKUPS = LATEST.bills.filter((b) => b.pickup).sort((a, b) => (a.pickup ?? 0) - (b.pickup ?? 0));
export const SPLIT_BILLS = BILLS.filter((b) => isSplit(b.votes));

const BY_SLUG = new Map(BILLS.map((b) => [b.slug, b]));
export function findBill(slug: string): Bill {
  const bill = BY_SLUG.get(slug);
  if (!bill) throw new Error(`議案がありません: ${slug}`);
  return bill;
}

export function relatedBill(bill: Bill): Bill | null {
  return bill.related ? findBill(`${bill.session.id}-${readKey(bill.related).slug}`) : null;
}

/** 表の名前（空きなし）から、いまの議員を探す */
export const memberByPlainName = (name: string) => MEMBERS.find((m) => plainName(m) === name) ?? null;
