import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Legal Notice & Contact",
  description: "Legal ownership and contact information for CurtainYardage.com.",
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <>
      <Header />
      <main className="wrap py-12 max-w-3xl">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-cyink">
          Legal Notice &amp; Contact
        </h1>

        <div className="mt-6 rounded-2xl border border-[#e4ddd1] bg-cycream p-6 space-y-3 text-sm text-stone-700">
          <p><strong>Website Domain:</strong> curtainyardage.com</p>
          <p><strong>Owner / Publisher:</strong> {OWNER_NAME}</p>
          <p><strong>Domicile:</strong> {OWNER_LOCATION}</p>
          <p>
            <strong>Contact Email:</strong>{" "}
            <a href={`mailto:${OWNER_EMAIL}`} className="text-cysage underline font-semibold">
              {OWNER_EMAIL}
            </a>
          </p>
          <p>
            <strong>Editorial Scope:</strong> Independent US DIY curtain yardage estimation, pattern-matching math, blackout lining comparisons, and drapery hardware reviews.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
