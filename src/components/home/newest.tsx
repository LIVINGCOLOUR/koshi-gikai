import Link from "next/link";
import { PENDING, VOTES_LATER } from "@/lib/results-only";
import { RowLink } from "./row-link";

/** いちばん新しい議会。賛否がまだなくても、結果が出た時点でトップに出す */
export function Newest() {
  const newest = PENDING[0];
  if (!newest) return null;
  const href = `/sessions/${newest.id}/`;
  return (
    <section className="mt-12">
      <p className="text-sm font-bold text-brand">いちばん新しい議会</p>
      <h2 className="text-xl">{newest.heading}</h2>
      <ul className="panel mt-4 divide-y divide-line overflow-hidden">
        {newest.picks.map(({ text, items }) => (
          <RowLink key={text} href={`${href}#${items[0]?.slug}`}>
            <b className="block leading-relaxed">{text}</b>
          </RowLink>
        ))}
      </ul>
      <p className="mt-4">
        <Link href={href} className="link font-bold">
          {newest.items.length}件を全部見る
        </Link>
      </p>
      <p className="mt-2 text-sm text-sub">{VOTES_LATER}</p>
    </section>
  );
}
