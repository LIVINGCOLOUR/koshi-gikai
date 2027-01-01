import Link from "next/link";
import { PENDING, VOTES_LATER } from "@/lib/results-only";

/** いちばん新しい議会。賛否がまだなくても、結果が出た時点でトップに出す */
export function Newest() {
  const newest = PENDING[0];
  if (!newest) return null;
  const href = `/sessions/${newest.id}/`;
  return (
    <section className="mt-10">
      <p className="text-sm font-bold text-brand">いちばん新しい議会</p>
      <h2 className="text-xl">{newest.plain}で決まったこと</h2>
      <p className="mt-1 text-sub">
        {newest.items.length}件を採決しました。{VOTES_LATER}
      </p>
      <ul className="panel mt-4 divide-y divide-line">
        {newest.picks.map((item) => (
          <li key={item.key} className="px-5 py-3">
            <b className="block leading-relaxed">{item.title}</b>
            <span className="text-sm text-sub">{item.label}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4">
        <Link href={href} className="link font-bold">
          {newest.items.length}件を全部見る
        </Link>
      </p>
    </section>
  );
}
