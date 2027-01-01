import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import type { ReactNode } from "react";
import { LogoMark } from "@/components/logo";
import { MEETINGS } from "@/data/calendar";
import { HERO } from "@/data/life";
import { BILLS, findBill } from "@/lib/bills";
import { SITE } from "@/lib/site";
import { japanDate, leadWords, talkingOn } from "@/lib/today";
import type { Bill } from "@/lib/types";
import { resultOf, voteLabel } from "@/lib/votes";

// LINEなどで送ったときに出る絵（1200×630）。ビルドのときに全部作る
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () =>
  ["top", "home", ...BILLS.map((b) => b.slug)].map((name) => ({ file: `${name}.png` }));

const INK = "#1b2330";
const WASH = "#ebeff8";
const YES = "#24407a";
const NO = "#b94a0c";

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const name = (await params).file.replace(/\.png$/, "");
  const font = await readFile(path.join(process.cwd(), "assets/NotoSansJP-Bold.otf"));
  return new ImageResponse(cardOf(name), {
    width: 1200,
    height: 630,
    fonts: [{ name: "Noto Sans JP", data: font, weight: 700 }],
  });
}

/** 言葉の途中で行が変わらないように、ひらがなの切れ目までをひとまとまりにする */
function phrases(title: string): string[] {
  return title.match(/[^ぁ-ん、。]+[ぁ-んー]*[、。」]?|[ぁ-ん、。]+/g) ?? [title];
}

/** top はトップだけ、home は議案のほかのページ（議員・質問など）に使う */
function cardOf(name: string) {
  if (name === "top") return <TopCard />;
  if (name === "home") return <Card title="合志市の議会で決まったこと" foot={<HomeFoot />} />;
  const bill = findBill(name);
  return <Card title={bill.title} foot={<Votes bill={bill} />} />;
}

function Frame({ background, children }: { background: string; children: ReactNode }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background,
        color: INK,
        padding: "64px 72px",
        justifyContent: "space-between",
        borderBottom: `20px solid ${YES}`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", fontSize: 34 }}>
        <LogoMark size={60} />
        <span style={{ marginLeft: 16 }}>{SITE.name}</span>
      </div>
      {children}
    </div>
  );
}

/** 絵は日付で勝手に替わらない。議会が始まった日と終わった日に、書き出し直す */
function topWords() {
  const meeting = talkingOn(japanDate(new Date()), MEETINGS);
  return meeting?.lead ? { ...leadWords(meeting), text: "合志市の議会で、話し合っています。" } : HERO;
}

/** トップの大きな見出しと同じ話。LINEの画面では小さく出るので、言葉を減らして字を大きくする */
function TopCard() {
  const { when, title, text } = topWords();
  return (
    <Frame background={WASH}>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 46, lineHeight: 1.3, color: YES }}>{when}</span>
        {title.map((part, i) => (
          <span key={part} style={{ fontSize: i ? 118 : 92, lineHeight: 1.2, whiteSpace: "nowrap" }}>
            {part}
          </span>
        ))}
      </div>
      <div style={{ display: "flex", fontSize: 38 }}>{text}</div>
    </Frame>
  );
}

function Card({ title, foot }: { title: string; foot: ReactNode }) {
  return (
    <Frame background="#f7f4f0">
      <div
        style={{ display: "flex", flexWrap: "wrap", fontSize: title.length > 20 ? 66 : 76, lineHeight: 1.35 }}
      >
        {phrases(title).map((phrase) => (
          <span key={phrase}>{phrase}</span>
        ))}
      </div>
      {foot}
    </Frame>
  );
}

function HomeFoot() {
  return <div style={{ display: "flex", fontSize: 38 }}>だれが賛成した？ だれが反対した？</div>;
}

function Votes({ bill }: { bill: Bill }) {
  const seats = [...Array(bill.votes.yes).fill(true), ...Array(bill.votes.no).fill(false)] as boolean[];
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", fontSize: 44 }}>
        <span style={{ color: bill.passed ? YES : NO }}>{resultOf(bill.votes).label}</span>
        <span style={{ marginLeft: 32 }}>{voteLabel(bill.votes)}</span>
      </div>
      <div style={{ display: "flex", marginTop: 24 }}>
        {seats.map((yes, i) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: 並びの決まった飾り
            key={i}
            style={{
              width: 40,
              height: 40,
              marginRight: 14,
              borderRadius: 20,
              background: yes ? YES : "#fff",
              border: `9px solid ${yes ? YES : NO}`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
