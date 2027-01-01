import { expect, it } from "vitest";
import { HERO, LIFE } from "@/data/life";
import { MEMBERS } from "@/data/members";
import { findBill } from "@/lib/bills";

const ALL = [HERO, { ...HERO.row, slug: HERO.slug }, ...LIFE];
const numbers = (text: string) => text.match(/\d[\d,]*/g) ?? [];

it("トップの言葉の行き先は、可決した議案で、説明がある", () => {
  for (const { slug } of ALL) {
    const bill = findBill(slug);
    expect(bill.passed, slug).toBe(true);
    expect(bill.lead, slug).not.toMatch(/書かれていません|見つかりません|確かめてください/);
  }
});

it("トップの数字は、行き先の説明にもある", () => {
  for (const item of ALL) {
    const { title, lead, points } = findBill(item.slug);
    const said = numbers([title, lead, ...points].join(" "));
    for (const n of numbers(`${"title" in item ? item.title.join("") : ""} ${item.text}`)) {
      if (n === "1") continue;
      expect(said, `${item.slug} ${n}`).toContain(n);
    }
  }
});

it("トップの言葉に、議員の名前を出さない", () => {
  const words = JSON.stringify(ALL);
  for (const { name } of MEMBERS) expect(words).not.toContain(name.replace(" ", ""));
});
