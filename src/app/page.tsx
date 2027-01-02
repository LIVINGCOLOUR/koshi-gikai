import Link from "next/link";
import { Hero } from "@/components/hero";
import { TopHero } from "@/components/home/lead";
import { LifeList } from "@/components/home/life-list";
import { Menus } from "@/components/home/menus";
import { Newest } from "@/components/home/newest";
import { RowLink } from "@/components/home/row-link";
import { Talking } from "@/components/home/talking";
import { Today } from "@/components/today";
import { VoteSummary } from "@/components/votes";
import { HERO } from "@/data/life";
import { BILLS, LATEST, PICKUPS, SESSIONS } from "@/lib/bills";
import { SITE } from "@/lib/site";
import type { Bill } from "@/lib/types";
import { isSplit } from "@/lib/votes";

export default function Home() {
  const { session, bills } = LATEST;
  return (
    <>
      <TopHero>
        <Hero />
      </TopHero>
      <LifeList />
      <Talking />
      <Newest />
      <section className="mt-12">
        <h2 className="text-xl">{session.plain}で決まったこと</h2>
        <p className="mt-1 text-sub">
          {bills.length}件のうち{bills.filter((b) => isSplit(b.votes)).length}件で、意見が割れました。
        </p>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {PICKUPS.filter((bill) => bill.slug !== HERO.slug).map((bill, i) => (
            <Pickup key={bill.slug} bill={bill} large={i === 0} />
          ))}
        </ul>
        <p className="mt-4">
          <Link href={`/sessions/${session.id}/`} className="link font-bold">
            {bills.length}件を全部見る
          </Link>
        </p>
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

/** いちばん上の1件だけを大きく、説明つきで出す */
function Pickup({ bill, large }: { bill: Bill; large: boolean }) {
  return (
    <RowLink href={`/bills/${bill.slug}/`}>
      <h3 className={large ? "text-2xl" : "text-base"}>{bill.title}</h3>
      {large && <p className="mt-2 text-sub">{bill.lead}</p>}
      <div className={large ? "mt-4" : "mt-2"}>
        <VoteSummary bill={bill} />
      </div>
    </RowLink>
  );
}

function Find() {
  return (
    <section className="mt-12">
      <h2 className="text-xl">気になる言葉で探す</h2>
      <p className="mt-1 text-sub">
        {SESSIONS.at(-1)?.session.year}年5月からの{BILLS.length}件から探せます。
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
          決まったことを、議会ごとに見る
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
