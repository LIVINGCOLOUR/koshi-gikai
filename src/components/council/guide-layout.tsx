import Link from "next/link";
import type { ReactNode } from "react";
import { Sources } from "@/components/sources";
import { GUIDE_PAGES, type GuideKey, neighborsOf } from "@/data/council-guide";
import type { Source } from "@/data/sources";

interface Props {
  page: GuideKey;
  lead: string;
  sources: Source[];
  children: ReactNode;
}

/** 5ページ共通の枠：目次、本文、もとの資料、前へ・次へ */
export function GuideLayout({ page, lead, sources, children }: Props) {
  const title = GUIDE_PAGES.find((p) => p.key === page)?.title;
  return (
    <>
      <Tabs current={page} />
      <h1 className="mt-7 text-2xl sm:text-3xl">{title}</h1>
      <p className="mt-2 text-sub">{lead}</p>
      {children}
      <Sources items={sources} />
      <PrevNext current={page} />
    </>
  );
}

function Tabs({ current }: { current: GuideKey }) {
  return (
    <nav aria-label="市議会のしくみ">
      <ol className="grid grid-cols-2 gap-2 text-sm font-bold sm:grid-cols-5">
        {GUIDE_PAGES.map((p, i) => (
          <li key={p.key} className="last:odd:col-span-2 sm:last:odd:col-span-1">
            <Link
              href={p.href}
              aria-current={p.key === current ? "page" : undefined}
              className={`flex min-h-12 items-center gap-2 rounded-lg border px-3 leading-snug ${
                p.key === current
                  ? "border-brand bg-brand text-white"
                  : "border-line bg-white text-brand hover:border-brand"
              }`}
            >
              <span>{i + 1}</span>
              {p.title}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function PrevNext({ current }: { current: GuideKey }) {
  const { prev, next } = neighborsOf(current);
  return (
    <nav aria-label="前と次のページ" className="mt-10 grid grid-cols-2 gap-3 font-bold">
      {prev ? <Step href={prev.href} label="前へ" title={prev.title} /> : <span />}
      {next && <Step href={next.href} label="次へ" title={next.title} right />}
    </nav>
  );
}

function Step({
  href,
  label,
  title,
  right,
}: {
  href: string;
  label: string;
  title: string;
  right?: boolean;
}) {
  return (
    <Link href={href} className={`panel px-4 py-3 hover:border-brand ${right ? "text-right" : ""}`}>
      <span className="block text-sm font-normal text-sub">{label}</span>
      {title}
    </Link>
  );
}

/** 見出しと本文のひとかたまり */
export function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10 space-y-4">
      <h2 className="text-xl">{title}</h2>
      {children}
    </section>
  );
}

/** 名前と説明を並べた表 */
export function Terms({ items }: { items: readonly { name: string; text: ReactNode }[] }) {
  return (
    <dl className="panel divide-y divide-line px-5">
      {items.map((item) => (
        <div key={item.name} className="py-3">
          <dt className="font-bold text-brand">{item.name}</dt>
          <dd>{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
