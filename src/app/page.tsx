import Link from "next/link";
import { Hero } from "@/components/hero";
import { LifeList } from "@/components/home/life-list";
import { Menus } from "@/components/home/menus";
import { Today } from "@/components/today";
import { VoteSummary } from "@/components/votes";
import { HERO } from "@/data/life";
import { BILLS, LATEST, PICKUPS, SESSIONS } from "@/lib/bills";
import { PENDING } from "@/lib/results-only";
import { SITE } from "@/lib/site";
import type { Bill } from "@/lib/types";
import { isSplit } from "@/lib/votes";

export default function Home() {
  const { session, bills } = LATEST;
  return (
    <>
      <Hero />
      <LifeList />
      <section className="mt-12">
        <h2 className="text-xl">{session.plain}で決まったこと</h2>
        <p className="mt-1 text-sub">
          {bills.length}件を採決し、{bills.filter((b) => isSplit(b.votes)).length}件で賛否が割れました。
        </p>
        <ul className="mt-5 grid gap-4 sm:grid-cols-3">
          {PICKUPS.filter((bill) => bill.slug !== HERO.slug).map((bill) => (
            <Pickup key={bill.slug} bill={bill} />
          ))}
        </ul>
        <p className="mt-4">
          <Link href={`/sessions/${session.id}/`} className="link font-bold">
            {bills.length}件を全部見る
          </Link>
        </p>
        {PENDING.map((s) => (
          <p key={s.id} className="mt-3">
            <Link href={`/sessions/${s.id}/`} className="link font-bold">
              {s.plain}の{s.items.length}件を見る
            </Link>
            <span className="block text-sm text-sub">
              結果だけです。議員ごとの賛否は、まだ公開されていません。
            </span>
          </p>
        ))}
      </section>
      <Find />
      <section className="mt-12">
        <h2 className="mb-4 text-xl">市議会って、どんなところ？</h2>
        <Menus />
        <Today />
      </section>
      <About />
    </>
  );
}

function Pickup({ bill }: { bill: Bill }) {
  return (
    <li>
      <Link href={`/bills/${bill.slug}/`} className="panel flex h-full flex-col p-5 hover:border-brand">
        <h3 className="text-lg">{bill.title}</h3>
        <p className="mt-2 mb-4 text-sm leading-relaxed text-sub">{bill.lead}</p>
        <div className="mt-auto">
          <VoteSummary bill={bill} />
        </div>
      </Link>
    </li>
  );
}

function Find() {
  return (
    <section className="mt-12">
      <h2 className="text-xl">過去の議案を探す</h2>
      <p className="mt-1 text-sub">
        {SESSIONS.at(-1)?.session.year}年5月からの{BILLS.length}件を見られます。
      </p>
      <form action="/search/" className="mt-3 flex gap-2">
        <input
          type="search"
          name="q"
          aria-label="探す言葉"
          placeholder="例：給食"
          className="min-w-0 flex-1 rounded-lg border border-sub bg-white px-4 py-3"
        />
        <button type="submit" className="rounded-lg bg-brand px-6 font-bold text-white">
          探す
        </button>
      </form>
      <p className="mt-3">
        <Link href="/sessions/" className="link font-bold">
          議会ごとに見る
        </Link>
      </p>
    </section>
  );
}

function About() {
  return (
    <section className="mt-14">
      <h2 className="text-xl">{SITE.name}とは</h2>
      <p className="mt-2">
        {SITE.description}
        わかりやすくまとめ直しているので、正確な内容は、各ページの「もとの資料」で確かめてください。
      </p>
      <p className="mt-2">
        <Link href="/about/" className="link font-bold">
          このサイトについて
        </Link>
      </p>
    </section>
  );
}
