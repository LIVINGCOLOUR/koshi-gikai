import type { BillText } from "@/lib/types";
import past from "./past.json";
import { R8_3_TEXTS } from "./r8-3";

/** 議会の id → 説明。ここにない議案は、lib/classify.ts が正式な名前から見出しを作る */
export const TEXTS: Record<string, BillText[]> = {
  ...(past as unknown as Record<string, BillText[]>),
  "r8-3": R8_3_TEXTS,
};
