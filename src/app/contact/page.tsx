import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  path: "/contact/",
  title: "お問い合わせ",
  description: "「こうし議会のみかた」への、間違いの指摘やお問い合わせの窓口です。",
});

export default function ContactPage() {
  return (
    <>
      <h1 className="text-2xl sm:text-3xl">お問い合わせ</h1>
      <p className="mt-2">間違いの指摘や、分かりにくいところを教えてください。</p>
      <ContactForm />
      <p className="mt-6 max-w-xl text-sm text-sub">メールアドレスは、返事をするためだけに使います。</p>
    </>
  );
}
