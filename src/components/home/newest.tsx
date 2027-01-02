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
      <h2 className="text-xl">{newest.heading}</h2>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        {newest.picks.map(({ text, when, items }) => (
          <RowLink key={text} href={`${href}#${items[0]?.slug}`}>
            <b className="block leading-relaxed">{text}</b>
            {when && <span className="block text-sm text-sub">{when}</span>}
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
