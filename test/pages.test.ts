import { globSync } from "node:fs";
import { expect, it } from "vitest";
import { MEMBERS } from "@/data/members";
import { BILLS, SESSIONS } from "@/lib/bills";
import { PAGES } from "@/lib/pages";
import { PENDING } from "@/lib/results-only";

it("検索サイトに渡す一覧に、全部のページが1回ずつ入っている", () => {
  const single = globSync("src/app/**/page.tsx")
    .filter((file) => !file.includes("["))
    .map((file) => file.replace("src/app", "").replace("page.tsx", ""));
  const many = [
    ...[...PENDING, ...SESSIONS.map((s) => s.session)].map((s) => `/sessions/${s.id}/`),
    ...MEMBERS.map((m) => `/members/${m.id}/`),
    ...BILLS.map((b) => `/bills/${b.slug}/`),
  ];
  expect([...PAGES].sort()).toEqual([...single, ...many].sort());
});
