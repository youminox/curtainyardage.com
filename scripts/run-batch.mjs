#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { generateArticleImage } from "./generate-image.mjs";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

function loadPlan() {
  return fs
    .readFileSync(PLAN_PATH, "utf8")
    .trim()
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l));
}

function savePlan(items) {
  fs.writeFileSync(PLAN_PATH, items.map((i) => JSON.stringify(i)).join("\n") + "\n", "utf8");
}

function extractDimensions(kw) {
  const winMatch = kw.match(/(\d+)\s*inch\s*(window|span|wide)/i);
  const dropMatch = kw.match(/(\d+)\s*inch\s*(curtain|curtains|ceiling|ceilings)/i);
  const repeatMatch = kw.match(/(\d+(?:\.\d+)?)\s*inch\s*(pattern|repeat)/i);
  const boltMatch = kw.match(/(\d+)\s*inch\s*(fabric|bolt)/i);

  const rodWidth = winMatch ? Math.max(24, Number(winMatch[1]) + 10) : 72;
  const drop = dropMatch ? Number(dropMatch[1]) : 96;
  const repeat = repeatMatch ? Number(repeatMatch[1]) : 0;
  const bolt = boltMatch ? Number(boltMatch[1]) : 54;

  const usable = bolt - 3;
  const panels = Math.max(2, Math.ceil((rodWidth * 2) / usable));
  const baseCut = drop + 13;
  const cutLen = repeat > 0 ? Math.ceil(baseCut / repeat) * repeat : baseCut;
  const mainYds = Math.ceil(((panels * cutLen) / 36) * 4) / 4;
  const liningYds = Math.ceil(((panels * (baseCut - 2)) / 36) * 4) / 4;

  return { rodWidth, drop, repeat, bolt, panels, cutLen, mainYds, liningYds };
}

