import type { ReactNode } from "react";
import { SEATS_AS_OF } from "@/data/council-seats";
import type { Member } from "@/data/members";
import { PROFILES } from "@/data/profiles";
import { committeesOf, factionOf } from "@/lib/profile";

/** 政党・会派・経歴。19人とも同じ項目を同じ順で出し、分からない項目は、そう書く */
export function ProfileCard({ member }: { member: Member }) {
  const { party, partyRole, terms, career, link } = PROFILES[member.name];
  return (
    <dl className="panel mt-4 divide-y divide-line px-5">
      <Row label="政党">
        {party}
        <When>2023年4月の市議選の届け出</When>
        {partyRole && <span className="mt-1 block">{partyRole}</span>}
      </Row>
      <Row label="会派">
        {factionOf(member.name)}
        <When>{SEATS_AS_OF}時点。会派は、議会の中で一緒に活動するグループです</When>
      </Row>
      <Row label="当選">
        {terms}回<When>2006年に合志市ができてからの回数</When>
      </Row>
      <Row label="委員会">
        <List items={committeesOf(member.name)} />
        <When>{SEATS_AS_OF}時点</When>
      </Row>
      <Row label="経歴">
        {career.length > 0 ? (
          <>
            <List items={career} />
            <When>2023年4月の選挙公報に、本人が書いたもの</When>
          </>
        ) : (
          "2023年4月の選挙公報には、書かれていません"
        )}
      </Row>
      <Row label="サイト">
        {link ? (
          <a href={link.url} target="_blank" rel="noreferrer" className="link">
            {link.label}
          </a>
        ) : (
          "公式のページは見つかりませんでした"
        )}
      </Row>
    </dl>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex gap-3 py-3">
      <dt className="w-20 shrink-0 font-bold text-brand">{label}</dt>
      <dd className="min-w-0">{children}</dd>
    </div>
  );
}

const When = ({ children }: { children: ReactNode }) => (
  <span className="block text-sm text-sub">{children}</span>
);

const List = ({ items }: { items: string[] }) => (
  <ul>
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);
