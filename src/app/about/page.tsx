import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Out } from "@/components/out";
import { Sources } from "@/components/sources";
import { COUNCIL, dayori, GOMI, KASAMA, QUESTION_LIST, RESULTS } from "@/data/sources";
import { LATEST } from "@/lib/bills";
import { pageMeta } from "@/lib/meta";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({ path: "/about/", title: "このサイトについて" });

export default function AboutPage() {
  return (
    <>
      <h1 className="text-2xl sm:text-3xl">このサイトについて</h1>
      <p className="mt-4">{SITE.description}</p>
      <Part title="載せていること">
        <p>
          いまの議員の任期（2023年5月から）に採決した議案の結果と、議員ごとの賛成・反対です。議員の質問と市の答えは、いちばん新しい議会の分を載せています。採決のない報告は載せていません。議員ごとの賛否がまだ公開されていない議会は、結果だけを先に載せます。
        </p>
      </Part>
      <Part title="正しさについて">
        <p>
          賛成・反対の人数は、市議会だよりの表と1件ずつ照らし合わせています。賛成・反対の理由は、採決の前に議員が述べた意見を、会議録から短くまとめたものです。説明と理由は短くまとめ直したものなので、抜けや間違いがあるかもしれません。大事なことは、各ページの「もとの資料」で確かめてください。
        </p>
        <p className="mt-3">
          間違いを見つけたら、
          <Link href="/contact/" className="link">
            お問い合わせ
          </Link>
          から教えてください。確かめて直します。
        </p>
      </Part>
      <Part title="立場について">
        <p>{SITE.operator}が運営しています。特定の議員・候補者・政党を、応援も批判もしません。</p>
        <p className="mt-3">
          サイトのマークは、合志市の花のカスミソウを、このサイトで描いたものです。市の公式のマークではありません。
        </p>
      </Part>
      <Part title="選挙の期間">
        <p>市議会議員選挙の告示日から投票日までは、更新を止めます。間違いの訂正だけをします。</p>
      </Part>
      <Part title="プログラムについて">
        <p>
          公開されているプログラム（AGPL-3.0）をもとに、合志市向けに大きく作り変えています。このサイトのプログラムも、同じ条件で公開します。
        </p>
        <p className="mt-3">
          「市議会のしくみ」の5ページとトップの形は、
          <Out href={KASAMA.url}>{KASAMA.label}</Out>
          （AGPL-3.0）をもとに、2027年1月に合志市の内容で作り直しました。
        </p>
      </Part>
      <Sources items={[dayori(LATEST.session.issue), RESULTS, COUNCIL.minutes, QUESTION_LIST, GOMI]} />
    </>
  );
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="mb-2 text-lg">{title}</h2>
      {children}
    </section>
  );
}
