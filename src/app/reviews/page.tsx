import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CLUSTER_LABELS, SITE_URL, getAllArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Curtain Hardware, Lining & Sewing Supply Reviews",
  description:
    "Unbiased buying guides and Amazon comparisons for curtain rods, blackout linings, rings, pleat tapes, and drapery sewing tools.",
  alternates: { canonical: `${SITE_URL}/reviews/` },
};

export default function ReviewsIndexPage() {
  const reviews = getAllArticles().filter((a) => a.type === "transactional");

  return (
    <>
      <Header />
      <main className="wrap py-10 sm:py-14">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-extrabold uppercase tracking-wider text-cyterra">
            Buying Guides &amp; Comparisons
          </span>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-cyink">
            Curtain Hardware, Lining &amp; Sewing Reviews
          </h1>
          <p className="mt-3 text-base text-stone-600">
            Side-by-side product comparisons, pros and cons, and workroom buying checklists for your custom curtain project.
          </p>
        </div>

        {Object.entries(CLUSTER_LABELS).map(([clusterId, meta]) => {
          const items = reviews.filter((r) => r.cluster === clusterId);
          if (items.length === 0) return null;
          return (
            <section key={clusterId} className="mb-12">
              <h2 className="font-display text-2xl font-extrabold text-cyink mb-2">
                {meta.name}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((a) => (
                  <Link
                    key={a.slug}
                    href={`/${a.slug}/`}
                    className="spot rounded-2xl border border-[#e4ddd1] bg-cycream/50 p-5 hover:border-cygold transition"
                  >
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-cyterra">
                      Buyer&apos;s Guide
                    </span>
                    <h3 className="mt-1 font-display text-base font-extrabold text-cyink leading-snug">
                      {a.title}
                    </h3>
                    <p className="mt-2 text-xs text-stone-600 line-clamp-2">{a.excerpt}</p>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </main>
      <Footer />
    </>
  );
}
