"use client";

import Link from "next/link";
import { useState } from "react";
import type { Mark } from "@/lib/types";
import { MARK_LABEL } from "@/lib/votes";
import { FilterButton } from "./filter-button";

export interface MemberVote {
  slug: string;
  title: string;
  when: string;
  result: string;
  mark: Mark;
}

const TONE: Record<Mark, string> = {
  yes: "bg-yes text-white",
  no: "border-2 border-no text-no",
  absent: "bg-wash text-sub",
  left: "bg-wash text-sub",
  recused: "bg-wash text-sub",
};
const MARKS: Mark[] = ["yes", "no", "absent", "left", "recused"];

export function MemberVotes({ votes }: { votes: MemberVote[] }) {
  const [active, setActive] = useState<Mark | null>(null);
  const shown = active ? votes.filter((v) => v.mark === active) : votes;
  const count = (mark: Mark) => votes.filter((v) => v.mark === mark).length;
  return (
    <>
      <fieldset className="mt-4 mb-4 flex flex-wrap gap-2">
        <legend className="sr-only">賛否でしぼる</legend>
        <FilterButton pressed={active === null} onClick={() => setActive(null)}>
          すべて {votes.length}
        </FilterButton>
        {MARKS.filter((mark) => count(mark) > 0).map((mark) => (
          <FilterButton key={mark} pressed={active === mark} onClick={() => setActive(mark)}>
            {MARK_LABEL[mark]} {count(mark)}
          </FilterButton>
        ))}
      </fieldset>
      <ul className="panel divide-y divide-line overflow-hidden">
        {shown.map((v) => (
          <li key={v.slug}>
            <Link
              href={`/bills/${v.slug}/`}
              prefetch={false}
              className="flex items-center gap-3 px-4 py-3 hover:bg-wash"
            >
              <span className={`w-14 shrink-0 rounded py-0.5 text-center text-sm font-bold ${TONE[v.mark]}`}>
                {MARK_LABEL[v.mark]}
              </span>
              <span className="leading-relaxed">
                {v.title}
                <span className="block text-sm text-sub">
                  {v.result}・{v.when}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
