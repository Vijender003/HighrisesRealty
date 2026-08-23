import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { projects, markets } from "@/lib";
import { applyFilters } from "@/lib/filters";
import { sortProjects, EDITOR_PICKS } from "@/lib/derive";
import { FilterBar } from "@/components/projects/filter-bar";
import { ProjectCard, IntelligenceRow } from "@/components/shared/project-card";
import { Reveal } from "@/components/system/reveal";
import { FaqAccordion } from "@/components/shared/timeline-faq";

export const metadata: Metadata = {
  title: "Gurgaon Projects — Explore the Market",
  description:
    "Every significant residential and commercial address in Gurgaon — ranked, filtered and compared by budget, location, developer, configuration and status.",
};

const LISTING_FAQ = [
  { q: "How are projects ranked here?", a: "RECOMMENDED balances editorial judgement (Editor's Picks), market popularity and THE GURGAON SCORE. Every other sort is a single transparent metric — nothing is hidden." },
  { q: "What does the score on each card mean?", a: "A 0–100 judgement across location, connectivity, developer, amenities, value, density, investment and end use — weighted within each project's own price cohort." },
  { q: "Are prices negotiable or final?", a: "Listed figures are indicative starting prices from developer sheets. Availability changes daily; the desk confirms live numbers on request." },
  { q: "Can I compare more than two projects?", a: "Yes — pin up to four addresses via COMPARE on any card or project page, then open the comparison canvas." },
];

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const usp = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) if (typeof v === "string") usp.set(k, v);

  const isFiltered = ["q", "budget", "market", "dev", "config", "status"].some((k) => usp.get(k));
  const view = usp.get("view") === "list" ? "list" : "grid";

  let list = applyFilters(projects, usp);
  list = sortProjects(list, usp.get("sort") ?? "recommended");

  const picks = list.filter((p) => EDITOR_PICKS.includes(p.slug));
  const rest = list.filter((p) => !EDITOR_PICKS.includes(p.slug));

  return (
    <>
      <section className="container-x pb-12 pt-40 md:pt-52">
        <Reveal><p className="label-champagne mb-8">THE PORTFOLIO</p></Reveal>
        <h1 className="display-xl text-ivory">
          <span className="block">GURGAON</span>
          <span className="block italic text-stone">PROJECTS.</span>
        </h1>
        <Reveal delay={0.15}>
          <p className="mt-10 max-w-lg text-sm leading-relaxed text-stone md:text-base">
            Explore the city's most significant residential addresses — ordered with intent,
            never at random.
          </p>
        </Reveal>

        <Reveal delay={0.22}>
          <div className="mt-14 grid grid-cols-2 gap-x-6 border-y border-ivory/10 md:grid-cols-4">
            {[
              [`${projects.length}`, "TRACKED PROJECTS"],
              [`${markets.length}`, "ACTIVE MICRO-MARKETS"],
              ["₹1.1–24.5 CR", "PRICE UNIVERSE"],
              ["UPDATED AUG 2026", "LAST VERIFIED"],
            ].map(([v, l], i) => (
              <div key={l} className={`py-6 ${i > 0 ? "md:border-l md:border-ivory/10 md:pl-6" : ""}`}>
                <p className="font-display text-lg leading-tight text-ivory num-tabular md:text-xl">{v}</p>
                <p className="mt-1.5 text-[9px] uppercase tracking-[0.2em] text-graphite">{l}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <Suspense fallback={<div className="h-[52px] border-b border-ivory/10 skeleton-line" />}>
        <FilterBar total={list.length} />
      </Suspense>

      <section className="container-x py-16 md:py-20">
        {!isFiltered && (
          <>
            <div className="mb-12 flex items-baseline justify-between border-b border-ivory/15 pb-4">
              <h2 className="label-champagne">TIER 01 · EDITOR'S PICKS</h2>
              <p className="hidden label md:block">EXCEPTIONAL, IN OUR JUDGEMENT</p>
            </div>
            <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12 md:gap-y-8">
              {view === "grid"
                ? picks.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)
                : picks.map((p) => <IntelligenceRow key={`p-${p.slug}`} project={p} />)}
            </div>
            <div className="mb-12 mt-28 flex items-baseline justify-between border-b border-ivory/15 pb-4">
              <h2 className="label-champagne">TIER 02 · COMPLETE INVENTORY</h2>
              <p className="hidden label md:block">RANKED BY RECOMMENDED LOGIC</p>
            </div>
            <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12 md:gap-y-8">
              {view === "grid"
                ? rest.map((p, i) => <ProjectCard key={p.slug} project={p} index={i + 2} />)
                : (
                  <div className="md:col-span-12 border-t border-ivory/10">
                    {rest.map((p) => <IntelligenceRow key={`r-${p.slug}`} project={p} />)}
                  </div>
                )}
            </div>
          </>
        )}

        {isFiltered && (
          <>
            {view === "grid" ? (
              <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12 md:gap-y-8">
                {list.map((p, i) => (
                  <ProjectCard key={p.slug} project={p} index={i} />
                ))}
              </div>
            ) : (
              <div className="border-t border-ivory/10">
                {list.map((p) => (
                  <IntelligenceRow key={p.slug} project={p} />
                ))}
              </div>
            )}
            {!list.length && (
              <div className="py-24 text-center">
                <p className="font-display text-5xl leading-tight text-ivory md:text-6xl">
                  NOTHING HERE.
                  <br />
                  <span className="italic text-stone">YET.</span>
                </p>
                <p className="mx-auto mt-6 max-w-sm text-sm leading-relaxed text-stone">
                  Try widening your budget or exploring a nearby corridor — Gurgaon rewards flexibility.
                </p>
                <Link href="/projects" data-cursor="" className="mt-10 inline-flex border border-champagne px-8 py-4 text-[10px] uppercase tracking-[0.24em] text-champagne transition-colors hover:bg-champagne hover:text-obsidian">
                  CLEAR FILTERS
                </Link>
              </div>
            )}
          </>
        )}
      </section>

      <section className="border-t border-ivory/10 py-20">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal><p className="label-champagne mb-8">MARKET CONTEXT</p></Reveal>
            <h2 className="display-md text-ivory"><span className="block">READING THE</span><span className="block italic text-stone">CITY.</span></h2>
            <p className="mt-8 max-w-sm text-[13px] leading-relaxed text-stone">
              RELATED SEARCHES
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Luxury apartments Gurgaon", "New launch Sector 79", "Ready to move GCX", "Golf Course Road resale", "Under ₹2 CR New Gurgaon"].map((s) => (
                <Link key={s} href={`/projects?q=${encodeURIComponent(s.split(" ")[0])}`} data-cursor="" className="rounded-[4px] border border-ivory/12 px-4 py-2 text-[9px] uppercase tracking-[0.16em] text-stone transition-colors hover:border-champagne hover:text-champagne">
                  {s}
                </Link>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal delay={0.1}>
              <p className="max-w-2xl font-display text-2xl leading-snug text-ivory/90">
                Gurgaon is eight micro-markets wearing one name. Golf Course Road trades like an
                established global district; Dwarka Expressway behaves like an emerging one;
                Sohna Road simply gets on with the business of housing the city.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-stone">
                The right question is rarely which project is best, but which corridor matches
                your horizon. End users should weight daily life — schools, commute, noise.
                Investors should weight supply pipelines and absorption depth. Our location pages
                carry both stories in full.
              </p>
            </Reveal>
            <div className="mt-10 flex flex-wrap gap-3">
              {markets.slice(0, 4).map((m) => (
                <Link key={m.slug} href={`/locations/${m.slug}`} data-cursor="" className="group inline-flex items-center gap-3 border border-ivory/12 px-5 py-3.5 transition-colors hover:border-champagne">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-stone group-hover:text-champagne">{m.short}</span>
                  <span aria-hidden className="text-champagne">→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-ivory/10 bg-charcoal py-20">
        <div className="container-x">
          <h2 className="display-md mb-12 text-ivory"><span className="block">COMMON</span><span className="block italic text-stone">QUESTIONS.</span></h2>
          <FaqAccordion items={LISTING_FAQ} />
        </div>
      </section>
    </>
  );
}
