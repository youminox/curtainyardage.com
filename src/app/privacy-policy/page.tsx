import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for CurtainYardage.com.",
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="wrap py-12 max-w-3xl">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-cyink">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-stone-500">Last updated: December 2026</p>

        <div className="mt-6 space-y-5 text-sm text-stone-700 leading-relaxed">
          <p>
            <strong>curtainyardage.com</strong> is owned and operated by{" "}
            <strong>{OWNER_NAME}</strong>, domiciled in <strong>{OWNER_LOCATION}</strong>,
            contact email: <strong>{OWNER_EMAIL}</strong>.
          </p>
          <h2 className="font-display text-xl font-extrabold text-cyink pt-2">
            1. Information We Collect
          </h2>
          <p>
            Our Curtain Yardage &amp; Cost Calculator runs locally in your browser. If you use our optional online AI Drapery Chat Assistant, your chat messages and an anonymous browser visitor identifier are stored securely in our Supabase database to provide answers and improve support quality.
          </p>
          <h2 className="font-display text-xl font-extrabold text-cyink pt-2">
            2. Cookies, Advertising &amp; Analytics
          </h2>
          <p>
            curtainyardage.com uses Google AdSense and standard analytics to fund free DIY drapery tools. Third-party vendors, including Google, use cookies to serve ads based on prior visits to this or other websites. You may opt out of personalized advertising via Google Ads Settings.
          </p>
          <h2 className="font-display text-xl font-extrabold text-cyink pt-2">
            3. Affiliate Links
          </h2>
          <p>
            When you click outbound Amazon product links on curtainyardage.com, Amazon may place cookies to attribute qualifying purchases under our Amazon Associates tracking IDs.
          </p>
          <h2 className="font-display text-xl font-extrabold text-cyink pt-2">
            4. Contact &amp; Data Rights
          </h2>
          <p>
            To request deletion of chat session data or ask privacy questions, email{" "}
            <a href={`mailto:${OWNER_EMAIL}`} className="text-cysage underline">
              {OWNER_EMAIL}
            </a>
            .
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
