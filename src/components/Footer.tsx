import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[#e4ddd1] bg-cyink text-white">
      <div className="wrap py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cysage text-white font-display font-extrabold text-lg">
                CY
              </span>
              <span className="font-display text-xl font-extrabold">
                Curtain<span className="text-cygold">Yardage</span>.com
              </span>
            </Link>
            <p className="mt-3 max-w-md text-xs text-white/70 leading-relaxed">
              Independent US DIY drapery resource helping homeowners calculate exact curtain fabric yardage, pattern-repeat allowances, blackout lining costs, and select reliable rods, rings, and sewing supplies.
            </p>
            <p className="mt-3 text-[11px] text-white/55">
              As an Amazon Associate I earn from qualifying purchases.
            </p>
          </div>

          <div>
            <p className="font-display text-sm font-extrabold text-cygold">Resources</p>
            <ul className="mt-3 space-y-2 text-xs text-white/75">
              <li><Link href="/#calculator" className="hover:text-white">Yardage &amp; Cost Calculator</Link></li>
              <li><Link href="/guides/" className="hover:text-white">Informational DIY Guides</Link></li>
              <li><Link href="/reviews/" className="hover:text-white">Hardware &amp; Fabric Reviews</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-extrabold text-cygold">Legal &amp; Policies</p>
            <ul className="mt-3 space-y-2 text-xs text-white/75">
              <li><Link href="/privacy-policy/" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service/" className="hover:text-white">Terms of Service</Link></li>
              <li><Link href="/affiliate-disclosure/" className="hover:text-white">Amazon Affiliate Disclosure</Link></li>
              <li><Link href="/legal-notice/" className="hover:text-white">Legal Notice &amp; Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-white/55">
          <p>
            © {new Date().getFullYear()} curtainyardage.com · This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-cygold underline underline-offset-4 transition hover:text-white"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            . · Lima, Peru · info@charlielingan.com
          </p>
          <p>100% English US Custom Drapery Guide</p>
        </div>
      </div>
    </footer>
  );
}
