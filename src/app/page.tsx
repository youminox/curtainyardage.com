import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CurtainCalculator from "@/components/CurtainCalculator";
import SplitHeading from "@/components/SplitHeading";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import AdSlot from "@/components/AdSlot";
import { JsonLd } from "@/components/Breadcrumbs";
import { CATALOG } from "@/lib/amazon";
import {
  CLUSTER_LABELS,
  SITE_URL,
  getAllArticles,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Curtain Yardage Calculator & Custom Drapery Cost Guide (USA)",
  description:
    "Free US curtain yardage & cost calculator: estimate fabric yards, hem allowances, pattern repeat extra, and compare unlined vs. blackout lined drapery costs.",
  alternates: { canonical: `${SITE_URL}/` },
};

const HOME_FAQS = [
  {
    q: "How many yards of fabric do I need for 2 curtain panels?",
    a: "For two standard 84-inch to 96-inch floor-length panels made from 54-inch wide fabric (with 13 inches of combined top header and bottom hem allowance), you typically need 6 to 6.5 yards of solid fabric—or 7 to 8 yards if matching a 13.5-inch or 27-inch vertical pattern repeat.",
  },
  {
    q: "How much extra fabric do I add for pattern repeat?",
    a: "Divide your cut length (finished length + top header + bottom hem) by the vertical pattern repeat in inches, then round UP to the next whole repeat. Multiply that rounded cut length by the number of panels and divide by 36 to get total yards.",
  },
  {
    q: "What fullness ratio should I use for custom curtains?",
    a: "Use 1.5x fullness for tailored modern panels or budget linen, 2.0x fullness for classic everyday pinch pleats or grommets, and 2.5x to 3.0x fullness for sheer curtains and luxury formal drapery.",
  },
  {
    q: "Is blackout lining worth the extra yardage cost?",
    a: "Yes for bedrooms, nurseries, and sunny south- or west-facing windows. 3-pass blackout lining typically adds $8 to $14 per yard, blocks 100% of light, reduces HVAC heat gain, and protects expensive face fabric from UV fading.",
  },
];

