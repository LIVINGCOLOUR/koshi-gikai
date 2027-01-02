import Link from "next/link";
import { SITE } from "@/lib/site";
import { LogoMark } from "./logo";
import { Nav } from "./nav";

export function Header() {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-6 px-4 pt-3 sm:py-3">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <LogoMark />
          {SITE.name}
        </Link>
        <Nav />
      </div>
    </header>
  );
}
