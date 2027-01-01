"use client";

import { useState } from "react";

export function Share({ url, title }: { url: string; title: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${title}\n${url}`);
      setState("done");
    } catch {
      setState("failed");
    }
  };
  const line = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}`;
  return (
    <section className="panel mt-6 p-5">
      <h2 className="text-base">家族や友だちに教える</h2>
      <div className="mt-3 flex flex-wrap gap-3">
        <a
          href={line}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-12 items-center rounded-lg bg-brand px-5 font-bold text-white"
        >
          LINEで送る
        </a>
        <button
          type="button"
          onClick={copy}
          className="min-h-12 rounded-lg border border-brand bg-white px-5 font-bold text-brand"
        >
          {state === "done" ? "コピーしました" : "リンクをコピー"}
        </button>
      </div>
      <p role="status" className="text-sm text-no">
        {state === "failed" && "コピーできませんでした。画面の上のアドレスを長押しして、コピーしてください。"}
      </p>
    </section>
  );
}
