"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, navOf } from "@/lib/nav";

/** ヘッダーの項目。いま見ているところに下線を付ける */
export function Nav() {
  const here = navOf(usePathname());
  return (
    <nav
      aria-label="メニュー"
      className="-mx-1.5 flex flex-wrap whitespace-nowrap text-sm font-bold text-brand sm:-mx-2"
    >
      {NAV.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={href === here ? "true" : undefined}
          className={`px-1.5 py-3 sm:px-2 ${href === here ? "underline decoration-2 underline-offset-8" : "hover:underline"}`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
