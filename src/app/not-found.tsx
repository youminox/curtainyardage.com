import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="wrap py-20 text-center">
        <p className="text-xs font-extrabold uppercase tracking-wider text-cysage">404</p>
        <h1 className="mt-2 font-display text-4xl font-extrabold text-cyink">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm text-stone-600 max-w-md mx-auto">
          The guide or page you requested could not be found. Return to our free Curtain Yardage &amp; Cost Calculator or browse all DIY guides.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className="btn btn-sage text-sm">
            Back to Calculator
          </Link>
          <Link href="/guides/" className="btn border border-[#dfd7c8] bg-white px-5 py-3 text-sm font-bold text-cyink">
            Browse Guides
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