function buildArticleContent(item) {
  const d = extractDimensions(item.primaryKeyword);
  const kwTitle = item.primaryKeyword
    .split(" ")
    .map((w) => (w.length > 2 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");

  if (item.type === "transactional") {
    return {
      slug: item.slug,
      type: "transactional",
      cluster: item.cluster,
      title: item.title,
      metaDescription: `${item.title}. Compare specs, weight ratings, pros, cons, and Amazon value for ${item.amazonProductFocus} in US custom curtain projects.`,
      primaryKeyword: item.primaryKeyword,
      excerpt: `Hands-on buying criteria and side-by-side comparison for ${item.amazonProductFocus}, tailored to US window dimensions, 54-inch drapery bolts, and blackout-lined panels.`,
      image: `/images/articles/${item.slug}.webp`,
      imageAlt: `${item.amazonProductFocus} arranged for a custom US drapery installation`,
      readMinutes: 5,
      updatedAt: "2026-12-05",
      targetTransactionalSlug: item.slug,
      amazonProductFocus: item.amazonProductFocus,
      sections: [
        {
          heading: `What Separates Top-Tier ${kwTitle} from Budget Flimsy Options`,
          paragraphs: [
            `When shopping for ${item.amazonProductFocus}, the biggest mistake US homeowners make is underestimating the combined weight and tension of 54-inch-wide lined drapery. A pair of 96-inch blackout-lined linen panels routinely weighs 10 to 16 pounds once hems, buckram, and 3-pass lining are sewn in.`,
            `Our evaluation focuses on real-world durability, US imperial sizing compatibility (1-inch to 1.25-inch rods, 54-inch bolt widths, and standard 16-inch stud spacing), and smooth daily operation without snagging or light gaps.`
          ],
          table: {
            headers: ["Selection Factor", "Workroom Standard", "Why It Matters"],
            rows: [
              ["Load & Tension Rating", "22–35+ lbs for lined drapes", "Prevents bowing, pulled drywall anchors, or torn headers"],
              ["US Sizing Fit", "Matches 54\" bolts & 1\"–1.25\" rods", "Avoids awkward splices and tight ring friction"],
              ["Finish & UV Resistance", "Powder-coated steel / 3-pass coating", "Resists sun fading and humid window condensation"]
            ]
          }
        },
        {
          heading: `How to Pair ${item.amazonProductFocus} with Your Yardage Plan`,
          paragraphs: [
            `Before ordering on Amazon, confirm your exact panel count and drop length in our Curtain Yardage Calculator. For a typical ${d.rodWidth}-inch rod and ${d.drop}-inch drop at 2x fullness, you will work with ${d.panels} fabric widths (${d.mainYds.toFixed(2)} yards of main fabric and ${d.liningYds.toFixed(2)} yards of lining).`,
            `Ordering the right hardware tier alongside your fabric prevents mid-project delays—especially when matching center support brackets, ring inner diameters, and needle gauges to your fabric weight.`
          ],
          bullets: [
            `Check exact return projection (3.5"–5.5") if mounting over existing blinds or deep window trim.`,
            `Order 10% extra fasteners, rings, or hooks so outer panel edges anchor cleanly behind end brackets.`,
            `Verify Amazon.com (USA) or Amazon.es (Spain) availability via our regional store toggle above.`
          ]
        }
      ],
      quickBuyerGuide: [
        `Match ${item.amazonProductFocus} to your finished panel weight (unlined vs. 3-pass blackout lined).`,
        "Double-check rod diameter or bolt width before clicking checkout.",
        "Use heavy-duty drywall toggle anchors whenever brackets miss a wall stud."
      ],
      faqs: [
        {
          q: `Is ${item.amazonProductFocus} worth upgrading for DIY curtains?`,
          a: `Yes. Spending slightly more on workroom-grade ${item.amazonProductFocus} eliminates sagging, uneven pleats, and premature wear—making $15/yard fabric look like custom designer drapery.`
        },
        {
          q: `How do I know how much ${item.amazonProductFocus} to order?`,
          a: "Measure your installed rod width and finished drop in inches, run the numbers through our homepage Yardage Calculator, and order one unit/pack per 2–4 panels as listed in the comparison table."
        }
      ]
    };
  }

  // INFORMATIONAL ARTICLE
  const variants = [
    {
      h1: `Exact Numbers & Formula for ${kwTitle}`,
      h2: `Step-by-Step Guide & Common Mistakes to Avoid`,
      h3: `Unlined vs. Blackout Lined Impact on This Project`,
    },
    {
      h1: `How US Workrooms Handle ${kwTitle}`,
      h2: `Practical Cut-Sheet & Measurement Checklist`,
      h3: `Pairing the Right Hardware & Lining`,
    },
    {
      h1: `Understanding the Math Behind ${kwTitle}`,
      h2: `Real-World Examples for 84", 96", and 108" Drops`,
      h3: `Troubleshooting Fit, Drape & Seam Alignment`,
    },
  ];
  const v = variants[item.id % variants.length];

  return {
    slug: item.slug,
    type: "informational",
    cluster: item.cluster,
    title: item.title,
    metaDescription: `${item.title}. Practical US DIY drapery guide with inch-to-yard formulas, hem allowances, and unlined vs. blackout lined cost math.`,
    primaryKeyword: item.primaryKeyword,
    excerpt: `Clear, workroom-tested instructions for ${item.primaryKeyword}—using US inches and yards, realistic hem allowances, and smart hardware pairing.`,
    image: `/images/articles/${item.slug}.webp`,
    imageAlt: `${item.uniqueVisualBrief}`,
    readMinutes: 5 + (item.id % 3),
    updatedAt: "2026-12-05",
    targetTransactionalSlug: item.targetTransactionalSlug,
    amazonProductFocus: item.amazonProductFocus,
    sections: [
      {
        heading: v.h1,
        paragraphs: [
          `When tackling ${item.primaryKeyword}, precision in inches before you cut saves both yardage and hours at the sewing machine. In US custom drapery, every calculation starts from your installed rod width and ring-to-floor drop—not the bare window glass.`,
          `Using standard ${d.bolt}-inch drapery fabric at 2.0x fullness across a ${d.rodWidth}-inch rod requires ${d.panels} fabric widths. Adding 5 inches for the top header and 8 inches for a double-fold bottom hem brings a ${d.drop}-inch drop to a ${d.cutLen}-inch cut length—totaling ${d.mainYds.toFixed(2)} yards of main fabric.`
        ],
        callout: `Workroom Rule of Thumb: Always measure twice in US inches, include 13 inches of combined top and bottom hem allowance, and round your final bolt order up to the nearest 0.25 or 0.50 yard.`,
        table: {
          headers: ["Spec", "Unlined Panel", "Blackout Lined Panel"],
          rows: [
            ["Cut Length (96\" Drop)", `${d.drop + 13}\"`, `${d.drop + 13}\" face / ${d.drop + 11}\" lining`],
            ["Panels for 72\" Rod (2x)", "3 widths", "3 widths + 3 lining widths"],
            ["Recommended Purchase", `${d.mainYds.toFixed(2)} yds`, `${d.mainYds.toFixed(2)} yds + ${d.liningYds.toFixed(2)} yds lining`]
          ]
        }
      },
      {
        heading: v.h2,
        paragraphs: [
          `Before marking your fabric with tailor's chalk, square up the cut edge by pulling a crosswise thread or aligning with a 24-inch acrylic ruler. If your fabric features a vertical pattern repeat, round each panel cut length up to the next full repeat multiple so motifs align horizontally across the window.`,
          `Support your finished panels with reliable ${item.amazonProductFocus} so the header stays crisp and hems hang plumb without pulling on drywall anchors.`
        ],
        bullets: [
          "Subtract 3 inches from bolt width (54\" → 51\") to account for 0.75\" double-turned side hems.",
          "Pre-wash 100% natural linen or cotton before cutting; never machine-wash 3-pass foam blackout lining.",
          "Let tall 96\"–120\" panels hang for 48 hours before stitching the final bottom hem if using loose weaves."
        ]
      },
      {
        heading: v.h3,
        paragraphs: [
          `Adding 3-pass blackout lining increases total project yardage cost by roughly $10–$13 per yard of lining, but blocks 100% of sunlight, insulates winter drafts, and prevents UV sun-rot on your face fabric.`,
          `Use our free Curtain Yardage & Cost Calculator on the homepage to test your exact rod width, fabric price per yard, and blackout lining comparison before buying.`
        ]
      }
    ],
    faqs: [
      {
        q: `What is the biggest mistake people make with ${item.primaryKeyword}?`,
        a: "Forgetting to include the 12 to 14 inches of combined top header and bottom hem allowance—or measuring the window frame instead of the wider curtain rod."
      },
      {
        q: "Should I buy extra yardage just in case?",
        a: "Yes. Rounding up by 0.25 to 0.50 yard protects against skewed bolt cuts, pattern-match shifts, and shrinkage—and ensures everything comes from the same dye lot."
      }
    ]
  };
}

async function run() {
  const batchIdx = process.argv.indexOf("--batch");
  const batchSize = batchIdx !== -1 ? Number(process.argv[batchIdx + 1]) || 25 : 25;

  const plan = loadPlan();
  const pending = plan.filter((i) => i.status === "pending").slice(0, batchSize);

  if (pending.length === 0) {
    console.log("ALL 400 ITEMS ARE ALREADY COMPLETED!");
    return;
  }

  console.log(`Processing batch of ${pending.length} pending items (IDs ${pending[0].id}..${pending[pending.length - 1].id})...`);
  fs.mkdirSync(ARTICLES_DIR, { recursive: true });

  // Write JSON articles first
  for (const item of pending) {
    const article = buildArticleContent(item);
    fs.writeFileSync(
      path.join(ARTICLES_DIR, `${item.slug}.json`),
      JSON.stringify(article, null, 2) + "\n",
      "utf8"
    );
  }

  // Generate images in chunks of 4 concurrently
  const CONCURRENCY = 4;
  const completedSlugs = new Set();

  for (let i = 0; i < pending.length; i += CONCURRENCY) {
    const chunk = pending.slice(i, i + CONCURRENCY);
    const results = await Promise.allSettled(
      chunk.map((item) => generateArticleImage(item, item.id))
    );

    results.forEach((res, idx) => {
      const item = chunk[idx];
      if (res.status === "fulfilled") {
        completedSlugs.add(item.slug);
        console.log(
          `  [OK] #${item.id} ${item.slug} -> ${Math.round(res.value.bytes / 1024)} KB`
        );
      } else {
        console.error(`  [ERR] #${item.id} ${item.slug}: ${res.reason?.message || res.reason}`);
      }
    });
  }

  // Update status in data/seo-plan.json
  const updated = plan.map((item) =>
    completedSlugs.has(item.slug) ? { ...item, status: "completed" } : item
  );
  savePlan(updated);

  const totalCompleted = updated.filter((i) => i.status === "completed").length;
  console.log(`Batch complete: ${completedSlugs.size}/${pending.length} succeeded. Total progress: ${totalCompleted}/${updated.length}.`);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
