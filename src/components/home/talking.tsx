"use client";

import { useEffect, useState } from "react";
import { MEETINGS } from "@/data/calendar";
import { COUNCIL, type Source } from "@/data/sources";
import { japanDate, monthDay, talkingOn } from "@/lib/today";
import { Out } from "../out";

/** 議会が終わるまでだけ出す、決まる前の議案。見た日で決まるので、開いた人の側で計算する */
export function Talking() {
  const [meeting, setMeeting] = useState<ReturnType<typeof talkingOn>>(null);
  useEffect(() => setMeeting(talkingOn(japanDate(new Date()), MEETINGS)), []);
  if (!meeting) return null;
  const { questions, phase, start, end } = meeting;
  const [top, ...others] = meeting.items;
  if (!top) return null;
  return (
    <section className="mt-10 rounded-2xl border-2 border-brand bg-white px-5 py-5">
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
      <ul className="mt-4 divide-y divide-line border-t border-line">
        {others.map((item) => (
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
      <p className="border-t border-line pt-4">だれでも見られます。市役所では、当日の受付で入れます。</p>
      <p className="mt-1 flex flex-wrap gap-x-6">
        <Out href={COUNCIL.video.url}>ネット中継を見る</Out>
        <Out href={COUNCIL.listen.url}>市役所で見るには</Out>
      </p>
    </section>
  );
}

function From({ source }: { source: Source }) {
  return (
    <span className="block text-sm text-sub">
      もとの資料：
      <a href={source.url} target="_blank" rel="noreferrer" className="link">
        {source.label}
      </a>
    </span>
  );
}
