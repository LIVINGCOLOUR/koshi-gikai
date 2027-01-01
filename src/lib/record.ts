import { plainName } from "@/data/members";
import { ASKED, CANCELLED } from "@/data/questions";
import { ROLES, type Role } from "@/data/roles";
import { dayori, type Source } from "@/data/sources";
import { SESSIONS } from "./bills";
import type { Question, Session } from "./types";

export type CellState = "asked" | "cancelled" | "chair" | "none";

export interface RecordCell {
  id: string;
  /** 2024年12月の議会 */
  plain: string;
  year: number;
  month: number;
  state: CellState;
  question?: Question;
  source?: Source;
  posts: Role["post"][];
}

/** 今の任期の定例会。古い順 */
export const REGULARS: Session[] = SESSIONS.map((s) => s.session)
  .filter((s) => s.name.endsWith("定例会"))
  .reverse();

const orderOf = (id: string): number => {
  const at = REGULARS.findIndex((s) => s.id === id);
  if (at < 0) throw new Error(`定例会がありません: ${id}`);
  return at;
};

/** 定例会は年に4回。第1回が3月、第4回が12月 */
function monthOf(name: string): number {
  const nth = Number(/第(\d)回定例会$/.exec(name)?.[1]);
  if (!nth) throw new Error(`定例会の回が読めません: ${name}`);
  return nth * 3;
}

export const rolesOf = (name: string): Role[] => ROLES.filter((r) => r.name === name);

const POSTS: Role["post"][] = ["副議長", "委員長", "副委員長"];

/** 同じ役を2つ持つときも、マスには1つだけ出す（どの委員会かは、図の下に書く） */
function postsAt(name: string, id: string): Role["post"][] {
  const at = orderOf(id);
  const held = rolesOf(name).filter((r) => orderOf(r.from) <= at && at <= orderOf(r.to));
  return POSTS.filter((post) => held.some((r) => r.post === post));
}

function stateOf(name: string, session: Session, question?: Question): CellState {
  const isChair = session.chair === plainName({ name });
  if (isChair && question) throw new Error(`議長の議会に質問があります: ${session.id} ${name}`);
  if (question) return "asked";
  if (isChair) return "chair";
  return CANCELLED[session.id]?.includes(name) ? "cancelled" : "none";
}

/** 今の任期の定例会を、1つずつのマスにする */
export function recordCells(name: string): RecordCell[] {
  return REGULARS.map((session) => {
    const { id, plain, year, issue } = session;
    const asked = ASKED[id];
    if (!asked) throw new Error(`一般質問の中身がありません: ${id}`);
    const question = asked.find((q) => q.name === name);
    return {
      id,
      plain,
      year,
      month: monthOf(session.name),
      state: stateOf(name, session, question),
      question,
      source: question && dayori(issue),
      posts: postsAt(name, id),
    };
  });
}
