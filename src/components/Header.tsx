import Link from "next/link";

const NAV_LINKS = [
  { href: "/#calculator", label: "Yardage Calculator" },
  { href: "/guides/", label: "DIY Guides" },
  { href: "/reviews/", label: "Hardware Reviews" },
  { href: "/affiliate-disclosure/", label: "Disclosure" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#e4ddd1]/90 bg-white/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cysage text-white font-display font-extrabold text-lg shadow-xs">
            CY
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-cyink">
            Curtain<span className="text-cysage">Yardage</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6 text-sm font-semibold text-stone-700">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-cysage transition">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/#calculator"
            data-magnetic
            className="btn btn-sage shine !px-4 !py-2 text-xs sm:text-sm"
          >
            Calculate Yards
          </Link>
        </div>
      </div>
    </header>
  );
}
