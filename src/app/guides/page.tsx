import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CLUSTER_LABELS, SITE_URL, getAllArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "DIY Curtain Sewing & Yardage Guides",
  description:
    "Step-by-step US DIY drapery guides covering curtain yardage math, fullness ratios, pattern matching, blackout lining, and sewing techniques.",
  alternates: { canonical: `${SITE_URL}/guides/` },
};

export default function GuidesIndexPage() {
  const guides = getAllArticles().filter((a) => a.type === "informational");

  return (
    <>
      <Header />
      <main className="wrap py-10 sm:py-14">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-extrabold uppercase tracking-wider text-cysage">
            Informational Library
          </span>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-cyink">
            DIY Curtain Yardage &amp; Sewing Guides
          </h1>
          <p className="mt-3 text-base text-stone-600">
            Educational walkthroughs, measurement formulas, hem allowances, and troubleshooting for custom US window treatments.
          </p>
        </div>

        {Object.entries(CLUSTER_LABELS).map(([clusterId, meta]) => {
          const items = guides.filter((g) => g.cluster === clusterId);
          if (items.length === 0) return null;
          return (
            <section key={clusterId} id={clusterId} className="mb-12">
              <h2 className="font-display text-2xl font-extrabold text-cyink mb-2">
                {meta.name}
              </h2>
              <p className="text-sm text-stone-600 mb-5">{meta.desc}</p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((a) => (
                  <Link
                    key={a.slug}
                    href={`/${a.slug}/`}
                    className="spot rounded-2xl border border-[#e4ddd1] bg-cycream/40 p-5 hover:border-cysage transition"
                  >
                    <h3 className="font-display text-base font-extrabold text-cyink leading-snug">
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
