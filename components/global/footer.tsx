import Link from "next/link";
import { EnquiryButton } from "./enquiry-button";

const COLS: { head: string; links: { label: string; href: string }[] }[] = [
  {
    head: "DISCOVER",
    links: [
      { label: "PROJECTS", href: "/projects" },
      { label: "LOCATIONS", href: "/locations" },
      { label: "COMPARE", href: "/compare" },
      { label: "FIND YOUR ADDRESS", href: "/find" },
    ],
  },
  {
    head: "INTELLIGENCE",
    links: [
      { label: "THE GURGAON INDEX", href: "/#index" },
      { label: "INSIGHTS", href: "/insights" },
      { label: "DEVELOPERS", href: "/developers" },
      { label: "ABOUT", href: "/about" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-ivory/10 bg-obsidian pb-32 lg:pb-10">
      <div className="container-x pt-24 md:pt-36">
        <p className="label-champagne mb-8">THE CLOSING PAGE</p>
        <h2 className="display-xl text-ivory">
          <span className="block">KNOW</span>
          <span className="block">YOUR ADDRESS.</span>
        </h2>

        <div className="mt-16 grid gap-12 border-t border-ivory/10 pt-12 md:grid-cols-4 md:gap-8">
          {COLS.map((col) => (
            <nav key={col.head} aria-label={col.head}>
              <p className="label mb-6">{col.head}</p>
              <ul className="flex flex-col gap-3.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      data-cursor=""
                      className="text-[11px] uppercase tracking-[0.2em] text-stone transition-colors hover:text-champagne"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="flex flex-col gap-6">
            <div>
              <p className="label mb-6">CONTACT</p>
              <a href="tel:+919810000000" className="block text-sm text-stone transition-colors hover:text-ivory num-tabular">
                +91 98100 00000
              </a>
              <a
                href="mailto:desk@thegurgaon.in"
                className="mt-2 block text-sm text-stone transition-colors hover:text-ivory"
              >
                desk@thegurgaon.in
              </a>
            </div>
            <EnquiryButton />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/10 pt-8 text-[10px] leading-relaxed text-ash md:flex-row md:items-start md:justify-between">
          <p className="max-w-2xl">
            THE GURGAON REAL ESTATE is an independent research and discovery platform. Prices,
            availability and project information are illustrative in this demonstration build and must be
            verified against RERA filings and developer documents. We present DATA NOT AVAILABLE rather
            than inventing it.
          </p>
          <p className="shrink-0 tracking-[0.18em]">© 2026 THE GURGAON · GURGAON, REDEFINED.</p>
        </div>

        <div className="pointer-events-none mt-14 flex items-end justify-between gap-6 select-none" aria-hidden>
          <div className="overflow-hidden">
            <p className="font-display leading-[0.85] text-ivory/95" style={{ fontSize: "clamp(3.5rem, 13vw, 12.5rem)" }}>
              THE GURGAON
            </p>
            <p className="mt-3 text-[clamp(0.7rem,1.6vw,1.15rem)] uppercase tracking-mega text-stone">
              REAL ESTATE
            </p>
          </div>
          <span className="mb-4 hidden h-20 w-20 shrink-0 items-center justify-center border border-ivory/20 font-display text-2xl text-ivory md:flex">
            TG
          </span>
        </div>
      </div>
    </footer>
  );
}
