import { useEffect, useState } from "react";
import { MEETINGS } from "@/data/calendar";
import { japanDate, talkingOn } from "@/lib/today";

/** いま話し合っている議会。見た日で決まるので、開いた人の側で計算する */
export function useTalking() {
  const [meeting, setMeeting] = useState<ReturnType<typeof talkingOn>>(null);
  useEffect(() => setMeeting(talkingOn(japanDate(new Date()), MEETINGS)), []);
  return meeting;
}
