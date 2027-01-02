import type { Metadata } from "next";
import Link from "next/link";
import { SESSIONS } from "@/lib/bills";
import { pageMeta } from "@/lib/meta";
import { PENDING } from "@/lib/results-only";
import { isSplit } from "@/lib/votes";

export const metadata: Metadata = pageMeta({
  path: "/sessions/",
  title: "決まったこと",
  searchTitle: "合志市議会の結果（議会ごと）",
  description: "合志市議会で決まったことを、2023年5月から、議会ごとに見られます。",
});

export default function SessionsPage() {
  const years = [...new Set([...PENDING.map((s) => s.year), ...SESSIONS.map((s) => s.session.year)])];
  return (
    <>
      <h1 className="text-2xl sm:text-3xl">決まったこと</h1>
      <p className="mt-2 text-sub">議会ごとに見られます。2023年5月から、いまの議員の任期の分です。</p>
      {years.map((year) => (
        <section key={year} className="mt-8">
          <h2 className="mb-2 text-lg">{year}年</h2>
          <ul className="panel divide-y divide-line overflow-hidden">
            {PENDING.filter((s) => s.year === year).map((s) => (
              <li key={s.id}>
                <Link href={`/sessions/${s.id}/`} className="block px-4 py-3 hover:bg-wash">
                  <span className="block font-bold">{s.plain}</span>
                  <span className="text-sm text-sub">
                    {s.name}・{s.items.length}件・結果だけ（賛否は未だ未公開です）
                  </span>
                </Link>
              </li>
            ))}
            {SESSIONS.filter((s) => s.session.year === year).map(({ session, bills }) => (
              <li key={session.id}>
                <Link href={`/sessions/${session.id}/`} className="block px-4 py-3 hover:bg-wash">
                  <span className="block font-bold">{session.plain}</span>
                  <span className="text-sm text-sub">
                    {session.name}・{bills.length}件・割れたのは{bills.filter((b) => isSplit(b.votes)).length}
                    件
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
