// 一般質問の中身。会期 → 質問した人。議会だよりの「一般質問」の面を、短くまとめたもの（1人に1つ。ほかは others）
import type { Question } from "@/lib/types";
import r52 from "./r5-2.json";
import r53 from "./r5-3.json";
import r54 from "./r5-4.json";
import r61 from "./r6-1.json";
import r62 from "./r6-2.json";
import r63 from "./r6-3.json";
import r64 from "./r6-4.json";
import r71 from "./r7-1.json";
import r72 from "./r7-2.json";
import r73 from "./r7-3.json";
import r74 from "./r7-4.json";
import r81 from "./r8-1.json";
import r82 from "./r8-2.json";
import { QUESTIONS } from "./r8-3";

/** ここにない定例会は、議員のページで止まって教える（「質問なし」と誤って出さないため） */
export const ASKED: Record<string, Question[]> = {
  "r5-2": r52,
  "r5-3": r53,
  "r5-4": r54,
  "r6-1": r61,
  "r6-2": r62,
  "r6-3": r63,
  "r6-4": r64,
  "r7-1": r71,
  "r7-2": r72,
  "r7-3": r73,
  "r7-4": r74,
  "r8-1": r81,
  "r8-2": r82,
  "r8-3": QUESTIONS,
};

/** 通告をしたあと、都合により中止になった質問（市の「一般質問について」のページ） */
export const CANCELLED: Record<string, string[]> = {
  "r7-4": ["中元 緑", "上田 欣也"],
};