export default function HomePage() {
  const articles = getAllArticles();
  const infoArticles = articles.filter((a) => a.type === "informational").slice(0, 6);
  const transArticles = articles.filter((a) => a.type === "transactional").slice(0, 6);

  const homeLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "CurtainYardage.com Yardage & Cost Calculator",
        url: `${SITE_URL}/`,
        applicationCategory: "UtilityApplication",
        operatingSystem: "All",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "FAQPage",
        mainEntity: HOME_FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={homeLd} />
      <Header />

      <main>
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-b from-cycream via-white to-white pt-10 pb-12 sm:pt-16 sm:pb-16">
          <div className="wrap">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-cysage/25 bg-cysagesoft px-3.5 py-1 text-xs font-extrabold text-cysage">
                US Custom Drapery Guide · Inches, Yards &amp; Pattern Matching
              </span>
              <SplitHeading
                as="h1"
                text="Calculate Exact Curtain Yardage"
                accent={{ text: "& Project Cost", className: "text-cysage" }}
                className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-cyink"
              />
              <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed">
                Stop guessing at the fabric bolt. Estimate exact yards for 45&quot;, 54&quot;, or 108&quot; drapery fabric, factor in hems and pattern repeats, and compare{" "}
                <strong className="text-cyink">unlined vs. blackout lined</strong> costs in seconds.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a href="#calculator" data-magnetic className="btn btn-sage shine text-sm">
                  Launch Yardage Calculator ↓
                </a>
                <Link href="/reviews/" className="btn border border-[#dfd7c8] bg-white px-5 py-3 text-sm font-bold text-cyink hover:border-cysage">
                  Hardware &amp; Lining Reviews
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CORE CALCULATOR */}
        <section className="wrap -mt-2 pb-10">
          <CurtainCalculator />
        </section>

        <div className="wrap">
          <AdSlot format="horizontal" slotId="home-below-calc" />
        </div>

        {/* HOW THE MATH WORKS (4-STEP WORKFLOW) */}
        <section className="wrap py-12" data-reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-cysage">
                Workroom Formula
              </span>
              <h2 className="mt-1 font-display text-3xl font-extrabold text-cyink">
                4 Steps to Zero-Waste Custom Curtains
              </h2>
            </div>
            <Link href="/guides/" className="text-sm font-bold text-cysage hover:underline">
              Explore All DIY Guides →
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Measure Rod & Drop",
                desc: "Measure your installed rod width (usually 8–12\" wider than the window casing) and the drop from ring eyelet to floor.",
              },
              {
                step: "02",
                title: "Apply Fullness Ratio",
                desc: "Multiply rod width by 1.5x (tailored), 2.0x (classic pinch pleat), or 2.5x (lush drapery) and divide by usable fabric width.",
              },
              {
                step: "03",
                title: "Add Hems & Pattern Repeat",
                desc: "Add 4–6\" for top header buckram and 6–8\" for a double-fold bottom hem, then round up to your fabric's vertical repeat.",
              },
              {
                step: "04",
                title: "Compare Lining & Hardware",
                desc: "Weigh unlined vs. 3-pass blackout lining cost and pair with a 1-inch heavy-duty rod and quiet-glide rings.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="spot rounded-2xl border border-[#e4ddd1] bg-cycream/60 p-6"
              >
                <span className="font-display text-2xl font-extrabold text-cygold">
                  {item.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-extrabold text-cyink">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-stone-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* AMAZON HARDWARE & LINING SHOWCASE */}
        <section className="wrap" data-reveal>
          <AmazonAffiliateBox
            variant="showcase"
            sectionTitle="Essential Rods, Blackout Linings & Sewing Gear"
            sectionSubtitle="Workroom-grade supplies we recommend for DIY custom curtains, with automatic US (amazon.com) and Spain (amazon.es) store routing."
            products={[
              CATALOG.UMBRA_TWILIGHT_ROD,
              CATALOG.ROCLON_BLACKOUT_LINING,
              CATALOG.PINCH_PLEAT_TAPE_KIT,
            ]}
          />
        </section>

        {/* TOPIC CLUSTERS */}
        <section className="wrap py-12" data-reveal>
          <span className="text-xs font-extrabold uppercase tracking-wider text-cysage">
            Topic Silos
          </span>
          <h2 className="mt-1 font-display text-3xl font-extrabold text-cyink mb-6">
            Browse by Drapery Topic
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(CLUSTER_LABELS).map(([key, meta]) => (
              <Link
                key={key}
                href={`/guides/#${key}`}
                className="spot rounded-2xl border border-[#e4ddd1] bg-white p-5 transition hover:border-cysage hover:shadow-sm"
              >
                <h3 className="font-display text-base font-extrabold text-cyink">
                  {meta.name}
                </h3>
                <p className="mt-1.5 text-xs text-stone-600 leading-relaxed">{meta.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* FEATURED GUIDES & REVIEWS (IF PUBLISHED) */}
        {(infoArticles.length > 0 || transArticles.length > 0) && (
          <section className="wrap py-10" data-reveal>
            <div className="grid gap-10 lg:grid-cols-2">
              {infoArticles.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display text-2xl font-extrabold text-cyink">
                      Latest DIY Sewing &amp; Yardage Guides
                    </h2>
                    <Link href="/guides/" className="text-xs font-bold text-cysage">
                      View all →
                    </Link>
                  </div>
                  <div className="space-y-3">
                    {infoArticles.map((a) => (
                      <Link
                        key={a.slug}
                        href={`/${a.slug}/`}
                        className="block rounded-2xl border border-[#e4ddd1] bg-cycream/40 p-4 hover:border-cysage transition"
                      >
                        <p className="font-display text-sm font-extrabold text-cyink">
                          {a.title}
                        </p>
                        <p className="mt-1 text-xs text-stone-600 line-clamp-2">{a.excerpt}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {transArticles.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display text-2xl font-extrabold text-cyink">
                      Top Hardware &amp; Fabric Buying Guides
                    </h2>
                    <Link href="/reviews/" className="text-xs font-bold text-cysage">
                      View all →
                    </Link>
                  </div>
                  <div className="space-y-3">
                    {transArticles.map((a) => (
                      <Link
                        key={a.slug}
                        href={`/${a.slug}/`}
                        className="block rounded-2xl border border-[#e4ddd1] bg-cycream/40 p-4 hover:border-cygold transition"
                      >
                        <p className="font-display text-sm font-extrabold text-cyink">
                          {a.title}
                        </p>
                        <p className="mt-1 text-xs text-stone-600 line-clamp-2">{a.excerpt}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* HOME FAQ */}
        <section className="wrap py-10" data-reveal>
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-cyink text-center mb-6">
              Curtain Yardage &amp; Sewing FAQs
            </h2>
            <div className="space-y-3">
              {HOME_FAQS.map((f) => (
                <details
                  key={f.q}
                  className="rounded-2xl border border-[#e4ddd1] bg-cycream/40 p-5"
                >
                  <summary className="cursor-pointer font-display text-sm font-bold text-cyink">
                    {f.q}
                  </summary>
                  <p className="mt-2 text-sm text-stone-700 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
