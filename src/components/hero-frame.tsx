import type { ReactNode } from "react";
import { LogoMark } from "./logo";

interface Props {
  when: string;
  title: string[];
  /** 写真がないときだけ、右下にマークを薄く敷く */
  mark?: boolean;
  children: ReactNode;
}

/** トップのいちばん上の大きな見出し。ふだんも、議会の期間中も、同じ形で出す */
export function HeroFrame({ when, title, mark, children }: Props) {
  return (
    <div className="relative -mx-4 -mt-7 bg-yes-wash px-4 pt-8 pb-8 sm:mx-0 sm:mt-0 sm:rounded-2xl sm:px-8">
      {mark && (
        <div
          className="pointer-events-none absolute inset-0 hidden overflow-hidden sm:block"
          aria-hidden="true"
        >
          <div className="absolute -right-10 -bottom-24 opacity-10">
            <LogoMark size={260} />
          </div>
        </div>
      )}
      <div className="relative">
        <p className="font-bold text-brand">{when}</p>
        <h1 className="mt-1 text-[2rem] leading-snug sm:text-5xl sm:leading-snug">
          {title.map((part) => (
            <span key={part} className="inline-block">
              {part}
            </span>
          ))}
        </h1>
        {children}
      </div>
    </div>
  );
}
