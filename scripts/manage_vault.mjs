#!/usr/bin/env node
/**
 * Vault CLI for CuantoRindeMiPerfume.com
 * Commands:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count N
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const cmd = process.argv[2] || "status";
const todayIso = new Date().toISOString().slice(0, 10);

if (cmd === "status") {
  const indexed = plan.filter((p) => p.seoStatus === "indexed");
  const vault = plan.filter((p) => p.seoStatus === "vault");
  const unlocked = plan.filter((p) => p.seoStatus === "indexed" || p.releaseAt <= todayIso);
  const completed = plan.filter((p) => p.status === "completed");

  const byMonth = {};
  for (const v of vault) {
    const m = v.releaseAt.slice(0, 7);
    byMonth[m] = (byMonth[m] || 0) + 1;
  }

  console.log("=== CuantoRindeMiPerfume.com Vault Status ===");
  console.log(`Today (ISO):       ${todayIso}`);
  console.log(`Total in plan:     ${plan.length} (completed on disk: ${completed.length})`);
  console.log(`Day-1 indexed:     ${indexed.length}`);
  console.log(`Scheduled vault:   ${vault.length}`);
  console.log(`Active today:      ${unlocked.length}`);
  console.log("Vault schedule by month:", byMonth);
} else if (cmd === "release") {
  const idxArg = process.argv.indexOf("--count");
  const count = idxArg >= 0 ? Math.max(1, Number(process.argv[idxArg + 1]) || 0) : 0;
  if (!count) {
    console.error("Usage: node scripts/manage_vault.mjs release --count N");
    process.exit(1);
  }
  const candidates = plan
    .filter((p) => p.seoStatus === "vault" && p.releaseAt > todayIso)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt))
    .slice(0, count);

  for (const item of candidates) {
    item.seoStatus = "indexed";
    item.releaseAt = todayIso;
    const artFile = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (fs.existsSync(artFile)) {
      const a = JSON.parse(fs.readFileSync(artFile, "utf8"));
      a.seoStatus = "indexed";
      a.releaseAt = todayIso;
      a.publishedAt = todayIso;
      a.updatedAt = todayIso;
      fs.writeFileSync(artFile, JSON.stringify(a, null, 2) + "\n", "utf8");
    }
  }
  const compactPlan = "[\n" + plan.map((o) => JSON.stringify(o)).join(",\n") + "\n]\n";
  fs.writeFileSync(PLAN_PATH, compactPlan, "utf8");
  if (fs.existsSync(INDEX_PATH)) {
    const idx = JSON.parse(fs.readFileSync(INDEX_PATH, "utf8"));
    const relSet = new Set(candidates.map((c) => c.slug));
    for (const entry of idx) {
      if (relSet.has(entry.slug)) {
        entry.seoStatus = "indexed";
        entry.releaseAt = todayIso;
        entry.publishedAt = todayIso;
        entry.updatedAt = todayIso;
      }
    }
    fs.writeFileSync(INDEX_PATH, JSON.stringify(idx, null, 2) + "\n", "utf8");
  }
  console.log(`Released ${candidates.length} vault article(s) early to ${todayIso}.`);
} else {
  console.error("Unknown command. Use: status | release --count N");
  process.exit(1);
}
