"use client";

import { useEffect, useMemo, useState } from "react";
import { type ListItem, type Query, search } from "@/lib/list-item";
import { THEMES } from "@/lib/types";
import { BillRows } from "./bill-rows";
import { FilterButton } from "./filter-button";

const PAGE = 30;
const EMPTY: Query = { words: "", theme: "", splitOnly: false };

const fromUrl = (): Query => {
  const params = new URLSearchParams(window.location.search);
  return {
    words: params.get("q") ?? "",
    theme: params.get("theme") ?? "",
    splitOnly: params.get("split") === "1",
  };
};

/** しぼった結果を人に送れるように、条件をアドレスに残す */
const toUrl = ({ words, theme, splitOnly }: Query) => {
  const params = new URLSearchParams();
  if (words) params.set("q", words);
  if (theme) params.set("theme", theme);
  if (splitOnly) params.set("split", "1");
  const text = params.toString();
  window.history.replaceState(null, "", text ? `?${text}` : window.location.pathname);
};

export function SearchBox({ items }: { items: ListItem[] }) {
  const [query, setQuery] = useState<Query>(EMPTY);
  const [limit, setLimit] = useState(PAGE);
  useEffect(() => setQuery(fromUrl()), []);
  const change = (part: Partial<Query>) => {
    const next = { ...query, ...part };
    setQuery(next);
    setLimit(PAGE);
    toUrl(next);
  };
  const hits = useMemo(() => search(items, query), [items, query]);
  return (
    <>
      <search>
        <form className="mt-5" onSubmit={(event) => event.preventDefault()}>
          <label className="block font-bold">
            言葉で探す
            <input
              type="search"
              value={query.words}
              onChange={(event) => change({ words: event.target.value })}
              placeholder="例：給食、ごみ、医療費"
              className="mt-1 block w-full rounded-lg border border-sub bg-white px-4 py-3 font-normal"
            />
          </label>
        </form>
      </search>
      <fieldset className="mt-5 flex flex-wrap gap-2">
        <legend className="mb-2 font-bold">テーマで探す</legend>
        {THEMES.map((theme) => (
          <FilterButton
            key={theme}
            pressed={query.theme === theme}
            onClick={() => change({ theme: query.theme === theme ? "" : theme })}
          >
            {theme}
          </FilterButton>
        ))}
      </fieldset>
      <label className="mt-4 flex min-h-11 items-center gap-3 font-bold">
        <input
          type="checkbox"
          checked={query.splitOnly}
          onChange={(event) => change({ splitOnly: event.target.checked })}
          className="size-6 accent-brand"
        />
        賛否が割れた議案だけにする
      </label>
      <p role="status" className="mt-5 mb-2 text-sm text-sub">
        {hits.length
          ? `${hits.length}件あります。新しい順です。`
          : "見つかりません。短い言葉に変えるか、テーマを外してください。"}
      </p>
      {hits.length > 0 && <BillRows items={hits.slice(0, limit)} showWhen />}
      {hits.length > limit && (
        <button
          type="button"
          onClick={() => setLimit(limit + PAGE)}
          className="mt-4 min-h-12 w-full rounded-lg border border-brand bg-white font-bold text-brand"
        >
          もっと見る（あと{hits.length - limit}件）
        </button>
      )}
    </>
  );
}
