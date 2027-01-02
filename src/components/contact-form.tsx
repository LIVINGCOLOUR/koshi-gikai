"use client";

import Script from "next/script";
import { type FormEvent, useState } from "react";
import { SITE } from "@/lib/site";

const ERRORS: Record<string, string> = {
  input: "件名・内容・メールアドレスを確かめてください。",
  human: "確認がうまくいきませんでした。ページを開き直して、もう一度送ってください。",
  mail: "このメールアドレスには返信が届かないようです。@のうしろを確かめてください。",
  server: "送れませんでした。時間をおいて、もう一度送ってください。書いた内容は残っています。",
};

type State = { kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string };

async function post(form: FormData): Promise<State> {
  const input = {
    subject: form.get("subject"),
    body: form.get("body"),
    reply: form.get("reply"),
    token: form.get("cf-turnstile-response"),
  };
  try {
    const res = await fetch("/api/contact", { method: "POST", body: JSON.stringify(input) });
    if (res.ok) return { kind: "sent" };
    const { error } = (await res.json()) as { error?: string };
    return { kind: "error", message: ERRORS[error ?? "server"] ?? String(ERRORS.server) };
  } catch {
    return { kind: "error", message: String(ERRORS.server) };
  }
}

const FIELD = "mt-1 block w-full rounded-lg border border-sub bg-white px-3 py-3 text-base";

export function ContactForm() {
  const [state, setState] = useState<State>({ kind: "idle" });
  const ready = SITE.turnstileKey !== "";
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setState({ kind: "sending" });
    const next = await post(form);
    setState(next);
    // 人の確認は1回しか使えないので、失敗したら取り直す
    if (next.kind === "error") (window as { turnstile?: { reset(): void } }).turnstile?.reset();
  };
  if (state.kind === "sent") {
    return (
      <p role="status" className="mt-6 rounded-lg bg-yes-wash p-5 font-bold">
        送りました。ありがとうございます。返事は、書いてくれたメールアドレスに送ります。
      </p>
    );
  }
  // 送れないのに書かせてしまわないように、用意ができるまで入力欄を出さない
  if (!ready)
    return (
      <p className="mt-6 font-bold">お問い合わせのフォームは、いま準備中です。もう少しお待ちください。</p>
    );
  return (
    <form onSubmit={submit} className="mt-6 max-w-xl space-y-6">
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
      <label className="block font-bold">
        件名
        <input name="subject" required maxLength={100} className={FIELD} />
      </label>
      <label className="block font-bold">
        内容
        <textarea name="body" required maxLength={2000} rows={7} className={FIELD} />
      </label>
      <label className="block font-bold">
        返事を受け取るメールアドレス
        <input name="reply" type="email" required maxLength={254} autoComplete="email" className={FIELD} />
      </label>
      <div
        className="cf-turnstile"
        data-sitekey={SITE.turnstileKey}
        data-action="contact"
        data-language="ja"
        data-theme="light"
      />
      <p role="alert" className="font-bold text-no">
        {state.kind === "error" && state.message}
      </p>
      <button
        type="submit"
        disabled={state.kind === "sending"}
        className="min-h-12 rounded-lg bg-brand px-8 font-bold text-white disabled:bg-line disabled:text-sub"
      >
        {state.kind === "sending" ? "送っています" : "送る"}
      </button>
    </form>
  );
}
