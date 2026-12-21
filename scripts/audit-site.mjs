#!/usr/bin/env node
/**
 * Full End-to-End Site Audit for CuantoRindeMiPerfume.com
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");
const MAX_BYTES = 100 * 1024;

const errs = [];
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const index = fs.existsSync(INDEX_PATH) ? JSON.parse(fs.readFileSync(INDEX_PATH, "utf8")) : [];
const used = fs.existsSync(USED_PROMPTS_PATH) ? JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8")) : [];

const completed = plan.filter((p) => p.status === "completed");
if (completed.length !== plan.length) {
  errs.push(`Incomplete plan: ${completed.length}/${plan.length} completed`);
}
if (index.length !== plan.length) {
  errs.push(`article-index.json length ${index.length} != plan ${plan.length}`);
}

const imgsOnDisk = fs.existsSync(IMAGES_DIR)
  ? fs.readdirSync(IMAGES_DIR).filter((f) => f.endsWith(".webp"))
  : [];
if (imgsOnDisk.length !== 20) {
  errs.push(`Expected exactly 20 WebP images on disk, found ${imgsOnDisk.length}`);
}
if (used.length !== 20) {
  errs.push(`Expected 20 entries in used-image-prompts.json, found ${used.length}`);
}

let oversized = 0;
for (const f of imgsOnDisk) {
  const bytes = fs.statSync(path.join(IMAGES_DIR, f)).size;
  if (bytes >= MAX_BYTES || bytes === 0) {
    errs.push(`Image ${f} invalid size: ${bytes} bytes`);
    oversized++;
  }
}

let txWordsMin = Infinity;
let infoWordsMin = Infinity;
let withImgCount = 0;

for (const item of plan) {
  const fp = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (!fs.existsSync(fp)) {
    errs.push(`Missing file ${item.slug}.json`);
    continue;
  }
  const a = JSON.parse(fs.readFileSync(fp, "utf8"));
  if (item.type === "transactional") {
    txWordsMin = Math.min(txWordsMin, a.wordCount || 0);
    if ((a.wordCount || 0) < 1100) errs.push(`TX under 1100 words: ${item.slug} (${a.wordCount})`);
  } else {
    infoWordsMin = Math.min(infoWordsMin, a.wordCount || 0);
    if ((a.wordCount || 0) < 850) errs.push(`INFO under 850 words: ${item.slug} (${a.wordCount})`);
  }
  if (a.image) {
    withImgCount++;
    if (!item.requiresImage) errs.push(`Unexpected image on non-image item: ${item.slug}`);
  } else if (item.requiresImage) {
    errs.push(`Missing image link in JSON for requiresImage=true item: ${item.slug}`);
  }
}

if (withImgCount !== 20) {
  errs.push(`Expected 20 articles linked to images, got ${withImgCount}`);
}

// Verify affiliate tags and ads.txt
const amazonTs = fs.readFileSync(path.join(ROOT, "src", "lib", "amazon.ts"), "utf8");
if (!amazonTs.includes("charlielingan-20") || !amazonTs.includes("charlielingan-21")) {
  errs.push("Missing required Amazon tags in src/lib/amazon.ts");
}
const adsTxt = fs.readFileSync(path.join(ROOT, "public", "ads.txt"), "utf8");
if (!adsTxt.includes("pub-1070738569472471")) {
  errs.push("Missing AdSense publisher ID in public/ads.txt");
}

// Check client components never import articles.ts
const compDir = path.join(ROOT, "src", "components");
for (const f of fs.readdirSync(compDir)) {
  const content = fs.readFileSync(path.join(compDir, f), "utf8");
  if (content.includes('"use client"') && content.includes("@/lib/articles")) {
    errs.push(`Client component leaks server-only articles.ts: ${f}`);
  }
}

if (errs.length > 0) {
  console.error(`Site Audit FAILED with ${errs.length} error(s):`);
  for (const e of errs.slice(0, 40)) console.error(`  - ${e}`);
  process.exit(1);
}

console.log("Site Audit PASSED 100%!");
console.log({
  completedArticles: completed.length,
  imagesOnDisk: imgsOnDisk.length,
  oversizedImages: oversized,
  articlesWithImage: withImgCount,
  minTransactionalWords: txWordsMin,
  minInformationalWords: infoWordsMin,
  indexedDay1: plan.filter((p) => p.seoStatus === "indexed").length,
  vaultItems: plan.filter((p) => p.seoStatus === "vault").length,
});
