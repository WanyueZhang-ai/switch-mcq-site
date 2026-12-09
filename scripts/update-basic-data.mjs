import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const sourceDir = process.argv[2] === "--source-dir" ? resolve(process.argv[3]) : null;
const families = {
  action: ["img2txt", "img2video", "video2txt", "video2video"],
  final_state: ["img2img", "img2txt", "video2img", "video2txt"],
  ui_grounding: ["img2txt"],
  verification_action: ["img2txt", "img2video", "video2txt", "video2video"],
  verification_state: ["img2img", "img2txt", "video2img", "video2txt"],
  vqa_state: ["img2txt"],
  vqa_task: ["video2txt"],
};
const sourceRoot = "https://huggingface.co/datasets/BAAI-Agents/SWITCH-Basic-v1-open/resolve/main/";
const labels = ["A", "B", "C", "D"];
const rows = [];
const ids = new Set();

async function readAnnotations(family, form) {
  if (sourceDir) return JSON.parse(await readFile(resolve(sourceDir, `${family}_${form}.json`), "utf8"));
  const url = `${sourceRoot}${family}/${form}/vqa.json`;
  const response = await fetch(url);
  if (!response.ok) throw Error(`${url}: HTTP ${response.status}`);
  return response.json();
}

function mediaPath(family, form, path) {
  assert.match(path, /^(imgs|videos)\/[\w.-]+$/);
  return `basic/${family}/${form}/${path}`;
}

function normalize(raw, family, form) {
  const rawId = String(raw.id);
  assert.match(rawId, /^\d+$/);
  assert.equal(typeof raw.query, "string");
  assert.ok(labels.includes(raw.GT));
  const id = `basic_${family}_${form}_${rawId}`;
  assert.ok(!ids.has(id), `duplicate ID: ${id}`);
  ids.add(id);
  const textOptions = [...raw.query.matchAll(/(?:^|\n)([A-D])\.[ \t]*([\s\S]*?)(?=\n[A-D]\.[ \t]*|$)/g)];
  assert.ok(textOptions.length === 0 || textOptions.length === 4, `invalid options: ${id}`);
  const optionPaths = raw.option_imgs_path ?? raw.option_videos_path;
  if (optionPaths) assert.equal(optionPaths.length, 4, `invalid media options: ${id}`);
  const choices = labels.map((label, index) => ({
    label,
    text: textOptions.length ? textOptions[index][2].trim() : optionPaths ? `${raw.option_imgs_path ? "图像" : "视频"}选项 ${label}` : `图中标记点 ${label}`,
    media: optionPaths ? [{ type: raw.option_imgs_path ? "image" : "video", path: mediaPath(family, form, optionPaths[index]) }] : [],
  }));
  if (textOptions.length) assert.deepEqual(textOptions.map(m => m[1]), labels);
  const image = raw.query_img_path ?? raw.img_path;
  assert.ok(image || raw.query_video_path, `missing input media: ${id}`);
  return {
    id,
    question_index: Number(rawId),
    task_family: family,
    target_form: form,
    question: raw.query,
    choices,
    query_img_path: image ? mediaPath(family, form, image) : null,
    query_video_path: raw.query_video_path ? mediaPath(family, form, raw.query_video_path) : null,
    answer_labels: [raw.GT],
    output_schema: { is_multi_select: false },
  };
}

for (const [family, forms] of Object.entries(families)) {
  for (const form of forms) {
    const annotations = await readAnnotations(family, form);
    assert.ok(Array.isArray(annotations.data) && annotations.data.length > 0, `${family}/${form}: no data`);
    for (const raw of annotations.data) rows.push(normalize(raw, family, form));
  }
}
const target = resolve(root, "data/basic.jsonl");
await mkdir(resolve(root, "data"), { recursive: true });
await writeFile(target, rows.map(row => JSON.stringify(row)).join("\n") + "\n");
console.log(`Prepared ${rows.length} SWITCH-Basic MCQs in ${target}`);
