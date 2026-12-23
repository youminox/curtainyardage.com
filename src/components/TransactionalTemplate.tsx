import Link from "next/link";
import Image from "next/image";
import Header from "./Header";
import Footer from "./Footer";
import ReadingProgress from "./ReadingProgress";
import Breadcrumbs, { JsonLd } from "./Breadcrumbs";
import AmazonAffiliateBox from "./AmazonAffiliateBox";
import AdSlot from "./AdSlot";
import { getProductsForArticle } from "@/lib/amazon";
import {
  ArticleData,
  CLUSTER_LABELS,
  SITE_URL,
  getSiblingArticles,
} from "@/lib/content";

export default function TransactionalTemplate({ article }: { article: ArticleData }) {
  const products = getProductsForArticle(
    article.amazonProductFocus,
    article.cluster,
    article.slug
  );
  const siblings = getSiblingArticles(article.cluster, article.slug, 3);
  const clusterMeta = CLUSTER_LABELS[article.cluster] || {
    name: "Drapery Hardware & Supplies",
    desc: "",
  };
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Reviews & Buying Guides", item: `${SITE_URL}/reviews/` },
          { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
        ],
      },
      {
        "@type": "Article",
        headline: article.title,
        description: article.metaDescription,
        image: `${SITE_URL}${article.image}`,
        dateModified: article.updatedAt,
        author: { "@type": "Person", name: "Carlos Eden Lingan Borja" },
        publisher: { "@id": `${SITE_URL}/#org` },
        mainEntityOfPage: canonicalUrl,
      },
      {
        "@type": "ItemList",
        name: article.title,
        itemListElement: products.map((p, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Product",
            name: p.title,
            description: p.subtitle,
          },
        })),
      },
      ...(article.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: article.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <ReadingProgress />
      <Header />

      <main className="wrap py-8 sm:py-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Buying Guides & Reviews", href: "/reviews/" },
            { label: clusterMeta.name },
          ]}
        />

        {/* Commercial Hero */}
        <div className="grid gap-8 lg:grid-cols-12 items-center rounded-3xl border border-[#e4ddd1] bg-cycream p-6 sm:p-10">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cygold/20 px-3 py-1 text-xs font-extrabold text-cyink border border-cygold/40">
              Buyer&apos;s Guide &amp; Comparison · Updated {article.updatedAt}
            </span>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-cyink">
              {article.title}
            </h1>
            <p className="mt-3 text-base text-stone-700 leading-relaxed">
              {article.excerpt}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a href="#top-picks" className="btn btn-gold shine text-sm">
                Jump to Top Amazon Picks ↓
              </a>
              <Link href="/#calculator" className="btn btn-sage text-sm">
                Open Yardage Calculator
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#dfd7c8] bg-white shadow-md">
              <Image
                src={article.image}
                alt={article.imageAlt}
                width={800}
                height={450}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Top Picks Showcase */}
        <div id="top-picks">
          <AmazonAffiliateBox
            variant="showcase"
            sectionTitle="Top Rated Amazon Picks for This Project"
            sectionSubtitle="Automatically routes to Amazon.com (USA) or Amazon.es (Spain) with verified affiliate tracking."
            products={products}
          />
        </div>

        <AdSlot format="horizontal" slotId="transactional-top" />

        {/* Comparison Table */}
        <section className="my-10 rounded-3xl border border-[#e4ddd1] bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="font-display text-2xl font-extrabold text-cyink mb-4">
            Quick Side-by-Side Comparison
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b-2 border-[#e4ddd1] text-xs uppercase tracking-wider text-stone-500">
                  <th className="py-3 pr-4">Pick</th>
                  <th className="py-3 px-4">Best For</th>
                  <th className="py-3 px-4">Key Advantage</th>
                  <th className="py-3 pl-4 text-right">Tier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#efe9df]">
                {products.map((p) => (
                  <tr key={p.id}>
                    <td className="py-3.5 pr-4 font-bold text-cyink">{p.title}</td>
                    <td className="py-3.5 px-4 text-xs font-semibold text-cysage">
                      {p.bestFor || p.badge}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-stone-600">
                      {p.features[0]}
                    </td>
                    <td className="py-3.5 pl-4 text-right font-extrabold text-cyink">
                      {p.priceTier || "$$"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Pros & Cons Cards */}
        <section className="my-10 grid gap-6 md:grid-cols-3">
          {products.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl border border-[#e4ddd1] bg-cycream/50 p-5"
            >
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-cyterra">
                {p.badge}
              </span>
              <h3 className="mt-1 font-display text-base font-extrabold text-cyink">
                {p.title}
              </h3>
              <div className="mt-3 space-y-2 text-xs">
                <div>
                  <p className="font-bold text-cysage">Pros</p>
                  <ul className="mt-1 space-y-1 text-stone-700">
                    {(p.pros || p.features.slice(0, 2)).map((item) => (
                      <li key={item}>+ {item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-bold text-cyterra">Cons</p>
                  <ul className="mt-1 space-y-1 text-stone-600">
                    {(p.cons || ["Verify exact rod/window measurements before ordering"]).map(
                      (item) => (
                        <li key={item}>– {item}</li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Editorial Buyer's Guide & Sections */}
        <div className="grid gap-10 lg:grid-cols-12">
          <article className="lg:col-span-8 space-y-8">
            {article.sections.map((sec, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="font-display text-2xl font-extrabold text-cyink">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-stone-700 leading-relaxed">
                    {p}
                  </p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-stone-700">
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                )}
                {sec.table && (
                  <div className="overflow-x-auto rounded-2xl border border-[#e4ddd1]">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-cycream">
                        <tr>
                          {sec.table.headers.map((h) => (
                            <th key={h} className="px-4 py-3 font-bold text-cyink">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#efe9df]">
                        {sec.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="px-4 py-2.5 text-stone-700">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {idx === 0 && (
                  <AmazonAffiliateBox variant="inline" products={products} />
                )}
              </section>
            ))}

            {article.quickBuyerGuide && article.quickBuyerGuide.length > 0 && (
              <section className="rounded-2xl border border-cysage/30 bg-cysagesoft/50 p-6">
                <h2 className="font-display text-xl font-extrabold text-cyink">
                  Quick Buyer&apos;s Checklist
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-stone-700">
                  {article.quickBuyerGuide.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-bold text-cysage">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {article.faqs.length > 0 && (
              <section className="space-y-4 pt-4 border-t border-[#e4ddd1]">
                <h2 className="font-display text-2xl font-extrabold text-cyink">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {article.faqs.map((faq, idx) => (
                    <details
                      key={idx}
                      className="rounded-2xl border border-[#e4ddd1] bg-cycream/40 p-4"
                    >
                      <summary className="cursor-pointer font-display text-sm font-bold text-cyink">
                        {faq.q}
                      </summary>
                      <p className="mt-2 text-sm text-stone-700 leading-relaxed">
                        {faq.a}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}
          </article>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="sticky top-22 space-y-6">
              <AmazonAffiliateBox
                variant="sidebar"
                sectionTitle="Top Hardware & Supplies"
                products={products}
              />

              <div className="rounded-2xl border border-[#e4ddd1] bg-cyink p-5 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-cygold">
                  Free Yardage Tool
                </p>
                <h3 className="mt-1 font-display text-lg font-extrabold">
                  Estimate Your Exact Curtain Fabric &amp; Lining Cost
                </h3>
                <p className="mt-2 text-xs text-white/75">
                  Factor in 54&quot; fabric width, 2x fullness, hems, and vertical pattern repeats in seconds.
                </p>
                <Link href="/#calculator" className="btn btn-gold mt-4 w-full text-xs">
                  Launch Calculator →
                </Link>
              </div>

              {siblings.length > 0 && (
                <div className="rounded-2xl border border-[#e4ddd1] bg-white p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-cysage mb-3">
                    Related in {clusterMeta.name}
                  </p>
                  <ul className="space-y-2.5 text-xs font-semibold">
                    {siblings.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/${s.slug}/`}
                          className="text-cyink hover:text-cysage transition"
                        >
                          {s.title} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <AdSlot format="rectangle" slotId="transactional-sidebar" />
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
}
