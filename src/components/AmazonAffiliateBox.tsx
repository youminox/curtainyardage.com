"use client";

import { useEffect, useState } from "react";
import {
  AmazonProductRecommendation,
  AmazonStoreRegion,
  buildAmazonUrl,
  detectUserAmazonRegion,
} from "@/lib/amazon";

interface AmazonAffiliateBoxProps {
  variant: "inline" | "showcase" | "sidebar";
  sectionTitle?: string;
  sectionSubtitle?: string;
  products: [
    AmazonProductRecommendation,
    AmazonProductRecommendation,
    AmazonProductRecommendation,
  ];
}

function CategoryIcon({
  type,
}: {
  type: AmazonProductRecommendation["categoryType"];
}) {
  const baseClass =
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cysagesoft text-cysage border border-cysage/20";
  if (type === "rod") {
    return (
      <div className={baseClass}>
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M6 7v10m12-10v10M2 7h2m16 0h2" />
        </svg>
      </div>
    );
  }
  if (type === "lining" || type === "fabric") {
    return (
      <div className={baseClass}>
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 4h16v16H4zM4 9h16M9 4v16" />
        </svg>
      </div>
    );
  }
  if (type === "rings" || type === "pleat") {
    return (
      <div className={baseClass}>
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="12" cy="9" r="5" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 14v7m-3-3l3 3 3-3" />
        </svg>
      </div>
    );
  }
  return (
    <div className={baseClass}>
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M6 18L18 6" />
      </svg>
    </div>
  );
}

export default function AmazonAffiliateBox({
  variant,
  sectionTitle,
  sectionSubtitle,
  products,
}: AmazonAffiliateBoxProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const primary = products[0];
  const storeName = region === "ES" ? "Amazon.es" : "Amazon.com";

  if (variant === "inline") {
    const url = buildAmazonUrl(primary, region);
    return (
      <aside
        aria-label="Recommended Amazon Drapery Supply"
        className="my-8 rounded-2xl border-2 border-cygold/60 bg-gradient-to-br from-[#fffdf9] via-[#faf7f2] to-[#f4ece0] p-5 sm:p-6 shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cygold/20 px-3 py-1 text-xs font-extrabold text-cyink border border-cygold/40">
            {primary.badge}
          </span>
          <div className="inline-flex items-center gap-1 rounded-full bg-white border border-stone-200 px-2.5 py-0.5 text-[11px] font-bold text-stone-600">
            <span>Store:</span>
            <button
              type="button"
              onClick={() => setRegion("US")}
              className={`px-1.5 py-0.5 rounded-full transition cursor-pointer ${
                region === "US" ? "bg-cygold text-cyink font-extrabold" : "hover:text-cyink"
              }`}
              title="Amazon USA (curtainyardage-20)"
            >
              🇺🇸 US
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => setRegion("ES")}
              className={`px-1.5 py-0.5 rounded-full transition cursor-pointer ${
                region === "ES" ? "bg-cygold text-cyink font-extrabold" : "hover:text-cyink"
              }`}
              title="Amazon Spain (curtainyardage-21)"
            >
              🇪🇸 ES
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <CategoryIcon type={primary.categoryType} />
            <div>
              <h3 className="font-display text-lg font-extrabold text-cyink leading-snug">
                {primary.title}
              </h3>
              <p className="mt-1 text-sm text-stone-600 leading-relaxed">{primary.subtitle}</p>
              <ul className="mt-2.5 space-y-1 text-xs text-stone-700">
                {primary.features.slice(0, 2).map((f) => (
                  <li key={f} className="flex items-start gap-1.5">
                    <span className="text-cysage font-bold">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="sm:shrink-0">
            <a
              href={url}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="btn btn-gold shine w-full sm:w-auto text-sm whitespace-nowrap"
            >
              <span>{primary.ctaLabel}</span>
              <span className="text-[11px] opacity-80">({storeName})</span>
            </a>
          </div>
        </div>
      </aside>
    );
  }

  if (variant === "sidebar") {
    return (
      <div className="rounded-2xl border border-[#e4ddd1] bg-cycream p-5 shadow-xs">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-extrabold uppercase tracking-wider text-cysage">
            {sectionTitle || "Project Essentials"}
          </span>
          <button
            type="button"
            onClick={() => setRegion(region === "US" ? "ES" : "US")}
            className="text-[11px] font-bold text-stone-600 underline cursor-pointer"
          >
            {region === "US" ? "🇺🇸 Amazon.com" : "🇪🇸 Amazon.es"}
          </button>
        </div>
        <div className="space-y-3">
          {products.map((p) => (
            <a
              key={p.id}
              href={buildAmazonUrl(p, region)}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="block rounded-xl border border-[#e4ddd1] bg-white p-3.5 transition hover:border-cygold hover:shadow-sm"
            >
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-cyterra">
                {p.badge}
              </span>
              <p className="mt-0.5 font-display text-sm font-bold text-cyink leading-snug">
                {p.title}
              </p>
              <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-cysage">
                Check on {storeName} →
              </span>
            </a>
          ))}
        </div>
      </div>
    );
  }

  // SHOWCASE VARIANT (3-card grid)
  return (
    <section
      aria-label={sectionTitle || "Recommended Curtain Supplies on Amazon"}
      className="my-10 rounded-3xl border border-[#e4ddd1] bg-cycream p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-cysage">
            Curated Amazon Picks
          </span>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-cyink">
            {sectionTitle || "Recommended Hardware & Sewing Supplies"}
          </h2>
          {sectionSubtitle && (
            <p className="mt-1.5 text-sm text-stone-600 max-w-2xl">{sectionSubtitle}</p>
          )}
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-stone-200 px-3 py-1 text-xs font-bold text-stone-700">
          <span>Amazon Store:</span>
          <button
            type="button"
            onClick={() => setRegion("US")}
            className={`px-2 py-0.5 rounded-full cursor-pointer ${
              region === "US" ? "bg-cygold text-cyink font-extrabold" : ""
            }`}
          >
            🇺🇸 US
          </button>
          <button
            type="button"
            onClick={() => setRegion("ES")}
            className={`px-2 py-0.5 rounded-full cursor-pointer ${
              region === "ES" ? "bg-cygold text-cyink font-extrabold" : ""
            }`}
          >
            🇪🇸 ES
          </button>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {products.map((p) => (
          <div
            key={p.id}
            className="spot flex flex-col justify-between rounded-2xl border border-[#e4ddd1] bg-white p-5 shadow-xs transition hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <CategoryIcon type={p.categoryType} />
                <span className="rounded-full bg-cysagesoft px-2.5 py-1 text-[11px] font-bold text-cysage">
                  {p.badge}
                </span>
              </div>
              <h3 className="font-display text-base font-extrabold text-cyink leading-snug">
                {p.title}
              </h3>
              <p className="mt-2 text-xs text-stone-600 leading-relaxed">{p.subtitle}</p>
              <ul className="mt-3 space-y-1.5 text-xs text-stone-700">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-1.5">
                    <span className="text-cysage font-bold">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={buildAmazonUrl(p, region)}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="btn btn-gold shine mt-5 w-full text-xs"
            >
              {p.ctaLabel} ({storeName})
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
