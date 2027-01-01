import Link from "next/link";
import { SITE } from "@/lib/site";
import { LogoMark } from "./logo";

export const NAV = [
  { href: "/", label: "決まったこと" },
  { href: "/search/", label: "探す" },
  { href: "/questions/", label: "質問" },
  { href: "/members/", label: "議員" },
  { href: "/council/", label: "市議会とは" },
] as const;

export function Header() {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-6 px-4 pt-3 sm:py-3">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <LogoMark />
          {SITE.name}
        </Link>
        <nav aria-label="メニュー" className="-mx-2 flex text-sm font-bold text-brand">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="px-2 py-3 hover:underline">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
