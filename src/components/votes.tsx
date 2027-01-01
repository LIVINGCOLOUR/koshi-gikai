import Link from "next/link";
import { REASONS } from "@/data/reasons";
import { memberByPlainName } from "@/lib/bills";
import type { Bill, Mark, VoteRow } from "@/lib/types";
import { isSplit, MARK_LABEL, markOf, resultOf, voteLabel } from "@/lib/votes";

const SEAT_STYLE: Record<Mark, string> = {
  yes: "bg-yes",
  no: "border-[3px] border-no bg-white",
  absent: "bg-line",
  left: "bg-line",
  recused: "bg-line",
};

/** 1人を1つの丸で見せる。賛成は塗り、反対は輪（色だけに頼らない） */
export function SeatDots({ row }: { row: VoteRow }) {
  const marks: Mark[] = [
    ...Array<Mark>(row.yes).fill("yes"),
    ...Array<Mark>(row.no).fill("no"),
    ...row.marks.filter((m) => m !== "yes" && m !== "no"),
  ];
  return (
    <span className="flex flex-wrap gap-[3px]" aria-hidden="true">
      {marks.map((mark, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: 並びの決まった飾り
        <span key={i} className={`size-3 rounded-full ${SEAT_STYLE[mark]}`} />
      ))}
    </span>
  );
}

export function ResultBadge({ bill }: { bill: Bill }) {
  const style = bill.passed ? "bg-brand text-white" : "border-2 border-no text-no bg-white";
  return (
    <span className={`inline-block rounded px-2 py-0.5 text-sm font-bold leading-normal ${style}`}>
      {resultOf(bill.votes).label}
    </span>
  );
}

export function VoteSummary({ bill }: { bill: Bill }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <ResultBadge bill={bill} />
      <span className="text-sm font-bold">{voteLabel(bill.votes)}</span>
      <SeatDots row={bill.votes} />
    </div>
  );
}

const TONE: Record<Mark, string> = {
  yes: "bg-yes-wash text-yes",
  no: "bg-no-wash text-no",
  absent: "bg-wash text-sub",
  left: "bg-wash text-sub",
  recused: "bg-wash text-sub",
};

function NameList({ bill, mark }: { bill: Bill; mark: Mark }) {
  const names = bill.session.voters.filter((name) => markOf(bill.votes, bill.session, name) === mark);
  if (!names.length) return null;
  return (
    <div className="mt-5">
      <h3 className={mark === "no" ? "text-no" : ""}>
        {MARK_LABEL[mark]} {names.length}人
      </h3>
      <ul className="mt-2 flex flex-wrap gap-2">
        {names.map((name) => (
          <li key={name}>
            <MemberChip name={name} tone={TONE[mark]} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function MemberChip({ name, tone }: { name: string; tone: string }) {
  const member = memberByPlainName(name);
  const style = `block rounded px-3 py-2 text-sm font-bold ${tone}`;
  if (!member) return <span className={style}>{name}</span>;
  return (
    <Link href={`/members/${member.id}/`} className={`${style} hover:underline`}>
      {member.name}
    </Link>
  );
}

export function VoteDetail({ bill }: { bill: Bill }) {
  // 少ないほうを先に出す。多いほうを先にすると、スマホでは少ないほうの人が画面の外に出るため
  const order: Mark[] = bill.votes.no <= bill.votes.yes ? ["no", "yes"] : ["yes", "no"];
  return (
    <section className="panel mt-6 p-5">
      <h2 className="text-xl">だれが賛成・反対した？</h2>
      {[...order, "absent" as const, "left" as const, "recused" as const].map((mark) => (
        <NameList key={mark} bill={bill} mark={mark} />
      ))}
      <p className="mt-4 text-sm text-sub">
        議長の{memberByPlainName(bill.session.chair)?.name ?? bill.session.chair}さんは、採決に加わりません。
      </p>
    </section>
  );
}

/** 会議録にある、採決の前の意見（討論）。賛成も反対も同じ形で見せる */
export function Reasons({ bill }: { bill: Bill }) {
  if (!isSplit(bill.votes)) return null;
  const reasons = REASONS[bill.slug] ?? [];
  return (
    <section className="panel mt-6 p-5">
      <h2 className="text-xl">なぜ賛成・反対した？</h2>
      {reasons.length === 0 ? (
        <p className="mt-2">
          この議会の会議録は、まだ公開されていません。公開されたら、議員が述べた理由を足します。
        </p>
      ) : (
        <>
          <ul className="mt-4 space-y-3">
            {reasons.map((reason) => (
              <Reason key={reason.name} {...reason} mark={markOf(bill.votes, bill.session, reason.name)} />
            ))}
          </ul>
          <p className="mt-4 text-sm text-sub">
            採決の前に議員が述べた意見（討論）を、会議録から短くまとめました。ほかの議員の理由は、会議録にはありません。
          </p>
        </>
      )}
    </section>
  );
}

function Reason({ name, text, mark }: { name: string; text: string; mark: Mark | null }) {
  if (!mark) throw new Error(`採決に加わっていない人の理由があります: ${name}`);
  return (
    <li className={`rounded-lg p-4 ${TONE[mark].split(" ")[0]}`}>
      <p className={`font-bold ${TONE[mark].split(" ")[1]}`}>
        {MARK_LABEL[mark]}：{memberByPlainName(name)?.name ?? name}
      </p>
      <p className="mt-1">{text}</p>
    </li>
  );
}
