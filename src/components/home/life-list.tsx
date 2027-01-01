import { LIFE } from "@/data/life";
import { findBill } from "@/lib/bills";
import { RowLink } from "./row-link";

/** くらしの場面から、決まったことへ入る */
export function LifeList() {
  return (
    <section className="mt-10">
      <h2 className="text-xl">あなたのくらしに近いのは？</h2>
      <p className="mt-1 text-sub">学校も、道路も、証明書も。身近なことが、市議会で決まっています。</p>
      <ul className="panel mt-4 divide-y divide-line overflow-hidden">
        {LIFE.map((item) => (
          <RowLink key={item.slug} href={`/bills/${item.slug}/`}>
            <span className="block text-sm font-bold text-brand">{item.who}</span>
            <b className="block leading-relaxed">{item.text}</b>
            <span className="block text-sm text-sub">{findBill(item.slug).session.plain}</span>
          </RowLink>
        ))}
      </ul>
    </section>
  );
}
