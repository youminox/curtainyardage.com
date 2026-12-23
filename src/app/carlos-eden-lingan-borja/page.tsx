import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { OWNER_LOCATION, OWNER_NAME, SITE_NAME, SITE_URL } from "@/lib/content";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Site Owner & Publisher",
  description:
    "Meet Carlos Eden Lingan Borja (Charlie Lingan), founder, legal owner, and editorial director of CurtainYardage.com. Official E-E-A-T ownership profile, business background, and direct contact.",
  alternates: { canonical: CANONICAL_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of CurtainYardage.com",
    description:
      "Verified ownership, editorial transparency, business trajectory, and direct contact information for CurtainYardage.com.",
    url: CANONICAL_URL,
    type: "profile",
  },
};

export default function CarlosEdenLinganBorjaPage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: CANONICAL_URL,
    name: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of CurtainYardage.com",
    description:
      "Official ownership and publisher profile for CurtainYardage.com, owned and directed by Carlos Eden Lingan Borja (Charlie Lingan).",
    inLanguage: "en-US",
    mainEntity: {
      "@type": "Person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: "Founder, Legal Owner & Editorial Director",
      worksFor: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />
      <Header />

      {/* Layout Variant 3: Light Tailored Editorial Hero + Bento Grid */}
      <main>
        <section className="border-b border-[#e4ddd1] bg-gradient-to-b from-cycream via-cycream to-white py-12 sm:py-16">
          <div className="wrap">
            <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs text-stone-500">
              <Link href="/" className="hover:text-cysage transition">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-cyink">Official Site Owner</span>
            </nav>

            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center rounded-full border border-cysage/30 bg-cysagesoft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cysagedeep">
                  Publisher Identity · Google E-E-A-T
                </span>
                <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-cyink sm:text-5xl">
                  CARLOS EDEN LINGAN BORJA
                </h1>
                <p className="mt-4 text-base leading-relaxed text-stone-700 sm:text-lg">
                  <strong>curtainyardage.com</strong> is owned and published by{" "}
                  <strong className="text-cyink">
                    CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
                  </strong>
                  , founder, legal owner, and editorial director responsible for the accuracy of our
                  drapery calculators, measurement standards, and independent buying guidance.
                </p>
              </div>

              <div className="lg:col-span-4">
                <div className="rounded-2xl border border-[#e4ddd1] bg-white p-5 shadow-xs">
                  <p className="text-xs font-bold uppercase tracking-wider text-cysage">
                    Verified Publisher Record
                  </p>
                  <dl className="mt-3 space-y-1.5 text-sm text-stone-700">
                    <div className="flex justify-between gap-2">
                      <dt className="text-stone-500">Domain:</dt>
                      <dd className="font-semibold text-cyink">curtainyardage.com</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-stone-500">Legal Owner:</dt>
                      <dd className="font-semibold text-cyink">{OWNER_NAME}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-stone-500">Base:</dt>
                      <dd className="font-semibold text-cyink">{OWNER_LOCATION}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Modular Bento Content */}
        <section className="wrap py-12 sm:py-16 space-y-8">
          {/* Row 1: Niche Purpose */}
          <div className="grid gap-6 lg:grid-cols-12">
            <article className="spot rounded-3xl border border-[#e4ddd1] bg-white p-7 sm:p-9 lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-wider text-cysage">
                Why CurtainYardage.com Exists
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-cyink sm:text-3xl">
                Taking the guesswork out of US curtain fabric yardage and drapery costs
              </h2>
              <div className="mt-4 space-y-4 text-[0.98rem] leading-relaxed text-stone-700">
                <p>
                  Ordering too little drapery fabric ruins a custom window project when dye lots sell
                  out, while over-ordering specialty linen or velvet easily wastes hundreds of
                  dollars. Yet most online fabric charts skip the real variables that change final
                  cut lengths: rod span width, fullness ratios (1.5x to 2.5x), double-turned bottom
                  hems, header buckram allowances, and vertical pattern-repeat waste.
                </p>
                <p>
                  <strong>{SITE_NAME}</strong> was built to give US homeowners, renters, and DIY
                  sewists a transparent calculation engine alongside plain-English sewing and
                  hardware guides. From comparing unlined panels against 3-pass blackout lining to
                  evaluating heavy-duty curtain rods, quiet-glide rings, and pleater tapes, our goal
                  is to help readers plan accurately, shop confidently, and save both time and money.
                </p>
              </div>
            </article>

            <div className="flex flex-col justify-between rounded-3xl border border-[#e4ddd1] bg-cysagesoft p-7 lg:col-span-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-cysagedeep">
                  Core Editorial Commitments
                </p>
                <ul className="mt-4 space-y-3 text-sm text-cyink">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cysage" />
                    <span>
                      Transparent US imperial math (54&quot; bolts, inches, yards, and realistic hem
                      buffers).
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cysage" />
                    <span>
                      Clear alignment with <strong>Google E-E-A-T</strong>,{" "}
                      <strong>Google AdSense</strong>, and the{" "}
                      <strong>Amazon Associates Operating Agreement</strong>.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cysage" />
                    <span>
                      Independent reviews with disclosed affiliate links and zero pay-for-placement.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-cysage/20">
                <Link href="/#calculator" className="btn btn-sage w-full text-sm">
                  Open Yardage Calculator
                </Link>
              </div>
            </div>
          </div>

          {/* Row 2: Business Trajectory Credential Banner */}
          <section className="rounded-3xl border border-[#1f313e] bg-cyink p-7 text-white sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <span className="inline-flex rounded-full bg-cygold/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cygold">
                  Entrepreneurial Credential
                </span>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Business Trajectory &amp; Brand Building
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  Beyond digital publishing, Charlie Lingan is a digital entrepreneur and builder of
                  established consumer and commercial brands—bringing practical supply-chain,
                  product-evaluation, and customer-first discipline to every guide published on{" "}
                  {SITE_NAME}.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="font-display text-lg font-extrabold text-cygold">You Minox</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                    Established direct-to-consumer personal care brand built with strong digital
                    positioning and customer focus.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="font-display text-lg font-extrabold text-cygold">Venzzio</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                    Commercial product venture developed around practical design, quality control,
                    and e-commerce execution.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="font-display text-lg font-extrabold text-cygold">Proflimsa</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                    Business initiative centered on professional cleaning solutions and operational
                    reliability.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Row 3: Official Website Reference (Single Dofollow Link) + Direct Contact */}
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-[#e4ddd1] bg-cycream p-7 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-wider text-cyterra">
                Official Portfolio &amp; Publishing Hub
              </p>
              <h2 className="mt-2 font-display text-xl font-extrabold text-cyink sm:text-2xl">
                Connect with the publisher&apos;s broader digital work
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-700">
                CurtainYardage.com is part of an independent network of practical calculators and
                consumer research sites overseen directly by Carlos Eden Lingan Borja. Readers,
                partners, and reviewers who want to verify his background, ongoing web projects, and
                editorial philosophy can visit{" "}
                <a
                  href="https://charlielingan.com"
                  target="_blank"
                  rel="noopener"
                  className="font-bold text-cysagedeep underline decoration-cygold decoration-2 underline-offset-4 transition hover:text-cyink"
                >
                  charlielingan.com
                </a>{" "}
                for his central personal profile and latest publishing initiatives.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold text-cysage">
                <Link href="/affiliate-disclosure/" className="underline underline-offset-4 hover:text-cyink">
                  Affiliate Disclosure
                </Link>
                <Link href="/privacy-policy/" className="underline underline-offset-4 hover:text-cyink">
                  Privacy Policy
                </Link>
                <Link href="/legal-notice/" className="underline underline-offset-4 hover:text-cyink">
                  Legal Notice
                </Link>
              </div>
            </article>

            <article className="rounded-3xl border border-[#e4ddd1] bg-white p-7 sm:p-8 shadow-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-cysage">
                Direct Official Contact
              </p>
              <h2 className="mt-2 font-display text-xl font-extrabold text-cyink sm:text-2xl">
                Questions, editorial corrections, or commercial inquiries
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-700">
                Whether you spotted a formula detail we should refine, want to suggest a new drapery
                fabric or hardware guide, or have a legal, privacy, or partnership inquiry regarding{" "}
                <strong>curtainyardage.com</strong>, you can reach the owner directly via email:
              </p>
              <div className="mt-5">
                <a
                  href="mailto:info@charlielingan.com"
                  className="btn btn-gold w-full sm:w-auto text-sm"
                >
                  info@charlielingan.com
                </a>
              </div>
              <p className="mt-4 text-xs text-stone-500">
                Direct editorial &amp; ownership desk — <strong>{OWNER_NAME}</strong> ({OWNER_LOCATION})
              </p>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
