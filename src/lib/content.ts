import fs from "node:fs";
import path from "node:path";

export const SITE_NAME = "CurtainYardage.com";
export const SITE_URL = "https://curtainyardage.com";
export const OWNER_NAME = "CARLOS EDEN LINGAN BORJA";
export const OWNER_LOCATION = "Lima, Peru";
export const OWNER_EMAIL = "info@charlielingan.com";

export interface SeoPlanItem {
  id: number;
  type: "transactional" | "informational";
  cluster: string;
  slug: string;
  primaryKeyword: string;
  searchIntentSummary: string;
  title: string;
  targetTransactionalSlug: string;
  amazonProductFocus: string;
  uniqueVisualBrief: string;
  status: "pending" | "completed";
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  bullets?: string[];
  callout?: string;
}

export interface ArticleFaq {
  q: string;
  a: string;
}

export interface ArticleData {
  slug: string;
  type: "transactional" | "informational";
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  readMinutes: number;
  updatedAt: string;
  targetTransactionalSlug: string;
  amazonProductFocus: string;
  sections: ArticleSection[];
  quickBuyerGuide?: string[];
  faqs: ArticleFaq[];
}

export const CLUSTER_LABELS: Record<string, { name: string; desc: string }> = {
  "yardage-measurements": {
    name: "Yardage & Window Measurements",
    desc: "Exact rod width, drop length, hem allowances, and fabric bolt math.",
  },
  "pleat-fullness": {
    name: "Pleat Styles & Fullness",
    desc: "Pinch pleat, grommet, rod pocket, ripple fold, and fullness multipliers.",
  },
  "blackout-lining": {
    name: "Blackout & Thermal Linings",
    desc: "3-pass blackout, cotton sateen, interlining, and unlined vs. lined cost math.",
  },
  "fabrics-patterns": {
    name: "Drapery Fabrics & Pattern Matching",
    desc: "Linen, velvet, cotton, vertical pattern repeats, and railroading.",
  },
  "rods-hardware": {
    name: "Curtain Rods & Tracks",
    desc: "Heavy-duty spans, wrap-around blackout rods, double rods, and ceiling tracks.",
  },
  "rings-hooks-tapes": {
    name: "Rings, Clips, Hooks & Tapes",
    desc: "Quiet-glide rings, 4-prong pleater hooks, buckram, and grommet kits.",
  },
  "diy-sewing": {
    name: "DIY Sewing & Hemming",
    desc: "Blind hems, mitered corners, drapery weights, shears, and sewing machines.",
  },
  "window-room-guides": {
    name: "Window Types & Room Guides",
    desc: "Bay windows, sliding patio doors, tall ceilings, bedrooms, and nurseries.",
  },
  "cost-budgeting": {
    name: "Curtain Cost & Budgeting",
    desc: "DIY vs. custom workroom pricing, fabric cost per window, and lining ROI.",
  },
};

const DATA_DIR = path.join(process.cwd(), "data");
const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

export function loadSeoPlan(): SeoPlanItem[] {
  const planPath = path.join(DATA_DIR, "seo-plan.json");
  if (!fs.existsSync(planPath)) return [];
  const raw = fs.readFileSync(planPath, "utf8").trim();
  if (!raw) return [];
  if (raw.startsWith("[")) {
    return JSON.parse(raw) as SeoPlanItem[];
  }
  return raw
    .split("\n")
    .filter((l) => l.trim().length > 0)
    .map((line) => JSON.parse(line) as SeoPlanItem);
}

export function getAllArticleSlugs(): string[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""));
}

export function getArticleBySlug(slug: string): ArticleData | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as ArticleData;
  } catch {
    return null;
  }
}

export function getAllArticles(): ArticleData[] {
  return getAllArticleSlugs()
    .map((s) => getArticleBySlug(s))
    .filter((a): a is ArticleData => a !== null);
}

export function getSiblingArticles(
  cluster: string,
  excludeSlug: string,
  limit = 3
): ArticleData[] {
  return getAllArticles()
    .filter((a) => a.cluster === cluster && a.slug !== excludeSlug)
    .slice(0, limit);
}

export const organizationLd = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#org`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  email: OWNER_EMAIL,
  founder: {
    "@type": "Person",
    name: OWNER_NAME,
  },
};
