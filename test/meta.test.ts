import { expect, it } from "vitest";
import { billDescription, billSearchTitle } from "@/lib/bill-meta";
import { BILLS, findBill } from "@/lib/bills";

it("検索に出す題と説明は、議案ごとに違う", () => {
  for (const make of [billSearchTitle, billDescription])
    expect(new Set(BILLS.map(make)).size).toBe(BILLS.length);
});

it("ごみ袋の議案は、市の名前・どの議会か・番号が題に入る", () => {
  expect(billSearchTitle(findBill("r8-3-g66"))).toBe(
    "【合志市議会】ごみ袋の値段を、2027年10月から上げる議案（2026年9月・議案第66号）",
  );
});
