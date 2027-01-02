/** ヘッダーの項目。初めての人が、押した先を言葉だけで分かるようにする。狭いスマホでも1行に収める */
export const NAV = [
  { href: "/sessions/", label: "決まったこと", also: "/bills/" },
  { href: "/members/", label: "議員" },
  { href: "/questions/", label: "議員の質問" },
  { href: "/council/", label: "市議会とは" },
  { href: "/search/", label: "探す" },
] as const;

/** いま見ているページが、どの項目の中か。トップやお問い合わせでは、どれでもない */
export function navOf(path: string) {
  return NAV.find((item) => path.startsWith(item.href) || ("also" in item && path.startsWith(item.also)))
    ?.href;
}
