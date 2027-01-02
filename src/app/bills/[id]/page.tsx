import type { Metadata } from "next";
import Link from "next/link";
import { Share } from "@/components/share";
import { Sources } from "@/components/sources";
import { Reasons, VoteDetail, VoteSummary } from "@/components/votes";
import { REASONS } from "@/data/reasons";
import { COUNCIL, dayori, RESULTS } from "@/data/sources";
import { billDescription, billSearchTitle } from "@/lib/bill-meta";
import { BILLS, findBill, relatedBill } from "@/lib/bills";
import { pageMeta } from "@/lib/meta";
import { SITE } from "@/lib/site";
import type { Bill, Price } from "@/lib/types";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => BILLS.map((b) => ({ id: b.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const bill = findBill((await params).id);
  return pageMeta({
    path: `/bills/${bill.slug}/`,
    title: bill.title,
    searchTitle: billSearchTitle(bill),
    description: billDescription(bill),
    image: bill.slug,
  });
}

export default async function BillPage({ params }: Props) {
  const bill = findBill((await params).id);
  const related = relatedBill(bill);
  return (
    <article>
      <div className="panel p-5">
        <p className="text-sm text-sub">
          <Link href={`/sessions/${bill.session.id}/`} className="link">
            {bill.session.plain}
          </Link>
          ・{bill.group}
        </p>
        <h1 className="mt-1 mb-4 text-2xl sm:text-3xl">{bill.title}</h1>
        <VoteSummary bill={bill} />
        <p className="mt-5 text-lg leading-loose">{bill.lead}</p>
        {bill.prices && <PriceTable prices={bill.prices} />}
        {bill.points.length > 0 && (
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-brand">
            {bill.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        {bill.note && <p className="mt-4 text-sm text-sub">{bill.note}</p>}
        {related && <Related bill={related} />}
      </div>
      <VoteDetail bill={bill} />
      <Reasons bill={bill} />
      <Share url={`${SITE.url}/bills/${bill.slug}/`} title={bill.title} />
      <p className="mt-8 text-sm text-sub">
        正式な名前：{bill.number}「{bill.official}」
      </p>
      <Sources
        items={[
          ...(bill.sources ?? []),
          dayori(bill.session.issue),
          ...(REASONS[bill.slug] ? [COUNCIL.minutes] : []),
          RESULTS,
        ]}
      />
    </article>
  );
}

function PriceTable({ prices }: { prices: Price[] }) {
  return (
    <table className="mt-5 w-full max-w-md text-left">
      <caption className="sr-only">1枚の値段</caption>
      <thead className="border-b-2 border-ink text-sm">
        <tr>
          <th className="py-2">1枚の値段</th>
          <th className="py-2 text-right">いま</th>
          <th className="py-2 text-right">2027年10月から</th>
        </tr>
      </thead>
      <tbody>
        {prices.map((p) => (
          <tr key={p.size} className="border-b border-line">
            <th className="py-3 font-normal">{p.size}</th>
            <td className="py-3 text-right">{p.before}円</td>
            <td className={`py-3 text-right ${p.after === p.before ? "" : "text-lg font-bold"}`}>
              {p.after}円
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Related({ bill }: { bill: Bill }) {
  return (
    <Link
      href={`/bills/${bill.slug}/`}
      className="mt-6 block rounded-lg border border-line p-4 hover:border-brand"
    >
      <span className="block text-sm text-sub">同じ議会の、関係のある議案</span>
      <span className="mb-2 block font-bold">{bill.title}</span>
      <VoteSummary bill={bill} />
    </Link>
  );
}
