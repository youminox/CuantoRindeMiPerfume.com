#!/usr/bin/env node
/**
 * Deep SEO & Anti-Cannibalization Audit for data/seo-plan.json (CuantoRindeMiPerfume.com)
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const VALID_CLUSTERS = new Set([
  "rendimiento-pulverizaciones-y-calculadora",
  "perfumes-disenador-hombre",
  "perfumes-disenador-mujer",
  "perfumes-arabes-hombre-y-mujer",
  "perfumes-economicos-y-calidad-precio",
  "concentraciones-familias-olfativas-y-lujo",
  "fijacion-piel-estaciones-y-ocasiones",
  "decants-atomizadores-y-conservacion",
]);
const VALID_SUBTYPES = new Set([
  "single-product",
  "brand",
  "product-type",
  "top-ranking",
  "vs-comparison",
]);

const errors = [];
const bySlug = new Map(plan.map((p) => [p.slug, p]));

const tx = plan.filter((p) => p.type === "transactional");
const info = plan.filter((p) => p.type === "informational");
const imgs = plan.filter((p) => p.requiresImage === true);
const indexed = plan.filter((p) => p.seoStatus === "indexed");
const vault = plan.filter((p) => p.seoStatus === "vault");

if (plan.length !== 300) errors.push(`Expected 300 total items, got ${plan.length}`);
if (tx.length !== 160) errors.push(`Expected 160 transactional items, got ${tx.length}`);
if (info.length !== 140) errors.push(`Expected 140 informational items, got ${info.length}`);
if (imgs.length !== 20) errors.push(`Expected exactly 20 requiresImage=true items, got ${imgs.length}`);
if (indexed.length !== 60) errors.push(`Expected exactly 60 indexed Day-1 items (20%), got ${indexed.length}`);
if (vault.length !== 240) errors.push(`Expected exactly 240 vault items (80%), got ${vault.length}`);

for (const imgItem of imgs) {
  if (imgItem.type !== "transactional") {
    errors.push(`Image item ${imgItem.slug} is not transactional`);
  }
  if (imgItem.seoStatus !== "indexed") {
    errors.push(`Image item ${imgItem.slug} must be in Day-1 indexed wave`);
  }
  if (!imgItem.uniqueVisualBrief || imgItem.uniqueVisualBrief.length < 30) {
    errors.push(`Image item ${imgItem.slug} missing detailed uniqueVisualBrief`);
  }
}

const slugs = new Set();
const keywords = new Set();
const titles = new Set();
const metas = new Set();
const indexedPerCluster = new Map();
const vaultPerDay = new Map();
const vaultClustersPerDay = new Map();
const subtypeCounts = {};

for (const item of plan) {
  if (!VALID_CLUSTERS.has(item.cluster)) errors.push(`Invalid cluster ${item.cluster} on ${item.slug}`);
  if (!/^[a-z0-9-]+$/.test(item.slug)) errors.push(`Invalid slug format: ${item.slug}`);
  if (/202\d/.test(item.slug)) errors.push(`Slug contains fixed year: ${item.slug}`);
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const kw = String(item.primaryKeyword || "").trim().toLowerCase();
  if (!kw || keywords.has(kw)) errors.push(`Missing or duplicate primaryKeyword "${kw}" on ${item.slug}`);
  keywords.add(kw);

  const title = String(item.title || "").trim();
  if (titles.has(title.toLowerCase())) errors.push(`Duplicate title: ${title}`);
  titles.add(title.toLowerCase());
  if (title.length < 38 || title.length > 72) {
    errors.push(`Title length out of optimal range (${title.length} chars) on ${item.slug}`);
  }

  const meta = String(item.metaDescription || "").trim();
  if (metas.has(meta.toLowerCase())) errors.push(`Duplicate metaDescription on ${item.slug}`);
  metas.add(meta.toLowerCase());
  if (meta.length < 115 || meta.length > 168) {
    errors.push(`Meta length out of range (${meta.length} chars) on ${item.slug}`);
  }

  if (item.type === "transactional") {
    if (!VALID_SUBTYPES.has(item.transactionalSubtype)) {
      errors.push(`Invalid transactionalSubtype on ${item.slug}`);
    }
    subtypeCounts[item.transactionalSubtype] = (subtypeCounts[item.transactionalSubtype] || 0) + 1;
    if (!Array.isArray(item.amazonBrandsModels) || item.amazonBrandsModels.length === 0) {
      errors.push(`Missing amazonBrandsModels on transactional ${item.slug}`);
    }
    if (item.minWords < 1100) errors.push(`Transactional minWords < 1100 on ${item.slug}`);
  } else {
    if (item.transactionalSubtype !== null) errors.push(`Informational has non-null subtype: ${item.slug}`);
    if (item.requiresImage) errors.push(`Informational cannot require image: ${item.slug}`);
    if (item.minWords < 850) errors.push(`Informational minWords < 850 on ${item.slug}`);
  }

  if (item.seoStatus === "indexed") {
    indexedPerCluster.set(item.cluster, (indexedPerCluster.get(item.cluster) || 0) + 1);
  } else {
    vaultPerDay.set(item.releaseAt, (vaultPerDay.get(item.releaseAt) || 0) + 1);
    const dayClusters = vaultClustersPerDay.get(item.releaseAt) || new Set();
    if (dayClusters.has(item.cluster)) {
      errors.push(`Same cluster scheduled twice on ${item.releaseAt}: ${item.cluster}`);
    }
    dayClusters.add(item.cluster);
    vaultClustersPerDay.set(item.releaseAt, dayClusters);
  }

  if (!Array.isArray(item.relatedClusterSlugs) || item.relatedClusterSlugs.length < 2) {
    errors.push(`Too few relatedClusterSlugs on ${item.slug}`);
  } else {
    for (const rel of item.relatedClusterSlugs) {
      const target = bySlug.get(rel);
      if (!target) {
        errors.push(`Broken relatedClusterSlug "${rel}" on ${item.slug}`);
      } else if (target.releaseAt > item.releaseAt) {
        errors.push(`Forward link to future vault page: ${item.slug} (${item.releaseAt}) -> ${rel} (${target.releaseAt})`);
      }
    }
  }
}

for (const c of VALID_CLUSTERS) {
  const count = indexedPerCluster.get(c) || 0;
  if (count < 6) errors.push(`Cluster ${c} has only ${count} indexed Day-1 items (need >=6)`);
}

for (const [date, count] of vaultPerDay.entries()) {
  if (count > 2) errors.push(`Vault spike detected on ${date}: ${count} items (max 2/day)`);
}

if (errors.length > 0) {
  console.error(`SEO Plan Audit FAILED with ${errors.length} error(s):`);
  for (const e of errors.slice(0, 40)) console.error(`  - ${e}`);
  process.exit(1);
}

console.log("SEO Plan Audit PASSED!");
console.log({
  total: plan.length,
  transactional: tx.length,
  informational: info.length,
  requiresImage: imgs.length,
  indexedDay1: indexed.length,
  vaultTotal: vault.length,
  vaultDays: vaultPerDay.size,
  subtypes: subtypeCounts,
  indexedPerCluster: Object.fromEntries(indexedPerCluster),
});
