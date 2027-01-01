import reasons from "./reasons.json";

/** 議案の slug → 採決の前の討論で、議員が述べた理由（市議会の会議録から短くまとめたもの） */
export const REASONS = reasons as Record<string, { name: string; text: string }[] | undefined>;
