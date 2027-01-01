"use client";

import { COUNCIL } from "@/data/sources";
import { monthDay, type talkingOn } from "@/lib/today";
import { Out } from "../out";
import { From } from "./from";
import { useTalking } from "./use-talking";

type Meeting = NonNullable<ReturnType<typeof talkingOn>>;

/** 議会が終わるまでだけ出す、決まる前の議案。先頭の議案が大きな見出しに出ている間は、残りだけを出す */
export function Talking() {
  const meeting = useTalking();
  if (!meeting) return null;
  const { lead, questions } = meeting;
  const rest = meeting.items.slice(1);
  const more = rest.length > 0 || questions;
  return (
    <section id="talking" className="mt-10 scroll-mt-4 rounded-2xl border-2 border-brand bg-white px-5 py-5">
      {lead ? (
        <h2 className="text-xl">{more ? "ほかに話し合っていること" : "話し合いを見るには"}</h2>
      ) : (
        <First meeting={meeting} />
      )}
      {more && (
        <ul className="mt-4 divide-y divide-line border-t border-line">
          {rest.map((item) => (
            <li key={item.text} className="py-3">
              <b className="block leading-relaxed">{item.text}</b>
              {item.detail && <span className="block text-sm">{item.detail}</span>}
              <From source={item.source} />
            </li>
          ))}
          {questions && (
            <li className="py-3">
              <b className="block leading-relaxed">{questions.about}</b>
              <span className="block text-sm">
                議員{questions.people}人が、市に質問します（{questions.days}）。
              </span>
              <From source={questions.source} />
            </li>
          )}
        </ul>
      )}
      <p className={more ? "border-t border-line pt-4" : "mt-3"}>
        だれでも見られます。市役所では、当日の受付で入れます。
      </p>
      <p className="mt-1 flex flex-wrap gap-x-6">
        <Out href={COUNCIL.video.url}>ネット中継を見る</Out>
        <Out href={COUNCIL.listen.url}>市役所で見るには</Out>
      </p>
    </section>
  );
}

/** 大きな見出しを入れ替えないときの、先頭の議案 */
function First({ meeting: { items, phase, start, end } }: { meeting: Meeting }) {
  const top = items[0];
  if (!top) return null;
  return (
    <>
      <p className="inline-block rounded-lg bg-yes-wash px-3 py-1 text-sm font-bold text-brand">
        {phase === "last" ? "きょう、決まる予定です" : "まだ決まっていません"}
      </p>
      <h2 className="mt-2 text-2xl">{top.text}</h2>
      {top.detail && <p className="mt-1">{top.detail}</p>}
      <p className="mt-1">
        {phase === "soon" && `${monthDay(start)}から市議会で話し合い、${monthDay(end)}に決まる予定です。`}
        {phase === "now" && `いま、市議会で話し合っています。${monthDay(end)}に決まる予定です。`}
        {phase === "last" && "結果は、市の発表が出てから載せます。"}
      </p>
      <From source={top.source} />
    </>
  );
}
