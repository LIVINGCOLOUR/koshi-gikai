import type { Source } from "@/data/sources";

/** もとの資料へのリンク */
export function From({ source }: { source: Source }) {
  return (
    <span className="block text-sm text-sub">
      もとの資料：
      <a href={source.url} target="_blank" rel="noreferrer" className="link">
        {source.label}
      </a>
    </span>
  );
}
