import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const file = resolve(root, "data/monsters.json");
const data = JSON.parse(readFileSync(file, "utf8"));
const errors = [];
const allowedFamilies = new Set(["スライム系", "ドラゴン系", "魔獣系", "自然系", "悪魔系", "ゾンビ系", "物質系", "ブレイク系", "？？？系"]);
const allowedRanks = new Set(["SS", "S", "A", "B", "C", "D", "E", "F"]);
const allowedSizes = new Set(["S", "M", "G", "超G"]);
const seenNumbers = new Set();
const seenNames = new Set();

if (data.targetEntryCount !== 719) errors.push("targetEntryCount must be 719.");
if (!Array.isArray(data.monsters)) errors.push("monsters must be an array.");

for (const [index, monster] of (data.monsters ?? []).entries()) {
  const label = `monsters[${index}]`;
  if (!Number.isInteger(monster.number) || monster.number < 1 || monster.number > 719) errors.push(`${label}: number must be an integer from 1 to 719.`);
  if (seenNumbers.has(monster.number)) errors.push(`${label}: duplicate library number ${monster.number}.`);
  seenNumbers.add(monster.number);
  if (typeof monster.name !== "string" || !monster.name.trim()) errors.push(`${label}: name is required.`);
  if (seenNames.has(monster.name)) errors.push(`${label}: duplicate monster name "${monster.name}".`);
  seenNames.add(monster.name);
  if (!allowedFamilies.has(monster.family)) errors.push(`${label}: invalid family.`);
  if (!allowedRanks.has(monster.rank)) errors.push(`${label}: invalid rank.`);
  if (!allowedSizes.has(monster.size)) errors.push(`${label}: invalid size.`);
  if (monster.image !== null && typeof monster.image !== "string") errors.push(`${label}: image must be a path or null.`);
  if (monster.image && !existsSync(resolve(root, monster.image))) errors.push(`${label}: image file does not exist: ${monster.image}`);
  if (!monster.source || typeof monster.source !== "string") errors.push(`${label}: source provenance is required.`);
  if (monster.synthesis !== undefined && (!monster.synthesis || typeof monster.synthesis !== "object")) errors.push(`${label}: synthesis must be an object when supplied.`);
  if (monster.traits !== undefined && !Array.isArray(monster.traits)) errors.push(`${label}: traits must be an array when supplied.`);
  if (monster.skills !== undefined && !Array.isArray(monster.skills)) errors.push(`${label}: skills must be an array when supplied.`);
  if (monster.acquisition !== undefined && (!monster.acquisition || typeof monster.acquisition !== "object")) errors.push(`${label}: acquisition must be an object when supplied.`);
}

if (data.monsters.length > 719) errors.push("The catalog cannot contain more than 719 entries.");
if (errors.length) {
  console.error(`Data validation failed (${errors.length} issue(s)):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  const complete = seenNumbers.size === 719 && Array.from({ length: 719 }, (_, i) => i + 1).every(n => seenNumbers.has(n));
  console.log(`Validated ${data.monsters.length}/719 records; ${complete ? "roster complete" : "roster incomplete (expected during data collection)"}.`);
}
