#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for CuantoRindeMiPerfume.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `cuantorindemiperfume-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) and logs distinct visual specs in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/cuantorindemiperfume-images";
const TOKEN = process.env.CRMP_IMG_TOKEN || "crmp-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "50mm eye-level editorial vanity tabletop framing",
  "85mm shallow depth-of-field close-up highlighting thick glass bevels and metallic atomizer spray nozzle",
  "three-quarter wide dressing room architectural shelf perspective",
  "clean 45-degree diagonal luxury stone tray product composition",
  "low-angle sculptural framing catching golden light refractions through translucent amber glass",
  "overhead flat-lay curated perfumery flatlay with botanicals on travertine slab",
  "side-profile framing emphasizing slender brushed metal travel atomizer beside glass flacon",
  "relaxed candid sunlit bedroom dresser perspective with soft linen shadow play",
  "tight horizontal editorial framing next to natural raw cedarwood and dried vanilla pods",
  "crisp macro three-quarter composition focusing on faceted crystal cap and mist droplet sheen",
];

const LIGHTINGS = [
  "soft diffused morning sunlight streaming through sheer ivory linen curtains",
  "warm late-afternoon golden-hour sunbeams casting geometric glass caustics",
  "crisp neutral 5200K Scandinavian daylight illuminating clear glass and matte stone",
  "moody evening boutique spotlighting with gentle amber rim highlight on dark wood",
  "balanced soft directional studio fill revealing authentic glass liquid gradients",
  "fresh Mediterranean overcast terrace light with subtle cool shadows",
  "warm candlelight-inspired interior ambiance with rich brass specular highlights",
];

const SETTINGS = [
  "honed Italian travertine vanity tray in a sunlit minimalist dressing room",
  "dark oiled American walnut gentleman valet dresser with leather catchall",
  "polished Carrara white marble bathroom-free bedroom console beside a brass mirror",
  "warm terracotta plaster Mediterranean alcove overlooking coastal cypress shadows",
  "contemporary black slate architectural shelf with brushed bronze accents",
  "airy Scandinavian birch wood bedroom table draped with raw oatmeal linen",
  "boutique dark oak perfumery library counter with subtle velvet mat",
  "clean white frosted glass vanity organizer corner in a bright loft apartment",
  "sandstone bedside ledge paired with a small ceramic dish and natural stone block",
  "sleek dark charcoal travel packing surface beside a tan full-grain leather dopp kit",
];

const PALETTES = [
  "warm ivory, antique amber gold, deep espresso wood, crystal clear",
  "obsidian charcoal, brushed brass, smoky cognac amber, cream travertine",
  "blush rose quartz, porcelain white, champagne gold, pale linen",
  "midnight sapphire blue, brushed silver, frosted ice glass, cool Carrara marble",
  "deep burgundy wine, burnished bronze, warm caramel, dark walnut",
  "mediterranean aqua, sunlit limestone beige, fresh citrus yellow, pure white",
  "spiced cinnamon ochre, matte black, honey amber, dark smoked oak",
  "soft lavender mist, ivory silk, satin champagne, warm alabaster",
  "eucalyptus sage, crisp clear glass, brushed titanium, raw travertine",
  "rich oud mahogany, antique gold leaf, warm sandstone, velvet charcoal",
];

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

export function countExistingImagesOnDisk() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function buildUniquePromptParts(item, index, usedPrompts) {
  const usedSignatures = new Set(usedPrompts.map((u) => u.signature));
  let chosen = null;

  for (let offset = 0; offset < 120; offset++) {
    const aIdx = (index + offset) % CAMERA_ANGLES.length;
    const lIdx = (index * 3 + offset + 1) % LIGHTINGS.length;
    const sIdx = (index * 5 + offset + 2) % SETTINGS.length;
    const pIdx = (index * 7 + offset + 3) % PALETTES.length;
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature) || offset === 119) {
      chosen = {
        angle: CAMERA_ANGLES[aIdx],
        lighting: LIGHTINGS[lIdx],
        setting: SETTINGS[sIdx],
        palette: PALETTES[pIdx],
        signature,
      };
      break;
    }
  }

  const subject = item.uniqueVisualBrief || item.title;
  const action = "authentically staged for realistic editorial perfumery review photography";
  const prompt = `${subject}, ${chosen.angle}, set on a ${chosen.setting}, ${chosen.lighting}, color palette of ${chosen.palette}`;

  return {
    slug: item.slug,
    subject,
    action,
    setting: chosen.setting,
    lighting: chosen.lighting,
    palette: chosen.palette,
    angle: chosen.angle,
    signature: chosen.signature,
    prompt,
  };
}

async function optimizeWebpUnder100KB(buffer) {
  let width = 840;
  let quality = 74;
  let out = await sharp(buffer)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (out.length >= MAX_BYTES && quality > 26) {
    quality -= 8;
    if (quality <= 46 && width > 680) width = 680;
    out = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (out.length >= MAX_BYTES) {
    out = await sharp(buffer)
      .resize({ width: 560, withoutEnlargement: true })
      .webp({ quality: 26, effort: 6 })
      .toBuffer();
  }

  const meta = await sharp(out).metadata();
  return {
    buffer: out,
    bytes: out.length,
    width: meta.width || width,
    height: meta.height || Math.round((width * 2) / 3),
  };
}

function syncImageIntoArticleJson(slug, info, altText) {
  const artPath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(artPath)) return;
  try {
    const art = JSON.parse(fs.readFileSync(artPath, "utf8"));
    art.requiresImage = true;
    art.image = info.imagePath;
    art.imageWidth = info.width;
    art.imageHeight = info.height;
    art.imageAlt = art.imageAlt || altText;
    fs.writeFileSync(artPath, JSON.stringify(art, null, 2) + "\n", "utf8");
  } catch {
    // ignore if article not written yet
  }
}

