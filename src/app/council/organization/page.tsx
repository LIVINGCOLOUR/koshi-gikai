import type { Metadata } from "next";
import Link from "next/link";
import { GuideLayout, Part, Terms } from "@/components/council/guide-layout";
import { PAY, SEAT_HISTORY } from "@/data/council-guide";
import { SEATS_AS_OF, SPEAKER, VICE_SPEAKER } from "@/data/council-seats";
import { MEMBERS } from "@/data/members";
import { AUTONOMY_LAW, COUNCIL, COUNCIL_TABLE, rules } from "@/data/sources";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  path: "/council/organization/",
  title: "合志市議会の組織",
  description: "合志市議会の議員の人数・任期・報酬・会派、議長と副議長、議会事務局についてまとめました。",
});

export default function OrganizationPage() {
  return (
    <GuideLayout
      page="organization"
      lead="市議会には、だれがいて、どんな役目をしているのか。"
      sources={[
        COUNCIL.outline,
        COUNCIL.members,
        COUNCIL_TABLE,
        rules("議員定数条例、議員報酬の条例、会派の要綱、事務局処務規程"),
        AUTONOMY_LAW,
      ]}
    >
      <Part title="議員">
        <p>
          議員は、4年に1度の選挙で選ばれます。いまの任期は2027年4月30日までです。人数は条例で決まっていて、いまは19人です。
        </p>
        <p className="text-sm font-bold text-sub">議員の人数の移り変わり</p>
        <div className="panel">
          <table className="w-full text-left">
            <tbody>
              {SEAT_HISTORY.map((row) => (
                <tr key={row.from} className="border-t border-line first:border-0">
                  <td className="px-5 py-2">{row.from}</td>
                  <td className="px-5 py-2 text-right font-bold whitespace-nowrap">{row.seats}人</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          <Link href="/members/" className="link font-bold">
            いまの議員19人を見る
          </Link>
        </p>
      </Part>
      <Part title="会派">
        <p>
          同じ考えを持つ議員が集まって作るグループです。議長に届けを出して作り、1人でも作れます。入らない議員もいます。政党とは別のものです。
        </p>
      </Part>
      <Part title="議長・副議長">
        <p>議員の中から、議員の選挙で選びます。</p>
        <Terms
          items={[
            {
              name: "議長",
              text: (
                <>
                  議会を代表し、会議を進めます。いまは
                  <MemberLink name={SPEAKER} />
                  議員です。
                </>
              ),
            },
            {
              name: "副議長",
              text: (
                <>
                  議長がいないときに、代わりを務めます。いまは
                  <MemberLink name={VICE_SPEAKER} />
                  議員です。
                </>
              ),
            },
          ]}
        />
        <p className="text-sm text-sub">{SEATS_AS_OF}時点です。</p>
      </Part>
      <Part title="議員の報酬">
        <p>条例で決まっている月額です。このほかに、期末手当があります。</p>
        <div className="panel">
          <table className="w-full text-left">
            <tbody>
              {PAY.map((row) => (
                <tr key={row.role} className="border-t border-line first:border-0">
                  <td className="px-5 py-2">{row.role}</td>
                  <td className="px-5 py-2 text-right font-bold whitespace-nowrap">
                    {row.yen.toLocaleString("ja-JP")}円
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Part>
      <Part title="議会事務局">
        <p>
          議会を支える市の職員の部署です。会議の準備、会議録や「市議会だより」づくり、請願・陳情や傍聴の受付などをしています。
        </p>
      </Part>
    </GuideLayout>
  );
}

function MemberLink({ name }: { name: string }) {
  const member = MEMBERS.find((m) => m.name === name);
  if (!member) throw new Error(`議員がいません: ${name}`);
  return (
    <Link href={`/members/${member.id}/`} className="link whitespace-nowrap">
      {name}
    </Link>
  );
}
