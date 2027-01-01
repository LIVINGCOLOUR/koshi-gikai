import { COMMITTEES, FACTIONS, NO_FACTION, SPEAKER, VICE_SPEAKER } from "@/data/council-seats";

/** 会派。議長は、中立のため会派を離れている */
export function factionOf(name: string): string {
  if (name === SPEAKER) return "なし（議長のため、会派を離れています）";
  if (NO_FACTION.includes(name)) return "なし（無会派）";
  const hit = FACTIONS.find((f) => name in f.members);
  if (!hit) throw new Error(`会派が分かりません: ${name}`);
  const role = hit.members[name];
  return role ? `${hit.name}（${role}）` : hit.name;
}

/** 一覧に出す短い名前 */
export const factionNameOf = (name: string): string =>
  FACTIONS.find((f) => name in f.members)?.name ?? (name === SPEAKER ? "なし" : "無会派");

export function councilRoleOf(name: string): string | null {
  if (name === SPEAKER) return "議長";
  return name === VICE_SPEAKER ? "副議長" : null;
}

/** 「総務常任委員会（委員長）」の形で、表の順に返す */
export function committeesOf(name: string): string[] {
  return COMMITTEES.flatMap((c) => {
    if (c.chair === name) return [`${c.name}（委員長）`];
    if (c.vice === name) return [`${c.name}（副委員長）`];
    return c.members.includes(name) ? [c.name] : [];
  });
}
