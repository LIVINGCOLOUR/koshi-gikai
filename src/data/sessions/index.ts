// 今の任期（2023年5月〜）の議会。新しい順。中身は scripts/read-votes.py が書いた JSON で、手では直さない
import type { SessionVotes } from "@/lib/types";
import r52 from "./r5-2.json";
import r52Rinji from "./r5-2-rinji.json";
import r53 from "./r5-3.json";
import r53Rinji from "./r5-3-rinji.json";
import r54 from "./r5-4.json";
import r54Rinji from "./r5-4-rinji.json";
import r55Rinji from "./r5-5-rinji.json";
import r61 from "./r6-1.json";
import r61Rinji from "./r6-1-rinji.json";
import r62 from "./r6-2.json";
import r63 from "./r6-3.json";
import r64 from "./r6-4.json";
import r71 from "./r7-1.json";
import r71Rinji from "./r7-1-rinji.json";
import r72 from "./r7-2.json";
import r73 from "./r7-3.json";
import r74 from "./r7-4.json";
import r81 from "./r8-1.json";
import r81Rinji from "./r8-1-rinji.json";
import r82 from "./r8-2.json";
import r82Rinji from "./r8-2-rinji.json";
import r83 from "./r8-3.json";
import r83Rinji from "./r8-3-rinji.json";

export const SESSION_VOTES = [
  r83,
  r83Rinji,
  r82,
  r82Rinji,
  r81,
  r81Rinji,
  r74,
  r73,
  r72,
  r71Rinji,
  r71,
  r64,
  r63,
  r62,
  r61,
  r61Rinji,
  r54,
  r55Rinji,
  r53,
  r54Rinji,
  r52,
  r53Rinji,
  r52Rinji,
] as SessionVotes[];
