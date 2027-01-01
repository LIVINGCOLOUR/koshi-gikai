import type { Metadata } from "next";
import Link from "next/link";
import { Sources } from "@/components/sources";
import { FACTIONS_SOURCE, SEATS_AS_OF } from "@/data/council-seats";
import { MEMBERS } from "@/data/members";
import { PROFILES } from "@/data/profiles";
import { ELECTION } from "@/data/sources";
import { pageMeta } from "@/lib/meta";
import { councilRoleOf, factionNameOf } from "@/lib/profile";

export const metadata: Metadata = pageMeta({
  path: "/members/",
  title: "合志市議会の議員",
  description: "合志市議会の議員19人。政党と会派、一人ひとりの賛否・質問・経歴が見られます。",
});

export default function MembersPage() {
  return (
    <>
      <h1 className="text-2xl sm:text-3xl">合志市議会の議員</h1>
      <p className="mt-2 text-sub">名前を押すと、賛否と質問、経歴が見られます。議席の順です。</p>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {MEMBERS.map((m) => (
          <li key={m.id}>
            <Link href={`/members/${m.id}/`} className="panel block h-full p-4 hover:border-brand">
              <b className="block text-lg">{m.name}</b>
              <span className="block text-sm text-brand">{councilRoleOf(m.name)}</span>
              <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm leading-snug">
                <dt className="text-sub">政党</dt>
                <dd>{PROFILES[m.name].party}</dd>
                <dt className="text-sub">会派</dt>
                <dd>{factionNameOf(m.name)}</dd>
              </dl>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-sub">
        政党は、2023年4月の市議選の届け出です。会派は、議会の中で一緒に活動するグループで、{SEATS_AS_OF}
        時点です。議長は、会派を離れています。
      </p>
      <Sources items={[...ELECTION, FACTIONS_SOURCE]} />
    </>
  );
}
