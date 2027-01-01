import type { Metadata } from "next";
import { BillList } from "@/components/bill-list";
import { Sources } from "@/components/sources";
import { dayori, RESULTS } from "@/data/sources";
import { SESSIONS } from "@/lib/bills";
import { toListItem } from "@/lib/list-item";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => SESSIONS.map((s) => ({ id: s.session.id }));

const find = (id: string) => {
  const hit = SESSIONS.find((s) => s.session.id === id);
  if (!hit) throw new Error(`議会がありません: ${id}`);
  return hit;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { session, bills } = find((await params).id);
  return pageMeta({
    path: `/sessions/${session.id}/`,
    title: `${session.plain}（${session.name}）`,
    description: `${session.name}で採決した${bills.length}件の結果と、議員の賛否です。`,
  });
}

export default async function SessionPage({ params }: Props) {
  const { session, bills } = find((await params).id);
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
