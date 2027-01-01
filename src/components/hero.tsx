import Link from "next/link";
import { HERO } from "@/data/life";
import { findBill } from "@/lib/bills";
import { HeroFrame } from "./hero-frame";

/** ふだんのトップのいちばん上。くらしが変わる議案を1つだけ、大きく見せる */
export function Hero() {
  const bill = findBill(HERO.slug);
  const price = bill.prices?.[0];
  return (
    <HeroFrame when={HERO.when} title={HERO.title}>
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
    </HeroFrame>
  );
}
