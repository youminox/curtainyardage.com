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
  getArticleBySlug,
  getSiblingArticles,
} from "@/lib/content";

export default function InformationalTemplate({ article }: { article: ArticleData }) {
  const products = getProductsForArticle(
    article.amazonProductFocus,
    article.cluster,
    article.slug
  );
  const siblings = getSiblingArticles(article.cluster, article.slug, 3);
  const targetTrans =
    article.targetTransactionalSlug &&
    article.targetTransactionalSlug !== article.slug
      ? getArticleBySlug(article.targetTransactionalSlug)
      : null;

  const clusterMeta = CLUSTER_LABELS[article.cluster] || {
    name: "DIY Curtain Guides",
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
          { "@type": "ListItem", position: 2, name: "DIY Guides", item: `${SITE_URL}/guides/` },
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
            { label: "DIY Guides", href: "/guides/" },
            { label: clusterMeta.name },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* MAIN ARTICLE */}
          <article className="lg:col-span-8">
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-cysage">
                <span className="rounded-full bg-cysagesoft px-3 py-1">
                  {clusterMeta.name}
                </span>
                <span className="text-stone-400">·</span>
                <span className="text-stone-500">{article.readMinutes} min read</span>
                <span className="text-stone-400">·</span>
                <span className="text-stone-500">Updated {article.updatedAt}</span>
              </div>

              <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-cyink">
                {article.title}
              </h1>

              <p className="mt-3 text-base sm:text-lg text-stone-600 leading-relaxed">
                {article.excerpt}
              </p>

              <div className="mt-6 overflow-hidden rounded-3xl border border-[#e4ddd1] bg-cycream shadow-sm">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  width={800}
                  height={450}
                  priority
                  className="h-auto w-full object-cover"
                />
              </div>
            </header>

            <AdSlot format="in-article" slotId="info-top" />

            <div className="space-y-8">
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
                  {sec.callout && (
                    <div className="rounded-2xl border-l-4 border-cysage bg-cysagesoft/60 p-4 text-sm text-cyink">
                      {sec.callout}
                    </div>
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

                  {idx === 1 && (
                    <AmazonAffiliateBox variant="inline" products={products} />
                  )}
                </section>
              ))}
            </div>

            {/* Pillar Interlinking Box */}
            {targetTrans && (
              <div className="my-10 rounded-2xl border-2 border-cysage/30 bg-cysagesoft/50 p-6">
                <p className="text-xs font-extrabold uppercase tracking-wider text-cysage">
                  Recommended Buying Guide
                </p>
                <h3 className="mt-1 font-display text-xl font-extrabold text-cyink">
                  Ready to Shop Supplies for This Project?
                </h3>
                <p className="mt-1.5 text-sm text-stone-700">
                  Compare top-rated rods, linings, and sewing hardware in our dedicated buyer&apos;s guide:
                </p>
                <Link
                  href={`/${targetTrans.slug}/`}
                  className="btn btn-sage mt-4 text-sm"
                >
                  Read: {targetTrans.title} →
                </Link>
              </div>
            )}

            {article.faqs.length > 0 && (
              <section className="my-10 space-y-4 border-t border-[#e4ddd1] pt-8">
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

          {/* STICKY SIDEBAR */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="sticky top-22 space-y-6">
              <div className="rounded-2xl border border-[#e4ddd1] bg-cyink p-5 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-cygold">
                  Interactive Tool
                </p>
                <h3 className="mt-1 font-display text-lg font-extrabold">
                  Run Your Exact Window Numbers
                </h3>
                <p className="mt-2 text-xs text-white/75">
                  Plug in your rod width, curtain drop, pattern repeat, and blackout lining cost.
                </p>
                <Link href="/#calculator" className="btn btn-gold mt-4 w-full text-xs">
                  Open Yardage Calculator →
                </Link>
              </div>

              <AmazonAffiliateBox
                variant="sidebar"
                sectionTitle="Supplies Mentioned"
                products={products}
              />

              {siblings.length > 0 && (
                <div className="rounded-2xl border border-[#e4ddd1] bg-white p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-cysage mb-3">
                    More in {clusterMeta.name}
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

              <AdSlot format="rectangle" slotId="info-sidebar" />
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
}
