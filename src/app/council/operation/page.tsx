import type { Metadata } from "next";
import Link from "next/link";
import { Flow } from "@/components/council/diagrams";
import { GuideLayout, Part, Terms } from "@/components/council/guide-layout";
import { Out } from "@/components/out";
import { COMMITTEE_ROLES, MEETING_FLOW } from "@/data/council-guide";
import { AUTONOMY_LAW, COUNCIL, COUNCIL_TABLE, rules } from "@/data/sources";
import { BILLS, SPLIT_BILLS } from "@/lib/bills";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  path: "/council/operation/",
  title: "合志市議会の運営",
  description: "合志市議会はいつ開かれ、どう決まるのか。委員会の役割と、会議の見かたもまとめました。",
});

export default function OperationPage() {
  return (
    <GuideLayout
      page="operation"
      lead="市議会はいつ開かれ、どんな順番で決まるのか。見る方法もまとめました。"
      sources={[
        COUNCIL.flow,
        COUNCIL.schedule,
        COUNCIL.listen,
        COUNCIL_TABLE,
        rules("定例会の回数の条例、定例会招集規則、委員会条例、会議規則、傍聴規則"),
        AUTONOMY_LAW,
      ]}
    >
      <Part title="いつ開かれる？">
        <ul className="grid grid-cols-4 gap-2 text-center leading-snug">
          {[3, 6, 9, 12].map((month) => (
            <li key={month} className="rounded-xl bg-yes-wash px-1 py-3">
              <b className="block text-lg">{month}月</b>
              <span className="text-sm text-sub">定例会</span>
            </li>
          ))}
          <li className="col-span-4 rounded-xl bg-wash px-1 py-3">
            <b className="block text-lg">必要なとき</b>
            <span className="text-sm text-sub">臨時会</span>
          </li>
        </ul>
        <p>
          市長が議員を集めて開きます。定例会は年に4回で、始まりが早まることもあります。2026年の1回目は、1月29日から2月25日まででした。
        </p>
      </Part>
      <Part title="どうやって決まる？">
        <p>
          議員全員が集まる<strong>本会議</strong>と、分かれてくわしく調べる<strong>委員会</strong>があります。
        </p>
        <Flow caption="定例会の流れ（2026年12月の例）" steps={MEETING_FLOW} />
        <p>
          ふつうは、出席した議員の半分より多くが賛成すると決まります。議長は採決に加わらず、賛成と反対が同じ数のときだけ、どちらかに決めます。
        </p>
        <p>
          2023年5月からの{BILLS.length}件では、{BILLS.length - SPLIT_BILLS.length}件で賛否が分かれず、
          {SPLIT_BILLS.length}
          件で分かれました。
          <Link href="/search/" className="link">
            議案を探す
          </Link>
        </p>
      </Part>
      <Part title="委員会">
        <p>常任委員会は、市の部署ごとに受け持ちが決まっています。</p>
        <Terms items={COMMITTEE_ROLES} />
        <p>
          議員は、総務・文教経済・健康福祉のどれか1つと、予算決算に入ります。議長は、議会の同意があれば外れることができます。任期は2年です。
        </p>
      </Part>
      <Part title="見るには？">
        <Terms
          items={[
            {
              name: "インターネットで見る",
              text: (
                <>
                  本会議は、<Out href={COUNCIL.video.url}>インターネット中継</Out>があります。
                </>
              ),
            },
            {
              name: "議場で見る",
              text: "市役所3階です。当日の受付で住所と名前を書けば、本会議を見られます。席は50席で、2席は車いす用です。写真や録音はできません。",
            },
            {
              name: "委員会を見る",
              text: "委員長の許可がいります。前もって議会事務局（096-248-2038）に連絡してください。",
            },
            {
              name: "あとで読む",
              text: (
                <>
                  本会議での発言は、<Out href={COUNCIL.minutes.url}>会議録</Out>で読めます。
                </>
              ),
            },
          ]}
        />
      </Part>
    </GuideLayout>
  );
}
