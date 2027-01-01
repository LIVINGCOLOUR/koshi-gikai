import { HERO, LIFE } from "@/data/life";
import { findBill } from "@/lib/bills";
import { WhenLead } from "./lead";
import { RowLink } from "./row-link";

/** くらしの場面から、決まったことへ入る */
export function LifeList() {
  return (
    <section className="mt-10">
      <h2 className="text-xl">あなたのくらしに近いのは？</h2>
      <p className="mt-1 text-sub">学校も、道路も、証明書も。身近なことが、市議会で決まっています。</p>
      <ul className="panel mt-4 divide-y divide-line overflow-hidden">
        <WhenLead>
          <Row {...HERO.row} slug={HERO.slug} />
        </WhenLead>
        {LIFE.map((item) => (
          <Row key={item.slug} {...item} />
        ))}
      </ul>
    </section>
  );
}

function Row({ who, slug, text }: { who: string; slug: string; text: string }) {
  return (
    <RowLink href={`/bills/${slug}/`}>
      <span className="block text-sm font-bold text-brand">{who}</span>
      <b className="block leading-relaxed">{text}</b>
      <span className="block text-sm text-sub">{findBill(slug).session.plain}</span>
    </RowLink>
  );
}
