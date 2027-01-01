import Link from "next/link";
import { GUIDE_PAGES } from "@/data/council-guide";

const MENUS = [
  { label: "市議会のしくみ", items: GUIDE_PAGES },
  {
    label: "くわしく調べる",
    items: [
      { href: "/search/", title: "議案を探す" },
      { href: "/sessions/", title: "議会ごとの結果" },
      { href: "/questions/", title: "議員が市に聞いたこと" },
      { href: "/members/", title: "議員の一覧" },
    ],
  },
];

/** 押すと開く、2つの入り口 */
export function Menus() {
  return (
    <nav aria-label="主なページ" className="grid grid-cols-2 gap-3 sm:max-w-md">
      {MENUS.map((menu, i) => (
        <details key={menu.label} name="home-menu" className="group relative">
          <summary className="panel flex min-h-12 cursor-pointer list-none items-center justify-between px-4 font-bold text-brand hover:border-brand [&::-webkit-details-marker]:hidden">
            {menu.label}
            <svg viewBox="0 0 12 8" className="w-3 shrink-0 group-open:rotate-180" aria-hidden="true">
              <path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </summary>
          <ul
            className={`panel absolute z-10 mt-1 w-60 overflow-hidden shadow-lg ${i ? "right-0" : "left-0"}`}
          >
            {menu.items.map((item) => (
              <li key={item.href} className="border-b border-line last:border-0">
                <Link href={item.href} className="block px-4 py-3 font-bold text-brand hover:bg-yes-wash">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </nav>
  );
}
