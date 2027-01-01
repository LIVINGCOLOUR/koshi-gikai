import Link from "next/link";
import { MEMBERS } from "@/data/members";
import type { Question } from "@/lib/types";

export function QuestionCard({ question, showName = true }: { question: Question; showName?: boolean }) {
  const member = MEMBERS.find((m) => m.name === question.name);
  return (
    <article className="panel mt-4 p-5">
      <h2 className="text-xl">{question.title}</h2>
      {showName && member && (
        <p className="mt-1 text-sm">
          質問した人：
          <Link href={`/members/${member.id}/`} className="link font-bold">
            {member.name}
          </Link>
        </p>
      )}
      <dl className="mt-3">
        {question.pairs.map((pair) => (
          <div key={pair.q} className="mt-4 grid grid-cols-[3rem_1fr] gap-y-2">
            <dt className="font-bold text-sub">質問</dt>
            <dd>{pair.q}</dd>
            <dt className="font-bold text-brand">答え</dt>
            <dd>{pair.a}</dd>
          </div>
        ))}
      </dl>
      {question.others.length > 0 && (
        <p className="mt-4 text-sm text-sub">ほかの質問：{question.others.join("、")}</p>
      )}
    </article>
  );
}
