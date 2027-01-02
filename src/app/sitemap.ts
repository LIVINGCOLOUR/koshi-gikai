import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/pages";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

/** 検索サイトに渡す、ページの一覧。更新日は、正しく出せないので書かない */
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({ url: SITE.url + path }));
}
