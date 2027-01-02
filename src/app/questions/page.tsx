import type { Metadata } from "next";
import { QuestionCard } from "@/components/question";
import { Sources } from "@/components/sources";
import { QUESTIONS } from "@/data/questions/r8-3";
import { dayori, QUESTION_LIST } from "@/data/sources";
import { LATEST } from "@/lib/bills";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  path: "/questions/",
  title: "議員が市に聞いたこと",
  searchTitle: "合志市議会の一般質問：議員が市に聞いたこと",
  description: `合志市の${LATEST.session.plain}で、議員が市に質問したことと、市の答えです。`,
});

export default function QuestionsPage() {
  return (
    <>
      <h1 className="text-2xl sm:text-3xl">議員が市に聞いたこと</h1>
      <p className="mt-2 text-sub">
        {LATEST.session.plain}では、{QUESTIONS.length}
        人が質問しました。市議会だよりの記事を短くまとめています。
      </p>
      {QUESTIONS.map((q) => (
        <QuestionCard key={q.name} question={q} />
      ))}
      <Sources items={[dayori(83), QUESTION_LIST]} />
    </>
  );
}
