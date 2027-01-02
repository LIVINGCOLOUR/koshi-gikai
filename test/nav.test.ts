import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import { NAV, navOf } from "@/lib/nav";

it("議案のページも「決まったこと」の中と示す。トップやお問い合わせでは、どれも示さない", () => {
  expect(navOf("/bills/r8-3-g66/")).toBe("/sessions/");
  expect(navOf("/sessions/r8-4/")).toBe("/sessions/");
  expect(navOf("/members/5/")).toBe("/members/");
  expect(navOf("/council/powers/")).toBe("/council/");
  expect(["/", "/about/", "/contact/"].map(navOf)).toEqual([undefined, undefined, undefined]);
});

it("項目の行き先は、どれもあるページで、トップではない", () => {
  for (const { href } of NAV) {
    expect(href).not.toBe("/");
    expect(existsSync(`src/app${href}page.tsx`), href).toBe(true);
  }
});
