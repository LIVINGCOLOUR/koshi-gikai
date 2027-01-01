import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { LogoMark } from "@/components/logo";
import { BILLS, findBill, LATEST } from "@/lib/bills";
import { SITE } from "@/lib/site";
import type { Bill } from "@/lib/types";
import { resultOf, voteLabel } from "@/lib/votes";

// LINEなどで送ったときに出る絵（1200×630）。ビルドのときに全部作る
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () =>
  ["home", ...BILLS.map((b) => b.slug)].map((name) => ({ file: `${name}.png` }));

const INK = "#1b2330";
const YES = "#24407a";
const NO = "#b94a0c";

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const name = (await params).file.replace(/\.png$/, "");
  const font = await readFile(path.join(process.cwd(), "assets/NotoSansJP-Bold.otf"));
  return new ImageResponse(<Card bill={name === "home" ? null : findBill(name)} />, {
    width: 1200,
    height: 630,
    fonts: [{ name: "Noto Sans JP", data: font, weight: 700 }],
  });
}

/** 言葉の途中で行が変わらないように、ひらがなの切れ目までをひとまとまりにする */
function phrases(title: string): string[] {
  return title.match(/[^ぁ-ん、。]+[ぁ-んー]*[、。」]?|[ぁ-ん、。]+/g) ?? [title];
}

function Card({ bill }: { bill: Bill | null }) {
  const title = bill?.title ?? "合志市の議会で決まったこと";
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#f7f4f0",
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
      <div
        style={{ display: "flex", flexWrap: "wrap", fontSize: title.length > 20 ? 66 : 76, lineHeight: 1.35 }}
      >
        {phrases(title).map((phrase) => (
          <span key={phrase}>{phrase}</span>
        ))}
      </div>
      {bill ? (
        <Votes bill={bill} />
      ) : (
        <div
          style={{ display: "flex", fontSize: 38 }}
        >{`${LATEST.session.plain}・${LATEST.bills.length}件の賛成と反対`}</div>
      )}
    </div>
  );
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