export async function generateImageForItem(item, index, usedPrompts) {
  if (!item || item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(
      `FORBIDDEN: Image generation prohibited unless type==="transactional" && requiresImage===true (${item?.slug})`
    );
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const stat = fs.statSync(outPath);
    if (stat.size > 0 && stat.size < MAX_BYTES) {
      const meta = await sharp(outPath).metadata();
      const info = {
        slug: item.slug,
        imagePath: `/images/articles/${item.slug}.webp`,
        bytes: stat.size,
        width: meta.width || 840,
        height: meta.height || 560,
        cached: true,
      };
      syncImageIntoArticleJson(item.slug, info, item.title);
      return info;
    }
  }

  const existingDiskCount = countExistingImagesOnDisk();
  const existingLoggedSlugs = new Set(usedPrompts.map((u) => u.slug));
  if (
    existingDiskCount >= MAX_TOTAL_IMAGES ||
    (!existingLoggedSlugs.has(item.slug) && existingLoggedSlugs.size >= MAX_TOTAL_IMAGES)
  ) {
    throw new Error(
      `STRICT IMAGE CAP REACHED (${existingDiskCount}/${MAX_TOTAL_IMAGES} on disk, ${existingLoggedSlugs.size}/${MAX_TOTAL_IMAGES} logged): Blocking API call for ${item.slug}`
    );
  }

  const parts = buildUniquePromptParts(item, index, usedPrompts);

  let data = null;
  let lastErr = null;
  const delays = [3000, 8000, 15000, 25000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-crmp-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt: parts.prompt,
          size: "landscape",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok && json.b64_json) {
        data = json;
        break;
      }
      const errText = String(json.error || res.status);
      lastErr = new Error(`Image API failed for ${item.slug}: ${errText}`);
      if (/billing|insufficient_quota|invalid_api_key|model_not_found/i.test(errText)) {
        throw lastErr;
      }
      if (res.status < 500 && res.status !== 429) break;
    } catch (err) {
      lastErr = err;
      if (/billing|insufficient_quota|invalid_api_key|model_not_found/i.test(String(err))) throw err;
    }
    if (attempt < delays.length) {
      await new Promise((r) => setTimeout(r, delays[attempt]));
    }
  }

  if (!data?.b64_json) {
    throw lastErr || new Error(`Image API failed for ${item.slug}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const opt = await optimizeWebpUnder100KB(rawBuf);
  if (opt.bytes >= MAX_BYTES) {
    throw new Error(`Optimized image still >= 100 KB (${opt.bytes} bytes) for ${item.slug}`);
  }

  fs.writeFileSync(outPath, opt.buffer);

  const record = {
    slug: item.slug,
    subject: parts.subject,
    action: parts.action,
    setting: parts.setting,
    lighting: parts.lighting,
    palette: parts.palette,
    angle: parts.angle,
    signature: parts.signature,
    prompt: parts.prompt,
    model: data.model || "gpt-image-2.5-flare",
    quality: "low",
    output_format: "webp",
    bytes: opt.bytes,
    width: opt.width,
    height: opt.height,
    createdAt: new Date().toISOString(),
  };

  const existingIdx = usedPrompts.findIndex((u) => u.slug === item.slug);
  if (existingIdx >= 0) usedPrompts[existingIdx] = record;
  else usedPrompts.push(record);

  const info = {
    slug: item.slug,
    imagePath: `/images/articles/${item.slug}.webp`,
    bytes: opt.bytes,
    width: opt.width,
    height: opt.height,
    cached: false,
  };
  syncImageIntoArticleJson(item.slug, info, item.title);
  return info;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const arg = process.argv[2];
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const used = loadUsedPrompts();

  if (arg === "--all") {
    const targets = plan.map((it, idx) => ({ it, idx })).filter(({ it }) => it.requiresImage === true);
    console.log(`Generating up to ${targets.length} flagship images (hard cap ${MAX_TOTAL_IMAGES})...`);
    let i = 0;
    for (const { it } of targets) {
      const r = await generateImageForItem(it, i++, used);
      saveUsedPrompts(used);
      console.log(
        `  [${used.length}/${MAX_TOTAL_IMAGES}] ${r.slug}: ${r.bytes} bytes (${r.width}x${r.height})${r.cached ? " [cached]" : ""}`
      );
    }
  } else if (arg) {
    const idx = plan.findIndex((i) => i.slug === arg);
    if (idx < 0) {
      console.error(`Slug not found in data/seo-plan.json: ${arg}`);
      process.exit(1);
    }
    const result = await generateImageForItem(plan[idx], idx, used);
    saveUsedPrompts(used);
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.error("Usage: node scripts/generate-image.mjs <transactional-slug> | --all");
    process.exit(1);
  }
}
