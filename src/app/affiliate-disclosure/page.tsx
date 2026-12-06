import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: "Amazon Associates affiliate disclosure for CurtainYardage.com.",
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <>
      <Header />
      <main className="wrap py-12 max-w-3xl">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-cyink">
          Amazon Affiliate Disclosure
        </h1>
        <p className="mt-2 text-xs text-stone-500">Last updated: December 2026</p>

        <div className="mt-6 space-y-5 text-sm text-stone-700 leading-relaxed">
          <div className="rounded-2xl border-2 border-cygold/60 bg-cycream p-5 font-semibold text-cyink">
            As an Amazon Associate I earn from qualifying purchases.
          </div>
          <p>
            <strong>curtainyardage.com</strong> (owned by <strong>{OWNER_NAME}</strong>, domiciled in{" "}
            <strong>{OWNER_LOCATION}</strong>, contact: <strong>{OWNER_EMAIL}</strong>) participates in the Amazon Services LLC Associates Program and the Amazon EU Associates Programme, affiliate advertising programs designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com (tracking ID{" "}
            <code>curtainyardage-20</code>) and Amazon.es (tracking ID{" "}
            <code>curtainyardage-21</code>).
          </p>
          <p>
            Clicking our Amazon product links does not increase the price you pay. Commissions help support our free Curtain Yardage &amp; Cost Calculator and in-depth DIY drapery guides.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
