import type { Metadata } from "next";
import Link from "next/link";
import { Flow } from "@/components/council/diagrams";
import { GuideLayout, Part } from "@/components/council/guide-layout";
import { Out } from "@/components/out";
import { PETITION_FLOW } from "@/data/council-guide";
import { AUTONOMY_LAW, COUNCIL, rules } from "@/data/sources";
import { BILLS } from "@/lib/bills";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  path: "/council/petitions/",
  title: "請願・陳情とは（合志市議会）",
  description:
    "合志市議会に要望を出す「請願」と「陳情」の違い、書くこと、締め切り、出したあとの流れをまとめました。",
});

const KINDS = [
  { name: "請願", text: "議員1人以上の紹介がいります。委員会で調べてから、本会議で決めます。" },
  {
    name: "陳情",
    text: "議員の紹介はいりません。委員会で調べるのは、国や県への意見書を求めるものなどで、議長が必要と認めたものです。",
  },
];

const ITEMS = [
  "「請願書」または「陳情書」という題名",
  "要望の内容と理由",
  "出す日",
  "住所と名前（署名、または名前と印鑑）",
];

export default function PetitionsPage() {
  const petitions = BILLS.filter((bill) => bill.votes.key.startsWith("請"));
  return (
    <GuideLayout
      page="petitions"
      lead="市への要望を、文書で市議会に出す方法です。だれでも出せます。"
      sources={[COUNCIL.petition, rules("市議会請願及び陳情取扱い要綱、会議規則"), AUTONOMY_LAW]}
    >
      <Part title="請願と陳情の違い">
        <dl className="grid grid-cols-2 gap-3">
          {KINDS.map((kind) => (
            <div key={kind.name} className="panel p-4">
              <dt className="text-lg font-bold text-brand">{kind.name}</dt>
              <dd className="leading-relaxed">{kind.text}</dd>
            </div>
          ))}
        </dl>
      </Part>
      <Part title="出し方">
        <p>日本語で書いて、市議会の議長あてに、議会事務局へ出します。いつでも受け付けています。</p>
        <ul className="panel list-disc space-y-1 py-4 pr-5 pl-10">
          {ITEMS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          請願書には、紹介する議員の署名（または名前と印鑑）もいります。会社や団体で出すときは、団体の名前と場所、代表者の名前を書きます。
        </p>
        <p>
          <Out href={COUNCIL.petition.url}>書き方と書式の例</Out>
        </p>
      </Part>
      <Part title="締め切り">
        <p>
          定例会の前に開かれる議会運営委員会の、前々日までに受け付けられたものが、その定例会で扱われます。過ぎたものは、次の定例会になります。
        </p>
      </Part>
      <Part title="出したあとの流れ">
        <Flow caption="請願の流れ" steps={PETITION_FLOW} />
        <p>
          市の仕事に関係のないこと、個人の秘密や名誉を傷つけるおそれのあること、裁判中のことなどを求める陳情は、委員会にはかけず、議長が預かるか、議員に写しを配ります。
        </p>
      </Part>
      {petitions.length > 0 && (
        <Part title="これまでの請願">
          <p>2023年5月からの議会で採決された請願は、{petitions.length}件です。</p>
          <ul className="panel divide-y divide-line px-5">
            {petitions.map((bill) => (
              <li key={bill.slug}>
                <Link href={`/bills/${bill.slug}/`} className="link block py-3 font-bold">
                  {bill.title}
                </Link>
              </li>
            ))}
          </ul>
        </Part>
      )}
    </GuideLayout>
  );
}
