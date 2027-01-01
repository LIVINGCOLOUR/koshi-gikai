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
  const { items, questions, phase, start, end } = meeting;
  const last = phase === "last";
  return (
    <section className="mt-10 rounded-2xl border-2 border-brand bg-white px-5 py-5">
      <p className="inline-block rounded-lg bg-yes-wash px-3 py-1 text-sm font-bold text-brand">
        {last ? "きょう、決まる予定です" : "まだ決まっていません"}
      </p>
      <h2 className="mt-2 text-xl">
        {phase === "soon" && `${monthDay(start)}から、市議会で話し合います`}
        {phase === "now" && "いま、市議会で話し合っています"}
        {last && "きょうが、この議会の最後の日です"}
      </h2>
      <p className="mt-1 text-sub">
        {last ? "結果は、市の発表が出てから載せます。" : `${monthDay(end)}に決まる予定です。`}
      </p>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        {items.map(({ text, source }) => (
          <li key={text} className="py-3">
            <b className="block leading-relaxed">{text}</b>
            <From source={source} />
          </li>
        ))}
        {questions && (
          <li className="py-3">
            <b className="block leading-relaxed">
              議員{questions.people}人が、市に質問します（{questions.days}）。
            </b>
            <From source={questions.source} />
          </li>
        )}
      </ul>
      <p className="mt-4">だれでも、話し合いを見られます。</p>
      <p className="mt-1 flex gap-6">
        <Out href={COUNCIL.video.url}>ネットで見る</Out>
        <Out href={COUNCIL.listen.url}>市役所で見る</Out>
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
