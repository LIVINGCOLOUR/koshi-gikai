import { expect, it } from "vitest";
import { GUIDE_PAGES, MEETING_FLOW, neighborsOf, RESULT_WORDS, SEAT_HISTORY } from "@/data/council-guide";
import { MEMBERS } from "@/data/members";
import { BILLS } from "@/lib/bills";
import { resultOf } from "@/lib/votes";

it("前へ・次へは並びのとおりで、端にはない", () => {
  expect(neighborsOf("overview")).toEqual({ prev: null, next: GUIDE_PAGES[1] });
  expect(neighborsOf("powers").next?.key).toBe("petitions");
  expect(neighborsOf("petitions").next).toBeNull();
});

it("いまの議員の人数が、定数と同じ", () => {
  expect(SEAT_HISTORY.at(-1)?.seats).toBe(MEMBERS.length);
});

it("賛否の画面に出る結果の言葉を、全部説明している", () => {
  const explained = RESULT_WORDS.flatMap((w) => w.name.split("・"));
  for (const bill of BILLS) expect(explained).toContain(resultOf(bill.votes).label);
});

it("会議の流れは、提案で始まり採決で終わる", () => {
  expect(MEETING_FLOW.at(0)?.items[0]).toContain("議案を出して");
  expect(MEETING_FLOW.at(-1)?.items.at(-1)).toContain("採決");
});
