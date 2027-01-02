"use client";

import type { ReactNode } from "react";
import { leadWords } from "@/lib/today";
import { HeroFrame } from "../hero-frame";
import { From } from "./from";
import { useTalking } from "./use-talking";

/** 議会の期間中だけ、ふだんの大きな見出し（children）を、話し合っている議案に入れ替える */
export function TopHero({ children }: { children: ReactNode }) {
  const meeting = useTalking();
  const top = meeting?.items[0];
  if (!meeting?.lead || !top) return children;
  const { when, title } = leadWords(meeting);
  return (
    <HeroFrame when={when} title={title} mark>
      <p className="mt-3">
        {top.detail}
        {meeting.phase === "last"
          ? "結果は、市の発表が出てから載せます。"
          : "いま、市議会で話し合っています。まだ決まっていません。"}
      </p>
      <From source={top.source} />
      <a
        href="#talking"
        className="mt-5 flex min-h-13 items-center justify-center rounded-xl bg-brand px-5 font-bold text-white sm:inline-flex"
      >
        話し合いを見る方法
      </a>
    </HeroFrame>
  );
}

/** 大きな見出しを入れ替えている間だけ出す */
export function WhenLead({ children }: { children: ReactNode }) {
  return useTalking()?.lead ? children : null;
}
