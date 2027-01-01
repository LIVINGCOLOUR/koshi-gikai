import Link from "next/link";
import { HERO } from "@/data/life";
import { findBill } from "@/lib/bills";
import { LogoMark } from "./logo";

/** トップのいちばん上。くらしが変わる議案を1つだけ、大きく見せる */
export function Hero() {
  const bill = findBill(HERO.slug);
  const price = bill.prices?.[0];
  return (
    <div className="relative -mx-4 -mt-7 bg-yes-wash px-4 pt-8 pb-8 sm:mx-0 sm:mt-0 sm:rounded-2xl sm:px-8">
      <div
        className="pointer-events-none absolute inset-0 hidden overflow-hidden sm:block"
        aria-hidden="true"
      >
        <div className="absolute -right-10 -bottom-24 opacity-10">
          <LogoMark size={260} />
        </div>
      </div>
      <div className="relative">
        <p className="font-bold text-brand">{HERO.when}</p>
        <h1 className="mt-1 text-[2rem] leading-snug sm:text-5xl sm:leading-snug">
          {HERO.title.map((part) => (
            <span key={part} className="inline-block">
              {part}
            </span>
          ))}
        </h1>
        <p className="mt-3">
          {HERO.text}
          {price &&
            `月に${HERO.bagsPerMonth}枚使う家なら、月${(price.after - price.before) * HERO.bagsPerMonth}円ふえます。`}
          {`${bill.session.plain}で決まりました（賛成${bill.votes.yes}人・反対${bill.votes.no}人）。`}
        </p>
        <Link
          href={`/bills/${bill.slug}/`}
          className="mt-5 flex min-h-13 items-center justify-center rounded-xl bg-brand px-5 font-bold text-white sm:inline-flex"
        >
          {HERO.link}
        </Link>
      </div>
    </div>
  );
}
