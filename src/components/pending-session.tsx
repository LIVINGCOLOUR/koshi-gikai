import { Sources } from "@/components/sources";
import type { PendingSession as Pending } from "@/lib/results-only";
import { GROUPS } from "@/lib/types";

/** 結果だけが分かっている議会。議員ごとの賛否が出たら、ほかの議会と同じ画面に替わる */
export function PendingSession({ session }: { session: Pending }) {
  return (
    <>
      <h1 className="text-2xl sm:text-3xl">{session.plain}</h1>
      <p className="mt-2 text-sub">
        {session.name}（{session.period}）。{session.items.length}件を採決しました。
      </p>
      <p className="panel mt-4 p-4">
        議員ごとの賛否は、まだ公開されていません。市議会だよりに載ったら、くわしい説明と一緒に足します。
      </p>
      {GROUPS.map((group) => {
        const rows = session.items.filter((item) => item.group === group);
        return rows.length ? (
          <section key={group} className="mt-7">
            <h2 className="mb-2 text-sm text-sub">{group}</h2>
            <ul className="panel divide-y divide-line">
              {rows.map((item) => (
                <li key={item.key} className="px-4 py-3">
                  <b className="block leading-relaxed">{item.title}</b>
                  <span className="block text-sm text-sub">
                    {item.label}・{item.number}「{item.official}」
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ) : null;
      })}
      <Sources items={[session.source]} />
    </>
  );
}
