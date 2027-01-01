import type { Metadata } from "next";
import { SITE } from "./site";

interface Page {
  path: string;
  title?: string;
  description?: string;
  /** /og/<image>.png。議案は slug、トップは top、ほかは home */
  image?: string;
}

/** LINEなどで送ったときの見出し・説明・絵まで、ページごとにそろえる */
export function pageMeta({ path, title, description = SITE.description, image = "home" }: Page): Metadata {
  const full = title ? `${title}｜${SITE.name}` : SITE.name;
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
