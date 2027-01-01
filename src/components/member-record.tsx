"use client";

import { type ReactNode, useState } from "react";
import type { CellState, RecordCell } from "@/lib/record";
import { QuestionCard } from "./question";

const MONTHS = [3, 6, 9, 12];

export function MemberRecordGrid({ cells, children }: { cells: RecordCell[]; children: ReactNode }) {
  const [openId, setOpenId] = useState(cells.findLast((c) => c.question)?.id);
  const open = cells.find((c) => c.id === openId);
  const years = [...new Set(cells.map((c) => c.year))];
  return (
    <>
      <div className="panel mt-4 px-3 py-4 sm:px-5">
        <table className="w-full table-fixed border-separate border-spacing-x-1.5 border-spacing-y-2">
          <caption className="sr-only">定例会ごとの、一般質問と役</caption>
          <thead>
            <tr className="text-sm text-sub">
              <td className="w-10" />
              {MONTHS.map((month) => (
                <th key={month} scope="col" className="font-normal">
                  {month}月
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {years.map((year) => (
              <tr key={year}>
                <th scope="row" className="text-left align-top text-sm leading-12 font-normal text-sub">
                  {year}
                </th>
                {MONTHS.map((month) => (
                  <td key={month} className="p-0 align-top">
                    <Cell
                      cell={cells.find((c) => c.year === year && c.month === month)}
                      openId={openId}
                      onOpen={setOpenId}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {children}
      </div>
      <div aria-live="polite">{open && <Opened cell={open} />}</div>
    </>
  );
}

function Opened({ cell: { plain, question, source } }: { cell: RecordCell }) {
  if (!question || !source) return null;
  return (
    <div className="mt-6">
      <p className="text-sm font-bold text-sub">{plain}で市に聞いたこと</p>
      <QuestionCard question={question} showName={false} />
      <p className="mt-2 text-sm text-sub">
        もとの資料：
        <a href={source.url} target="_blank" rel="noreferrer" className="link">
          {source.label}
        </a>
      </p>
    </div>
  );
}

interface CellProps {
  cell?: RecordCell;
  openId?: string;
  onOpen: (id: string) => void;
}

const BOX = "flex h-12 w-full items-center justify-center rounded-lg leading-tight";
const STILL: Record<Exclude<CellState, "asked">, { label: string; tone: string }> = {
  chair: { label: "議長", tone: "bg-yes-wash text-sm font-bold" },
  cancelled: { label: "中止", tone: "bg-wash text-xs text-sub" },
  none: { label: "質問なし", tone: "text-xs text-sub" },
};

function Cell({ cell, openId, onOpen }: CellProps) {
  if (!cell) return null;
  return (
    <>
      {cell.state === "asked" ? (
        <button
          type="button"
          aria-pressed={cell.id === openId}
          aria-label={`${cell.plain}の質問を読む`}
          onClick={() => onOpen(cell.id)}
          className={`${BOX} border-2 border-brand bg-white text-sm font-bold text-brand underline underline-offset-3 aria-pressed:bg-brand aria-pressed:text-white`}
        >
          質問
        </button>
      ) : (
        <span className={`${BOX} ${STILL[cell.state].tone}`}>{STILL[cell.state].label}</span>
      )}
      {cell.posts.map((post) => (
        <span
          key={post}
          className="mt-1 block border-t-4 border-brand text-center text-xs font-bold text-brand"
        >
          {post}
        </span>
      ))}
    </>
  );
}
