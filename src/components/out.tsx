import type { ReactNode } from "react";

/** 外のサイトへのリンク */
export function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="link font-bold">
      {children}
    </a>
  );
}
