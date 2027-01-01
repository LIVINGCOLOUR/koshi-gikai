import type { Metadata } from "next";
import Link from "next/link";
import { Exchange, NationalVotes, TwoVotes } from "@/components/council/diagrams";
import { GuideLayout, Part } from "@/components/council/guide-layout";
import { AUTONOMY_LAW, COUNCIL } from "@/data/sources";
import { PICKUPS } from "@/lib/bills";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  path: "/council/",
  title: "合志市議会とは",
  description: "合志市議会は何をするところで、市長とはどんな関係なのか。国のしくみとの違いもまとめました。",
});

const COMPARE = [
  { point: "選挙で選ぶ人", city: "市長と市議会議員の両方", nation: "国会議員だけ" },
  { point: "トップの決まり方", city: "市民が市長を直接選ぶ", nation: "国会が内閣総理大臣を指名する" },
];

export default function CouncilPage() {
  return (
    <GuideLayout
      page="overview"
      lead="市議会は何をするところで、市長とはどんな関係なのか。いちばんもとの部分をまとめました。"
      sources={[COUNCIL.outline, AUTONOMY_LAW]}
    >
      <Part title="どんなことを決めている？">
        <p>
          市民の代わりに話し合い、市のお金の使い方やルールを決めています。最近は、こんなことを決めました。
        </p>
        <ul className="panel divide-y divide-line px-5">
          {PICKUPS.map((bill) => (
            <li key={bill.slug}>
              <Link href={`/bills/${bill.slug}/`} className="link block py-3 font-bold">
                {bill.title}
              </Link>
            </li>
          ))}
        </ul>
      </Part>
      <Part title="市の政治のしくみ">
        <p>
          市のことを、市民全員が集まって話し合うのは難しいので、選挙で代表を選びます。それが市長と市議会議員です。この2つを別々の選挙で選ぶしくみを、
          <strong>二元代表制</strong>といいます。
        </p>
        <TwoVotes />
      </Part>
      <Part title="市長との関係">
        <p>
          市長が出した予算や条例の案を、市議会が話し合って、多数決で決めます。市長は、決まったことをもとに市の仕事を進めます。市の仕事がきちんと進んでいるかを確かめるのも、市議会の役目です。
        </p>
        <Exchange />
      </Part>
      <Part title="国のしくみとの違い">
        <p>
          国では、国民が選挙で選ぶのは国会議員だけです。内閣総理大臣は、国会が指名します。これを
          <strong>議院内閣制</strong>
          といいます。
        </p>
        <NationalVotes />
        <Comparison />
        <p>
          市長も議員も市民が直接選ぶので、どちらかの言いなりにならず、おたがいに確かめ合うことが期待されています。
        </p>
      </Part>
    </GuideLayout>
  );
}

function Comparison() {
  return (
    <div className="panel">
      <table className="w-full table-fixed text-left">
        <thead>
          <tr className="text-sm text-sub">
            <th className="w-[28%] px-3 py-2">
              <span className="sr-only">比べること</span>
            </th>
            <th className="px-2 py-2 text-brand">市</th>
            <th className="px-2 py-2">国</th>
          </tr>
        </thead>
        <tbody>
          {COMPARE.map((row) => (
            <tr key={row.point} className="border-t border-line align-top leading-relaxed">
              <th className="px-3 py-3 text-sm text-sub">{row.point}</th>
              <td className="px-2 py-3">{row.city}</td>
              <td className="px-2 py-3">{row.nation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
