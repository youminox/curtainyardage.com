import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for CurtainYardage.com.",
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <>
      <Header />
      <main className="wrap py-12 max-w-3xl">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-cyink">
          Terms of Service
        </h1>
        <p className="mt-2 text-xs text-stone-500">Last updated: December 2026</p>

        <div className="mt-6 space-y-5 text-sm text-stone-700 leading-relaxed">
          <p>
            By accessing <strong>curtainyardage.com</strong>, owned by{" "}
            <strong>{OWNER_NAME}</strong> (domiciled in <strong>{OWNER_LOCATION}</strong>,{" "}
            <strong>{OWNER_EMAIL}</strong>), you agree to these Terms of Service.
          </p>
          <h2 className="font-display text-xl font-extrabold text-cyink pt-2">
            1. Informational &amp; Estimation Purpose
          </h2>
          <p>
            All yardage estimates, hem allowances, pattern-repeat calculations, and DIY sewing guides are provided for educational and planning purposes. Always verify your exact window measurements, fabric bolt width, and manufacturer shrinkage notes before cutting fabric.
          </p>
          <h2 className="font-display text-xl font-extrabold text-cyink pt-2">
            2. Intellectual Property
          </h2>
          <p>
            All original text, calculator logic, layout, and custom imagery on curtainyardage.com belong to {OWNER_NAME}. Reproduction or automated scraping without written permission is prohibited.
          </p>
          <h2 className="font-display text-xl font-extrabold text-cyink pt-2">
            3. Third-Party Links
          </h2>
          <p>
            We link to third-party retailers such as Amazon.com and Amazon.es. Product prices, stock, and return policies are governed solely by those merchants.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
