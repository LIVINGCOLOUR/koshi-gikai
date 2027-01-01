"use client";

import { useEffect, useState } from "react";
import { CHECKED_UNTIL, MEETINGS } from "@/data/calendar";
import { japanDate, monthDay, type Status, statusOn } from "@/lib/today";

const LABEL = { open: "議会の期間中", closed: "議会はお休み中（閉会中）" } as const;

/** きょう議会が開かれているかと、直近の議会。見た日で決まるので、開いた人の側で計算する */
export function Today() {
  const [status, setStatus] = useState<Status>("unknown");
  useEffect(() => setStatus(statusOn(japanDate(new Date()), MEETINGS, CHECKED_UNTIL)), []);
  const last = MEETINGS[0];
  if (!last) return null;
  return (
    <div className="mt-4 rounded-2xl bg-wash px-5 py-4">
      {status !== "unknown" && (
        <h3 className="text-base">
          きょうは
          <span
            className={`ml-3 rounded-lg px-4 py-1.5 ${status === "open" ? "bg-brand text-white" : "bg-white"}`}
          >
            {LABEL[status]}
          </span>
        </h3>
      )}
      <p className={status === "unknown" ? "" : "mt-3"}>
        <span className="text-sm text-sub">直近の議会　</span>
        {last.plain}（{monthDay(last.start)}〜{monthDay(last.end)}）
      </p>
      {last.resultUrl && (
        <p className="text-sm text-sub">
          <a href={last.resultUrl} target="_blank" rel="noreferrer" className="link">
            結果は市議会のページ
          </a>
          にあります。議員ごとの賛否は、市議会だよりに載ってから足します。
        </p>
      )}
    </div>
  );
}
