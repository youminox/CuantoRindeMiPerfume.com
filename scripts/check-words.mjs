#!/usr/bin/env node
/**
 * Read-only self-check helper for parallel subagents (does NOT modify seo-plan.json or article-index.json).
 * Usage: node scripts/check-words.mjs slug1 slug2 ...
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "seo-plan.json"), "utf8"));
const bySlug = new Map(PLAN.map((p) => [p.slug, p]));
const BANNED = [
  /\ben el mundo actual\b/i,
  /\ben la era digital actual\b/i,
  /\ben la era digital\b/i,
  /\bsum[eé]rgete en\b/i,
  /\bya seas un experto o un principiante\b/i,
  /\ben conclusi[oó]n\b/i,
  /\bes crucial destacar que\b/i,
];

function countWords(a) {
  const parts = [a.title, a.metaDescription, a.directAnswer];
  if (a.comparisonTable) {
    parts.push(...(a.comparisonTable.headers || []));
    for (const r of a.comparisonTable.rows || []) parts.push(...r);
  }
  for (const p of a.products || []) {
    parts.push(
      p.name, p.bestFor, p.concentration, p.bottleSize, p.longevity, p.analysis,
      ...(p.keySpecs || []), ...(p.pros || []), ...(p.cons || [])
    );
  }
  for (const s of a.sections || []) {
    parts.push(s.heading, ...(s.paragraphs || []), ...(s.bullets || []));
    if (s.callout) parts.push(s.callout.label, s.callout.text);
    if (s.table) {
      parts.push(...(s.table.headers || []));
      for (const r of s.table.rows || []) parts.push(...r);
    }
  }
  if (a.buyersGuide) parts.push(a.buyersGuide.heading, ...(a.buyersGuide.paragraphs || []));
  for (const f of a.faqs || []) parts.push(f.question, f.answer);
  const text = parts.filter(Boolean).join(" ");
  return { words: text.trim().split(/\s+/).filter(Boolean).length, text };
}

let failed = 0;
for (const slug of process.argv.slice(2)) {
  const item = bySlug.get(slug);
  const fp = path.join(ROOT, "src", "content", "articles", `${slug}.json`);
  if (!item || !fs.existsSync(fp)) {
    console.error(`MISSING: ${slug}`);
    failed++;
    continue;
  }
  try {
    const a = JSON.parse(fs.readFileSync(fp, "utf8"));
    const { words, text } = countWords(a);
    const minW = item.type === "transactional" ? 1100 : 850;
    const errs = [];
    if (words < minW) errs.push(`words=${words}<${minW}`);
    for (const rx of BANNED) if (rx.test(text)) errs.push(`cliche:${rx.source}`);
    if (!a.directAnswer || a.directAnswer.split(/\s+/).length < 25) errs.push("weak directAnswer");
    if (!Array.isArray(a.faqs) || a.faqs.length < 3) errs.push("faqs<3");
    if (item.type === "transactional") {
      const minP = item.transactionalSubtype === "vs-comparison" ? 2 : 3;
      if (!Array.isArray(a.products) || a.products.length < minP) errs.push(`products<${minP}`);
      if (!a.comparisonTable?.rows || a.comparisonTable.rows.length < 2) errs.push("no comparisonTable");
      for (const p of a.products || []) if (!p.queryES || !p.queryUS) errs.push(`no queryES/US:${p.name}`);
    } else {
      if (!Array.isArray(a.sections) || a.sections.length < 4) errs.push("sections<4");
      if (!(a.sections || []).some((s) => s.table?.rows?.length >= 2)) errs.push("no table");
      if (!Array.isArray(a.products) || a.products.length < 1) errs.push("no amazon product");
    }
    if (errs.length) {
      console.error(`FAIL ${slug}: ${errs.join(", ")}`);
      failed++;
    } else {
      console.log(`OK ${slug}: ${words} words`);
    }
  } catch (e) {
    console.error(`INVALID JSON ${slug}: ${e.message}`);
    failed++;
  }
}
if (failed > 0) process.exit(1);
