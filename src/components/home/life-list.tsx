import Link from "next/link";
import { LIFE } from "@/data/life";
import { findBill } from "@/lib/bills";

/** くらしの場面から、決まったことへ入る */
export function LifeList() {
  return (
    <section className="mt-10">
      <h2 className="text-xl">あなたのくらしに近いのは？</h2>
      <p className="mt-1 text-sub">学校も、道路も、証明書も。身近なことが、市議会で決まっています。</p>
      <ul className="panel mt-4 divide-y divide-line overflow-hidden">
        {LIFE.map((item) => (
          <li key={item.slug}>
            <Link
              href={`/bills/${item.slug}/`}
              className="flex items-center gap-3 px-5 py-4 hover:bg-yes-wash"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-brand">{item.who}</span>
                <b className="block leading-relaxed">{item.text}</b>
                <span className="block text-sm text-sub">{findBill(item.slug).session.plain}</span>
              </span>
              <svg viewBox="0 0 8 12" className="w-2 shrink-0 text-brand" aria-hidden="true">
                <path d="M1 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
