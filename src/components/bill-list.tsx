"use client";

import { useState } from "react";
import type { ListItem } from "@/lib/list-item";
import { GROUPS } from "@/lib/types";
import { BillRows } from "./bill-rows";
import { FilterButton } from "./filter-button";

const FILTERS = [
  { id: "all", label: "すべて", test: () => true },
  { id: "split", label: "割れた", test: (b: ListItem) => b.split },
  { id: "same", label: "割れなかった", test: (b: ListItem) => !b.split },
] as const;

/** 1つの議会の議案を、種類ごとに並べる */
export function BillList({ items }: { items: ListItem[] }) {
  const [active, setActive] = useState<(typeof FILTERS)[number]["id"]>("all");
  const filter = FILTERS.find((f) => f.id === active) ?? FILTERS[0];
  const shown = items.filter(filter.test);
  return (
    <>
      <fieldset className="mt-4 flex flex-wrap gap-2">
        <legend className="sr-only">賛否でしぼる</legend>
        {FILTERS.map((f) => (
          <FilterButton key={f.id} pressed={active === f.id} onClick={() => setActive(f.id)}>
            {f.label} {items.filter(f.test).length}
          </FilterButton>
        ))}
      </fieldset>
      {GROUPS.map((group) => {
        const rows = shown.filter((b) => b.group === group);
        return rows.length ? (
          <section key={group} className="mt-7">
            <h3 className="mb-2 text-sm text-sub">{group}</h3>
            <BillRows items={rows} />
          </section>
        ) : null;
      })}
    </>
  );
}
