// お問い合わせを受けてよいかの判断（画面にもサーバーにも依らない部分）。使うのは api/contact.js、試すのは test/contact.test.mjs
export const LIMIT = { subject: 100, body: 2000, reply: 254 };
export const HOSTS = ["koshi-gikai.vercel.app"]; // 人かどうかの確かめ（Turnstile）を、このサイトで済ませたものだけ受ける
export const ACTION = "contact";

// 形の確かめ。だめなら null
export function clean(input) {
  const out = {};
  for (const [key, max] of Object.entries(LIMIT)) {
    const v = typeof input?.[key] === "string" ? input[key].trim() : "";
    if (!v || v.length > max) return null;
    out[key] = v;
  }
  if (/[\r\n]/.test(out.subject) || !domainOf(out.reply)) return null;
  return out;
}

// アドレスの @ のうしろ（日本語のドメインは xn-- の形に直す）。アドレスの形でなければ null
export function domainOf(mail) {
  const m = /^[^\s@<>(),;:"]+@([^\s@/?#:\\<>(),;"]+\.[^\s@/?#:\\<>(),;".]+)$/.exec(mail);
  if (!m) return null;
  try {
    return new URL(`https://${m[1]}`).hostname;
  } catch {
    return null;
  }
}

// host は受け口の置き場所。手元（127.0.0.1）でだけ、Cloudflare の試し用の鍵の返事も通す（試し用の鍵は、操作とサイトの名前を返さないため）
export function isHuman(result, host) {
  if (result?.success !== true) return false;
  if (host === "127.0.0.1" && result.metadata?.result_with_testing_key === true) return true;
  return result.action === ACTION && HOSTS.includes(result.hostname);
}

// ドメインがメールを受け取れるか。'yes' / 'no' / 'unknown'（調べられなかった）。
// その人の箱が本当にあるかまでは、メールを送ってみないと分からない
export async function canReceive(domain, lookup) {
  const MX = 15,
    A = 1,
    AAAA = 28;
  const pick = (r, type) => (r.Answer ?? []).filter((a) => a.type === type);
  const mx = await lookup(domain, "MX");
  if (mx.Status === 3) return "no"; // ドメインがない
  if (mx.Status !== 0) return "unknown";
  const list = pick(mx, MX);
  if (list.length) return list.some((a) => !/^\d+\s+\.$/.test(a.data)) ? "yes" : "no"; // 「0 .」は、メールを受けないという印（RFC 7505）
  const [a, aaaa] = await Promise.all([lookup(domain, "A"), lookup(domain, "AAAA")]); // MX がなければ、A か AAAA の先に届く（RFC 5321）
  if (pick(a, A).length || pick(aaaa, AAAA).length) return "yes";
  return a.Status === 0 && aaaa.Status === 0 ? "no" : "unknown";
}
