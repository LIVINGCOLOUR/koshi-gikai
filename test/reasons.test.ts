import { expect, it } from "vitest";
import { MEMBERS, plainName } from "@/data/members";
import { REASONS } from "@/data/reasons";
import { findBill, SPLIT_BILLS } from "@/lib/bills";
import { markOf } from "@/lib/votes";

// 会議録がまだ公開されていない議会（2027年1月1日に確かめた）。公開されて理由を足したら、ここから外す
const NO_MINUTES = ["r8-2-rinji", "r8-2", "r8-3-rinji", "r8-3"];
const entries = Object.entries(REASONS).map(([slug, reasons]) => ({ slug, reasons: reasons ?? [] }));

it("会議録のある議会で割れた議案には、全部に理由がある", () => {
  const want = SPLIT_BILLS.filter((b) => !NO_MINUTES.includes(b.session.id)).map((b) => b.slug);
  expect(entries.map((e) => e.slug).sort()).toEqual(want.sort());
  expect(want).toHaveLength(59);
});

it.each(entries)("$slug：賛成と反対の両方があり、どちらも採決に加わった議員の発言", ({ slug, reasons }) => {
  const { votes, session } = findBill(slug);
  const marks = reasons.map((r) => markOf(votes, session, r.name));
  expect(new Set(marks)).toEqual(new Set(["yes", "no"]));
  for (const r of reasons) expect(MEMBERS.map(plainName)).toContain(r.name);
  expect(new Set(reasons.map((r) => r.name)).size).toBe(reasons.length);
});

it("理由は、その人が述べたこととして書き、長さをそろえる", () => {
  for (const { text } of entries.flatMap((e) => e.reasons)) {
    expect(text).toMatch(/述べました。$/);
    expect(text.length).toBeGreaterThanOrEqual(45);
    expect(text.length).toBeLessThanOrEqual(140);
  }
});
