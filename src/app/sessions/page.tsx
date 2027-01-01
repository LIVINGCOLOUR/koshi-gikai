import type { Metadata } from "next";
import Link from "next/link";
import { SESSIONS } from "@/lib/bills";
import { pageMeta } from "@/lib/meta";
import { isSplit } from "@/lib/votes";

export const metadata: Metadata = pageMeta({
  path: "/sessions/",
  title: "議会ごとに見る",
  description: "2023年5月からの合志市議会を、開かれた議会ごとに見られます。",
});

export default function SessionsPage() {
  const years = [...new Set(SESSIONS.map((s) => s.session.year))];
  return (
    <>
      <h1 className="text-2xl sm:text-3xl">議会ごとに見る</h1>
      <p className="mt-2 text-sub">2023年5月から、いまの議員の任期の分です。</p>
      {years.map((year) => (
        <section key={year} className="mt-8">
          <h2 className="mb-2 text-lg">{year}年</h2>
          <ul className="panel divide-y divide-line overflow-hidden">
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
