import type { Metadata } from "next";
import { type MemberVote, MemberVotes } from "@/components/member-votes";
import { ProfileCard } from "@/components/profile-card";
import { QuestionCard } from "@/components/question";
import { Sources } from "@/components/sources";
import { FACTIONS_SOURCE, SEATS_SOURCE } from "@/data/council-seats";
import { MEMBERS, type Member, plainName } from "@/data/members";
import { QUESTIONS } from "@/data/questions/r8-3";
import { dayori, ELECTION, QUESTION_LIST, RESULTS } from "@/data/sources";
import { LATEST, SPLIT_BILLS } from "@/lib/bills";
import { pageMeta } from "@/lib/meta";
import { councilRoleOf } from "@/lib/profile";
import { markOf, resultOf } from "@/lib/votes";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => MEMBERS.map((m) => ({ id: m.id }));

const findMember = (id: string): Member => {
  const member = MEMBERS.find((m) => m.id === id);
  if (!member) throw new Error(`議員がいません: ${id}`);
  return member;
};

const votesOf = (member: Member): MemberVote[] =>
  SPLIT_BILLS.flatMap((bill) => {
    const mark = markOf(bill.votes, bill.session, plainName(member));
    const { slug, title, session, votes } = bill;
    return mark ? [{ slug, title, when: session.plain, result: resultOf(votes).label, mark }] : [];
  });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, name } = findMember((await params).id);
  return pageMeta({
    path: `/members/${id}/`,
    title: `${name}議員の会派・賛否・質問`,
    description: `2023年5月からの議会での、${name}議員の賛否と質問、会派や経歴です。`,
  });
}

export default async function MemberPage({ params }: Props) {
  const member = findMember((await params).id);
  const question = QUESTIONS.find((q) => q.name === member.name);
  const votes = votesOf(member);
  const role = councilRoleOf(member.name);
  const asChair = SPLIT_BILLS.length - votes.length;
  return (
    <>
      <h1 className="text-2xl sm:text-3xl">
        <span className="block text-sm font-normal text-sub">{member.kana}</span>
        {member.name}
        {role && <span className="ml-3 text-base font-normal text-sub">{role}</span>}
      </h1>
      <ProfileCard member={member} />
      <section className="mt-8">
        <h2 className="text-xl">{LATEST.session.plain}で市に聞いたこと</h2>
        {question ? (
          <QuestionCard question={question} showName={false} />
        ) : (
          <p className="mt-2">
            一般質問をしていません。{plainName(member) === LATEST.session.chair && "議長です。"}
          </p>
        )}
      </section>
      <section className="mt-10">
        <h2 className="text-xl">賛否が割れた議案</h2>
        <p className="mt-1 text-sm text-sub">
          2023年5月からの{SPLIT_BILLS.length}件です。
          {asChair > 0 && `このうち${asChair}件は、議長だったので採決に加わっていません。`}
          採決の前に議員が述べた理由は、議案を押すと見られます。
        </p>
        <MemberVotes votes={votes} />
      </section>
      <Sources
        items={[
          FACTIONS_SOURCE,
          SEATS_SOURCE,
          ...ELECTION,
          dayori(LATEST.session.issue),
          ...(question ? [QUESTION_LIST] : []),
          RESULTS,
        ]}
      />
    </>
  );
}
