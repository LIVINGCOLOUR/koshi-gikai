import type { Metadata } from "next";
import Link from "next/link";
import { GuideLayout, Part, Terms } from "@/components/council/guide-layout";
import { OTHER_POWERS, RESULT_WORDS } from "@/data/council-guide";
import { AUTONOMY_LAW, COUNCIL, rules } from "@/data/sources";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  path: "/council/powers/",
  title: "合志市議会の権限",
  description: "合志市議会が決められること、調べられること。可決・認定・承認などの言葉の意味もまとめました。",
});

export default function PowersPage() {
  return (
    <GuideLayout
      page="powers"
      lead="市議会には、市の考えを決め、市の仕事を確かめるための力が、法律で与えられています。"
      sources={[AUTONOMY_LAW, rules("議決に付すべき契約及び財産の取得又は処分に関する条例"), COUNCIL.charter]}
    >
      <Part title="決める（議決権）">
        <p>いちばん中心になる力です。次のようなことは、市議会が決めないと進められません。</p>
        <ul className="panel list-disc space-y-1 py-4 pr-5 pl-10">
          <li>条例を作る、変える、なくす</li>
          <li>予算を決める</li>
          <li>決算を認めるかどうかを決める</li>
          <li>まちづくりの長い計画のもと（基本構想）を決める</li>
          <li>1億5,000万円以上の工事などの契約を結ぶ</li>
          <li>2,000万円以上の物や土地を買う、売る（土地は5,000平方メートル以上のもの）</li>
        </ul>
      </Part>
      <Part title="調べる（調査権）">
        <p>
          市の仕事について調べられます。特に必要なときは、関係する人に来てもらって話を聞いたり、記録を出してもらったりできます。地方自治法の第100条にあるので「100条調査」とも呼ばれます。
        </p>
      </Part>
      <Part title="確かめる（検査権・監査の請求）">
        <p>
          市の書類を調べ、市長などに報告を求めて、仕事の進め方やお金の出し入れを検査できます。監査委員に監査を求めることもできます。
        </p>
      </Part>
      <Part title="そのほかの力">
        <Terms items={OTHER_POWERS} />
        <p>
          市民からの要望も受け付けます。くわしくは
          <Link href="/council/petitions/" className="link">
            請願・陳情とは
          </Link>
          へ。
        </p>
      </Part>
      <Part title="市長が先に決めるとき（専決処分）">
        <p>
          急ぎで、議会を開く時間がないことが明らかなときなどは、市長が先に決めることができます。そのあとの議会で報告して、承認を求めます。小さなことで、議会が前もって任せたものは、報告だけで済みます。
        </p>
      </Part>
      <Part title="結果の言葉">
        <p>議案の種類によって、結果の呼び方が変わります。</p>
        <Terms items={RESULT_WORDS} />
      </Part>
    </GuideLayout>
  );
}
