import type { Metadata } from "next";
import { SITE } from "./site";

interface Page {
  path: string;
  title?: string;
  /** 検索結果とタブに出す題。画面の見出しに市の名前がないページで、足すために使う */
  searchTitle?: string;
  description?: string;
  /** /og/<image>.png。議案は slug、トップは top、ほかは home */
  image?: string;
}

/** LINEなどで送ったときの見出し・説明・絵まで、ページごとにそろえる */
export function pageMeta(page: Page): Metadata {
  const { path, title, searchTitle = title, description = SITE.description, image = "home" } = page;
  const full = searchTitle ? `${searchTitle}｜${SITE.name}` : SITE.name;
  const images = [{ url: `/og/${image}.png`, width: 1200, height: 630 }];
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: title ?? SITE.name,
      description,
      url: path,
      siteName: SITE.name,
      locale: "ja_JP",
      type: "website",
      images,
    },
    twitter: { card: "summary_large_image" },
  };
}
