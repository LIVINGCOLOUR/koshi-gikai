import Image from "next/image";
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
      <div className="mt-3 flex items-center gap-4 sm:gap-8">
        <p className="min-w-0 flex-1">
          {HERO.text}
          {price &&
            `月に${HERO.bagsPerMonth}枚使う家なら、月${(price.after - price.before) * HERO.bagsPerMonth}円ふえます。`}
          {`${bill.session.plain}で決まりました（賛成${bill.votes.yes}人・反対${bill.votes.no}人）。`}
        </p>
        <Image {...HERO.photo} alt={HERO.photo.alt} priority className="w-28 shrink-0 sm:w-44" />
      </div>
      <Link
        href={`/bills/${bill.slug}/`}
        className="mt-5 flex min-h-13 items-center justify-center rounded-xl bg-brand px-5 font-bold text-white sm:inline-flex"
      >
        {HERO.link}
      </Link>
    </HeroFrame>
  );
}
