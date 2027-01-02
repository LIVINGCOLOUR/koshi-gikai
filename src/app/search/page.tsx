import type { Metadata } from "next";
import { SearchBox } from "@/components/search-box";
import { BILLS } from "@/lib/bills";
import { toListItem } from "@/lib/list-item";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  path: "/search/",
  title: "議案を探す",
  searchTitle: "合志市議会の議案を探す",
  description: "2023年5月からの合志市議会の議案を、言葉とテーマで探せます。",
});

export default function SearchPage() {
  return (
    <>
      <h1 className="text-2xl sm:text-3xl">議案を探す</h1>
      <p className="mt-2 text-sub">2023年5月からの{BILLS.length}件です。</p>
      <SearchBox items={BILLS.map(toListItem)} />
    </>
  );
}
