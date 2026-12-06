#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const raw = fs.readFileSync(PLAN_PATH, "utf8").trim().split("\n").filter(Boolean);
const items = raw.map((l) => JSON.parse(l));

const trans = items.filter((i) => i.type === "transactional");
const info = items.filter((i) => i.type === "informational");

const errors = [];

if (items.length !== 400) errors.push(`Total items = ${items.length}, expected 400`);
if (trans.length !== 100) errors.push(`Transactional = ${trans.length}, expected 100`);
if (info.length !== 300) errors.push(`Informational = ${info.length}, expected 300`);

const slugSet = new Set();
const kwSet = new Set();
const transSlugs = new Set(trans.map((t) => t.slug));

for (const item of items) {
  if (slugSet.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugSet.add(item.slug);

  const normKw = item.primaryKeyword.toLowerCase().trim();
  if (kwSet.has(normKw)) errors.push(`Duplicate primaryKeyword: ${normKw}`);
  kwSet.add(normKw);

  if (!transSlugs.has(item.targetTransactionalSlug)) {
    errors.push(`Invalid targetTransactionalSlug (${item.targetTransactionalSlug}) on ${item.slug}`);
  }

  if (item.type === "informational") {
    if (/^(best|top \d+)\b/i.test(item.title) || /\breview\b/i.test(item.title)) {
      errors.push(`Informational title has commercial intent: "${item.title}" (${item.slug})`);
    }
  }
}

if (errors.length > 0) {
  console.error("SEO PLAN VALIDATION FAILED:\n" + errors.join("\n"));
  process.exit(1);
}

console.log(`SEO PLAN VALIDATED SUCCESSFULLY: ${items.length} total (${trans.length} transactional, ${info.length} informational), 0 duplicate slugs, 0 duplicate keywords, 0 funnel/intent collisions.`);
