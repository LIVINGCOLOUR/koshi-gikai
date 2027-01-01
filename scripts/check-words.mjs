// 書き出した画面（out/）に、出さないと決めた言葉が残っていないかを見る。残っていたら失敗する
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const OUT = path.resolve(import.meta.dirname, "../out");
// FORK_GUIDELINES.md で表示が必須の1文。「このサイトについて」にだけ出し、ほかの画面に出ていたら失敗にする
const REQUIRED = "これは政党チームみらいが運営しているものではありません";
const REQUIRED_PAGE = path.join("about", "index.html");
// ソースコードの公開先（ライセンスで表示が必須）だけは、アカウントの名前が入ってよい
const SOURCE_LINK = /https:\/\/github\.com\/[\w-]+\/koshi-gikai/g;
const BANNED = [
  /(?<![A-Za-z])AI(?![A-Za-z])/,
  /ＡＩ/,
  /人工知能|生成モデル|チャットボット/,
  /みらい/,
  /田川/,
  /笠間/,
];

const git = (key) => {
  try {
    return execFileSync("git", ["config", key], { encoding: "utf8" }).trim();
  } catch {
    return "";
  }
};
// 本人の名前とアドレス。このファイルには書かず、この Mac の git の設定から読む
const secrets = [git("user.email"), git("user.name"), ...git("user.email").split("@")[0].split(/[._+]/)]
  .filter((word) => word.length >= 4)
  .map((word) => word.toLowerCase());

const files = readdirSync(OUT, { recursive: true }).map(String);
const problems = [];
for (const file of files.filter((f) => /\.(html|txt|js|svg|css)$/.test(f))) {
  const raw = readFileSync(path.join(OUT, file), "utf8");
  const own = raw.replace(SOURCE_LINK, "").toLowerCase();
  for (const word of secrets) if (own.includes(word)) problems.push(`${file}: 本人の情報`);
  if (!file.endsWith(".html")) continue;
  const required = file === REQUIRED_PAGE;
  if (required && !raw.includes(REQUIRED)) problems.push(`${file}: 必須の1文がありません`);
  const text = (required ? raw.replaceAll(REQUIRED, "") : raw).replace(/<script[\s\S]*?<\/script>/g, "");
  for (const rule of BANNED) {
    const hit = text.match(rule);
    if (hit) problems.push(`${file}: 「${hit[0]}」`);
  }
}
const pages = files.filter((f) => f.endsWith(".html")).length;
if (!files.includes(REQUIRED_PAGE)) problems.push("「このサイトについて」の画面がありません");
if (!pages) problems.push("画面が1枚もありません");
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${pages}枚の画面に、出さない言葉はありません`);
