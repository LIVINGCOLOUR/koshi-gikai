import Link from "next/link";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-wash">
      <div className="mx-auto max-w-3xl px-4 py-8 text-sm text-sub">
        <nav aria-label="このサイトについて" className="-mx-2 flex flex-wrap font-bold text-brand">
          <Link href="/about/" className="px-2 py-2 hover:underline">
            このサイトについて
          </Link>
          <Link href="/contact/" className="px-2 py-2 hover:underline">
            お問い合わせ
          </Link>
        </nav>
        <p className="mt-3">運営：{SITE.operator}</p>
        <p>
          合志市や合志市議会の公式サイトではありません。政党チームみらいが運営しているものでもありません。
        </p>
        {SITE.sourceUrl && (
          <p>
            <a href={SITE.sourceUrl} className="link">
              ソースコード（AGPL-3.0）
            </a>
          </p>
        )}
      </div>
    </footer>
  );
}
