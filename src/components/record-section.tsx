import type { Member } from "@/data/members";
import { recordCells, rolesOf } from "@/lib/record";
import { MemberRecordGrid } from "./member-record";

/** 19人とも同じ形で出す。回数・順位・平均は出さない（回数は、働きの多い少ないを表さないため） */
export function RecordSection({ member }: { member: Member }) {
  const cells = recordCells(member.name);
  const roles = rolesOf(member.name);
  return (
    <section className="mt-8">
      <h2 className="text-xl">定例会ごとの記録</h2>
      <p className="mt-2">
        市の仕事について本会議で聞く「一般質問」と、議長・副議長・委員会の長などの役です。
        {cells.some((c) => c.question) && "「質問」を押すと、中身が読めます。"}
      </p>
      <p className="mt-2 text-sm text-sub">
        議員の活動の一部で、回数は働きの多い少ないを表しません。委員会での発言や、議案への質疑、市民からの相談などは入っていません。
      </p>
      <MemberRecordGrid cells={cells}>
        {roles.length > 0 && (
          <ul className="mt-3 space-y-1 text-sm text-sub">
            {roles.map((role) => (
              <li key={role.body + role.when}>
                {role.body ? `${role.body}の${role.post}` : role.post}（{role.when}）
              </li>
            ))}
          </ul>
        )}
        {cells.some((c) => c.state === "cancelled") && (
          <p className="mt-3 text-sm text-sub">
            中止：質問の予定を出していましたが、都合により中止になりました。
          </p>
        )}
        <p className="mt-3 text-sm text-sub">
          空いているところは、今の任期より前の議会か、議員ごとの資料がまだ出ていない議会です。
        </p>
      </MemberRecordGrid>
    </section>
  );
}
