import Link from "next/link";
import type { ReactNode } from "react";

/** トップの一覧の1行。右の矢印で、押せると分かるようにする */
export function RowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link href={href} className="-mx-2 flex items-center gap-3 px-2 py-4 hover:bg-yes-wash">
        <div className="min-w-0 flex-1">{children}</div>
        <svg viewBox="0 0 8 12" className="w-2 shrink-0 text-brand" aria-hidden="true">
          <path d="M1 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </Link>
    </li>
  );
}
