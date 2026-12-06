#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const ROOT = process.cwd();
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const EDGE_URL =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/curtainyardage-images";
const IMG_TOKEN = process.env.CURTAINYARDAGE_IMG_TOKEN || "cy-img-2026";
const MAX_BYTES = 100 * 1024; // Strictly < 100 KB (102,400 bytes)

const SETTINGS = [
  "sunlit suburban US living room with oak hardwood floors",
  "bright DIY sewing studio with large cutting table",
  "modern farmhouse bedroom with white trim windows",
  "cozy nursery with soft morning window light",
  "minimalist apartment dining area with tall windows",
  "classic colonial home study with wainscoted walls",
  "tailor workroom bench with wooden ruler and pins",
  "coastal-style sunroom with sheer linen panels",
  "mid-century modern bedroom with matte black hardware",
  "craft room countertop with neatly folded fabric bolts",
];

const LIGHTINGS = [
  "soft diffused morning daylight",
  "warm late-afternoon golden window light",
  "crisp overcast natural north light",
  "bright indoor studio daylight with gentle shadows",
  "warm ambient interior light balanced with window glow",
];

const PALETTES = [
  "warm oatmeal linen, sage green, and brushed brass",
  "crisp ivory cotton, charcoal matte black, and walnut",
  "soft dove gray, cream blackout lining, and nickel",
  "natural flax, terracotta accents, and warm oak",
  "slate navy, alabaster white, and antique bronze",
];

const ANGLES = [
  "eye-level 35mm editorial interior shot",
  "three-quarter close-up detail shot at 50mm",
  "overhead flat-lay workbench perspective",
  "low-angle architectural shot looking toward curtain header",
  "shallow depth-of-field side angle highlighting fabric drape",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    return JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function pickUniqueDimensions(item, usedList, indexSeed) {
  const usedSignatures = new Set(
    usedList.map((u) => `${u.setting}|${u.lighting}|${u.cameraAngle}|${u.palette}`)
  );

  for (let offset = 0; offset < 50; offset++) {
    const idx = indexSeed + offset;
    const setting = SETTINGS[idx % SETTINGS.length];
    const lighting = LIGHTINGS[(idx * 3) % LIGHTINGS.length];
    const palette = PALETTES[(idx * 7) % PALETTES.length];
    const cameraAngle = ANGLES[(idx * 11) % ANGLES.length];
    const sig = `${setting}|${lighting}|${cameraAngle}|${palette}`;
    if (!usedSignatures.has(sig)) {
      return {
        subject: item.uniqueVisualBrief || item.title,
        action: item.type === "transactional" ? "installed and ready for comparison" : "being measured, cut, or tailored",
        setting,
        lighting,
        palette,
        cameraAngle,
      };
    }
  }

  return {
    subject: item.uniqueVisualBrief || item.title,
    action: "natural home installation",
    setting: SETTINGS[indexSeed % SETTINGS.length],
    lighting: LIGHTINGS[indexSeed % LIGHTINGS.length],
    palette: PALETTES[indexSeed % PALETTES.length],
    cameraAngle: ANGLES[indexSeed % ANGLES.length],
  };
}

async function compressUnder100KB(rawBuffer, outPath) {
  const dimensions = [
    [800, 450],
    [768, 432],
    [720, 405],
    [640, 360],
  ];
  const qualities = [78, 68, 58, 48, 38, 30];

  for (const [w, h] of dimensions) {
    for (const q of qualities) {
      const buf = await sharp(rawBuffer)
        .resize(w, h, { fit: "cover", position: "attention" })
        .webp({ quality: q, effort: 5 })
        .toBuffer();

      if (buf.length < MAX_BYTES) {
        fs.writeFileSync(outPath, buf);
        return { bytes: buf.length, width: w, height: h, quality: q };
      }
    }
  }
  throw new Error(`Could not compress ${outPath} below 100 KB`);
}

export async function generateArticleImage(item, indexSeed = 0) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);

  if (fs.existsSync(outPath)) {
    const stat = fs.statSync(outPath);
    if (stat.size > 0 && stat.size < MAX_BYTES) {
      return { skipped: true, outPath, bytes: stat.size };
    }
  }

  const usedList = loadUsedPrompts();
  const dims = pickUniqueDimensions(item, usedList, indexSeed);
  const prompt = `${dims.subject}, ${dims.action}, set in a ${dims.setting}, ${dims.lighting}, color palette of ${dims.palette}, captured as a ${dims.cameraAngle}`;

  const res = await fetch(EDGE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-cy-token": IMG_TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt,
      size: "landscape",
    }),
  });

  const data = await res.json();
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`Image API failed for ${item.slug}: ${data?.error || res.status}`);
  }

  const rawBuffer = Buffer.from(data.b64_json, "base64");
  const compressed = await compressUnder100KB(rawBuffer, outPath);

  const filtered = usedList.filter((u) => u.slug !== item.slug);
  filtered.push({
    slug: item.slug,
    subject: dims.subject,
    action: dims.action,
    setting: dims.setting,
    lighting: dims.lighting,
    palette: dims.palette,
    cameraAngle: dims.cameraAngle,
    prompt,
    bytes: compressed.bytes,
    width: compressed.width,
    height: compressed.height,
    model: data.model || "gpt-image-1",
  });
  saveUsedPrompts(filtered);

  return { skipped: false, outPath, ...compressed };
}

// CLI execution: node scripts/generate-image.mjs --slugs slug1,slug2
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const argIdx = process.argv.indexOf("--slugs");
  if (argIdx === -1 || !process.argv[argIdx + 1]) {
    console.error("Usage: node scripts/generate-image.mjs --slugs slug1,slug2");
    process.exit(1);
  }
  const targetSlugs = process.argv[argIdx + 1].split(",").map((s) => s.trim()).filter(Boolean);
  const planLines = fs.readFileSync(SEO_PLAN_PATH, "utf8").trim().split("\n").filter(Boolean);
  const planMap = new Map(planLines.map((l) => {
    const obj = JSON.parse(l);
    return [obj.slug, obj];
  }));

  for (let i = 0; i < targetSlugs.length; i++) {
    const slug = targetSlugs[i];
    const item = planMap.get(slug) || {
      slug,
      title: slug.replace(/-/g, " "),
      type: "informational",
      uniqueVisualBrief: `Realistic custom curtains and drapery sewing scene for ${slug.replace(/-/g, " ")}`,
    };
    const result = await generateArticleImage(item, item.id || i);
    console.log(
      `[img] ${slug}: ${result.bytes} bytes (${Math.round(result.bytes / 1024)} KB) ${result.skipped ? "(cached)" : "(generated)"}`
    );
  }
}
