#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const IMG_DIR = path.join(ROOT, "public", "images", "articles");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const AMAZON_TS = path.join(ROOT, "src", "lib", "amazon.ts");

const plan = fs
  .readFileSync(PLAN_PATH, "utf8")
  .trim()
  .split("\n")
  .filter(Boolean)
  .map((l) => JSON.parse(l));

const completed = plan.filter((i) => i.status === "completed");
const pending = plan.filter((i) => i.status === "pending");

let oversizedImages = 0;
let missingImages = 0;
let missingArticles = 0;

for (const item of completed) {
  const artPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
  const imgPath = path.join(IMG_DIR, `${item.slug}.webp`);
  if (!fs.existsSync(artPath)) missingArticles++;
  if (!fs.existsSync(imgPath)) {
    missingImages++;
  } else {
    const size = fs.statSync(imgPath).size;
    if (size >= 100 * 1024) {
      oversizedImages++;
      console.error(`Oversized image (>=100KB): ${item.slug}.webp (${size} bytes)`);
    }
  }
}

const amazonCode = fs.readFileSync(AMAZON_TS, "utf8");
const hasUSTag = amazonCode.includes("curtainyardage-20");
const hasESTag = amazonCode.includes("curtainyardage-21");

console.log(`=== SITE AUDIT ===`);
console.log(`SEO Plan: ${completed.length} completed / ${pending.length} pending (${plan.length} total)`);
console.log(`Missing article JSONs: ${missingArticles}`);
console.log(`Missing WebP images: ${missingImages}`);
console.log(`Oversized WebP images (>=100KB): ${oversizedImages}`);
console.log(`Amazon Tags wired: US(curtainyardage-20)=${hasUSTag}, ES(curtainyardage-21)=${hasESTag}`);

if (missingArticles > 0 || missingImages > 0 || oversizedImages > 0 || !hasUSTag || !hasESTag) {
  process.exit(1);
}
