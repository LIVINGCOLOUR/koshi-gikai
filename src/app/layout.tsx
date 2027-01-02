import type { Metadata, Viewport } from "next";
import { Noto_Sans_JP } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { pageMeta } from "@/lib/meta";
import { SITE } from "@/lib/site";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  // Google の Search Console で、このサイトの持ち主だと示す印。消すと、登録が外れる
  verification: { google: "EO83gXk37qloipIvv2xoPQvETZzeMrMz1OozlNExaL8" },
  metadataBase: new URL(SITE.url),
  ...pageMeta({ path: "/", image: "top", searchTitle: "合志市議会で決まったこと・議員の賛否" }),
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja" className={notoSansJP.variable}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only">
          本文へ
        </a>
        <Header />
        <main id="main" className="mx-auto w-full max-w-3xl flex-1 px-4 pt-7">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
