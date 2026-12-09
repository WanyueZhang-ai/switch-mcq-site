import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const sourcePath = resolve(root, "worker/index.js");
const outputPath = resolve(root, "dist/server/index.js");
const [source, data] = await Promise.all([
  readFile(sourcePath, "utf8"),
  readFile(resolve(root, "data/basic.jsonl"), "utf8"),
]);
const rows = data.trim().split(/\r?\n/).map(JSON.parse);
assert.ok(rows.length > 0 && rows.every(row => row.id.startsWith("basic_") && row.answer_labels?.length));
const marker = "__BASIC_DATA__";
assert.equal(source.split(marker).length, 2, "Worker must contain one Basic data marker");
await writeFile(outputPath, source.replace(marker, JSON.stringify(data)));
console.log(`Embedded ${rows.length} SWITCH-Basic MCQs`);
