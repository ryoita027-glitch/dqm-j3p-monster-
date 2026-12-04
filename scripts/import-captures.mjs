import { existsSync, mkdirSync, readFileSync, readdirSync, copyFileSync, writeFileSync } from "node:fs";
import { resolve, extname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const inbox = resolve(root, "captures/inbox");
const output = resolve(root, "assets/captures");
const catalogPath = resolve(root, "data/monsters.json");
const allowed = new Set([".png", ".jpg", ".jpeg", ".webp"]);
const dryRun = process.argv.includes("--dry-run");
const force = process.argv.includes("--force");

if (!existsSync(catalogPath)) throw new Error("data/monsters.json が見つかりません。");
if (!existsSync(inbox)) throw new Error("captures/inbox フォルダがありません。");
const catalog = JSON.parse(readFileSync(catalogPath, "utf8"));
if (!Array.isArray(catalog.monsters)) throw new Error("monsters が配列ではありません。");

const records = new Map(catalog.monsters.map(m => [Number(m.number), m]));
const files = readdirSync(inbox).filter(name => allowed.has(extname(name).toLowerCase())).sort();
const errors = [];
let imported = 0;

for (const file of files) {
  const match = basename(file).match(/^(\d{1,3})\.(png|jpe?g|webp)$/i);
  if (!match) { errors.push(`${file}: ファイル名は 001.png の形式にしてください。`); continue; }
  const number = Number(match[1]);
  if (number < 1 || number > 719) { errors.push(`${file}: 図鑑番号は1〜719です。`); continue; }
  const record = records.get(number);
  if (!record) { errors.push(`${file}: No.${number} のモンスター情報がまだ登録されていません。`); continue; }
  const ext = extname(file).toLowerCase();
  const relative = `assets/captures/${String(number).padStart(3, "0")}${ext}`;
  const destination = resolve(root, relative);
  if (existsSync(destination) && !force) { errors.push(`${file}: ${relative} は既に存在します（置換する場合は --force）。`); continue; }
  if (!dryRun) {
    mkdirSync(output, { recursive: true });
    copyFileSync(resolve(inbox, file), destination);
    record.image = relative;
    record.imageStatus = "captured";
    record.imageSource = "maintainer-provided in-game screenshot; pending visual review";
  }
  imported++;
}

if (!dryRun && imported > 0) writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + "\n", "utf8");
console.log(`${dryRun ? "[DRY RUN] " : ""}${imported} 枚を取り込み対象として処理しました。`);
if (errors.length) {
  console.error(`未処理 ${errors.length} 件:`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
}
