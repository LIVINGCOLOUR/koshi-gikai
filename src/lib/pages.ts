import { MEMBERS } from "@/data/members";
import { BILLS, SESSIONS } from "@/lib/bills";
import { PENDING } from "@/lib/results-only";

/** 1つずつ作っているページ。足し忘れると、テストが止める */
const SINGLE = [
  "/",
  "/sessions/",
  "/members/",
  "/questions/",
  "/council/",
  "/council/powers/",
  "/council/organization/",
  "/council/operation/",
  "/council/petitions/",
  "/search/",
  "/about/",
  "/contact/",
];

/** サイトの全部のページ。検索サイトに渡す一覧に使う */
export const PAGES: readonly string[] = [
  ...SINGLE,
  ...PENDING.map((s) => `/sessions/${s.id}/`),
  ...SESSIONS.map((s) => `/sessions/${s.session.id}/`),
  ...MEMBERS.map((m) => `/members/${m.id}/`),
  ...BILLS.map((b) => `/bills/${b.slug}/`),
];
