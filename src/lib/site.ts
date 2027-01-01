// サイトの名前・運営・外へのリンク。ここだけを直せば、全部の画面に反映される
export const SITE = {
  name: "こうし議会のみかた",
  operator: "合志市議会を読む会",
  description:
    "合志市議会で何が決まったか、どの議員が賛成・反対したかを、市議会だよりなどの公式資料をもとにまとめています。",
  // 共有画像とLINEのリンクに使う。手元で見るとき（npm run dev）だけ、手元の場所にする
  url: process.env.NODE_ENV === "production" ? "https://koshi-gikai.vercel.app" : "http://127.0.0.1:3460",
  // このサイト自身のソースコード。AGPL-3.0 と FORK_GUIDELINES.md で、公開するサイトには必須
  sourceUrl: process.env.NEXT_PUBLIC_SOURCE_URL ?? "",
  turnstileKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "",
} as const;
