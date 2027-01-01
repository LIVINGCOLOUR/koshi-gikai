import Link from "next/link";
import type { ListItem } from "@/lib/list-item";

/** 議案の行。トップ・議会ごと・検索で同じ見た目にする */
export function BillRows({ items, showWhen = false }: { items: ListItem[]; showWhen?: boolean }) {
  return (
    <ul className="panel divide-y divide-line overflow-hidden">
      {items.map((b) => (
        <li key={b.slug}>
          <Link href={`/bills/${b.slug}/`} prefetch={false} className="block px-4 py-3 hover:bg-wash">
            <span className="block font-bold leading-relaxed">{b.title}</span>
            <span className="flex flex-wrap gap-x-3 text-sm text-sub">
              <span className={b.passed ? "" : "font-bold text-no"}>{b.result}</span>
              <span className={b.split ? "font-bold text-ink" : ""}>{b.votes}</span>
              {showWhen && <span>{b.when}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
