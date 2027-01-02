import type { Metadata } from "next";
import { BillList } from "@/components/bill-list";
import { PendingSession } from "@/components/pending-session";
import { Sources } from "@/components/sources";
import { dayori, RESULTS } from "@/data/sources";
import { SESSIONS } from "@/lib/bills";
import { toListItem } from "@/lib/list-item";
import { pageMeta } from "@/lib/meta";
import { PENDING } from "@/lib/results-only";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  [...PENDING.map((s) => s.id), ...SESSIONS.map((s) => s.session.id)].map((id) => ({ id }));

const pending = (id: string) => PENDING.find((s) => s.id === id);

const find = (id: string) => {
  const hit = SESSIONS.find((s) => s.session.id === id);
  if (!hit) throw new Error(`議会がありません: ${id}`);
  return hit;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const early = pending(id);
  if (early)
    return pageMeta({
      path: `/sessions/${id}/`,
      title: `${early.plain}（${early.name}）`,
      searchTitle: `合志市 ${early.plain}の結果（${early.name}）`,
      description: `合志市議会の${early.name}で採決した${early.items.length}件の結果です。`,
    });
  const { session, bills } = find(id);
  return pageMeta({
    path: `/sessions/${session.id}/`,
    title: `${session.plain}（${session.name}）`,
    searchTitle: `合志市 ${session.plain}の結果と賛否（${session.name}）`,
    description: `合志市議会の${session.name}で採決した${bills.length}件の結果と、議員の賛否です。`,
  });
}

export default async function SessionPage({ params }: Props) {
  const { id } = await params;
  const early = pending(id);
  if (early) return <PendingSession session={early} />;
  const { session, bills } = find(id);
  return (
    <>
      <h1 className="text-2xl sm:text-3xl">{session.plain}</h1>
      <p className="mt-2 text-sub">
        {session.name}（{session.period}）。{bills.length}件を採決しました。
      </p>
      <BillList items={bills.map(toListItem)} />
      <Sources items={[dayori(session.issue), RESULTS]} />
    </>
  );
}
