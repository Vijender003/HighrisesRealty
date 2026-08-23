import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projectBySlug, projects, developerBySlug, marketBySlug } from "@/lib";
import { marketExtras, developerExtras } from "@/lib/extras";
import { costRows, faqsFor, alsoCompared, nearbyMarkets } from "@/lib/derive";
import { cr, inr, num } from "@/lib/utils";
import { Reveal, RevealLines } from "@/components/system/reveal";
import { ProjectActionBar, ProjectActionsRow } from "@/components/projects/project-actions";
import { ConfigPanels } from "@/components/projects/config-tabs";
import { AmenityIndex } from "@/components/projects/amenity-index";
import { ScoreRing, ScoreBars } from "@/components/shared/score";
import { LineChart } from "@/components/shared/charts";
import { Gallery } from "@/components/shared/gallery";
import { DocumentsDrawer } from "@/components/shared/documents";
import { ConstructionTimeline, FaqAccordion } from "@/components/shared/timeline-faq";
import { TrackProjectView } from "@/components/shared/track-view";
import { ProjectCard } from "@/components/shared/project-card";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return {};
  return {
    title: `${p.name}, ${p.sector} Gurgaon`,
    description: `${p.name} — ${p.sector}, Gurgaon. ${cr(p.startingCr, "+")} · ${p.status}. THE GURGAON SCORE ${p.score.total}/100. Prices, floor plans, location intelligence and our read.`,
  };
}

function amenityGroup(name: string): string {
  const n = name.toUpperCase();
  if (/POOL|FITNESS|SPA|YOGA/.test(n)) return "WELLNESS";
  if (/CLUB|LOUNGE|RESTAURANT|DINING/.test(n)) return "SOCIAL";
  if (/LANDSCAPE|SPORT|PARK|JOGGING|GOLF/.test(n)) return "OUTDOOR";
  if (/KIDS|SCHOOL|CRECHE/.test(n)) return "FAMILY";
  return "ESSENTIALS";
}

const GROUP_ORDER = ["WELLNESS", "SOCIAL", "OUTDOOR", "FAMILY", "ESSENTIALS"];

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();
  const dev = developerBySlug(p.developer)!;
  const market = marketBySlug(p.market)!;
  const extras = marketExtras[p.market];
  const devX = developerExtras[p.developer];
  const costs = costRows(p);
  const similar = [
    ...projects.filter((x) => x.slug !== p.slug && x.market === p.market),
    ...projects.filter((x) => x.slug !== p.slug && x.developer === p.developer),
    ...projects.filter((x) => x.slug !== p.slug),
  ]
    .filter((x, i, arr) => arr.findIndex((y) => y.slug === x.slug) === i)
    .slice(0, 4);
  const alsoCompare = alsoCompared(p.slug);
  const faqs = faqsFor(p);
  const relatedInsights = p.read.bestFor.includes("INVESTMENT") ? "is-dwarka-expressway-still-undervalued" : "gcr-vs-gcx";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    name: p.name,
    address: { "@type": "PostalAddress", addressLocality: "Gurugram", addressRegion: "Haryana", addressCountry: "IN" },
    numberOfAvailableAccommodationUnits: p.units,
    ...(p.rera ? { identifier: p.rera } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TrackProjectView slug={p.slug} />

      <header className="relative flex min-h-[92svh] flex-col justify-end overflow-hidden">
        <Image src={p.images[0]} alt={`${p.name}, ${p.sector}, Gurgaon`} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/25 to-obsidian" />
        <div className="container-x relative pb-16 pt-44">
          <Reveal>
            <p className="label-champagne mb-6">
              {p.sector} · GURGAON · {market.short}
            </p>
          </Reveal>
          <h1 className="display-xl text-ivory">
            <RevealLines lines={[p.name]} />
          </h1>
          <Reveal delay={0.25}>
            <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-4">
              <span className="font-display text-[clamp(1.9rem,3vw,3rem)] leading-none text-ivory num-tabular">{cr(p.startingCr, "+")}</span>
              <span className="label">STARTING PRICE</span>
              <span className="hidden h-px w-12 bg-ivory/25 md:block" aria-hidden />
              <span className="hidden text-sm text-stone md:block">
                {p.configs.map((c) => c.label).join(" · ")}
              </span>
            </div>
          </Reveal>
        </div>
      </header>

      <section className="border-y border-ivory/10 bg-charcoal">
        <div className="container-x grid grid-cols-2 gap-x-6 md:grid-cols-3 xl:grid-cols-6">
          {[
            [inr(p.psf), "BASE RATE / SQ.FT."],
            [p.configs[0].area, "AREA FROM"],
            [p.possession.replace("DELIVERY ", "").replace("READY · ", ""), "POSSESSION"],
            [dev.name, "DEVELOPER"],
            [`${p.score.total}/100`, "THE GURGAON SCORE"],
            [p.rera ?? "NOT AVAILABLE", "RERA · VERIFIED AUG 2026"],
          ].map(([v, l], i) => (
            <div key={l} className={`py-7 xl:pr-6 ${i > 0 ? "border-l border-ivory/10 pl-6" : ""}`}>
              <p className="truncate font-display text-lg text-ivory md:text-xl num-tabular" title={String(v)}>{v}</p>
              <p className="mt-1.5 text-[9px] uppercase tracking-[0.2em] text-graphite">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="overview" className="container-x grid gap-14 py-24 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal><p className="label-champagne mb-8">01 · OVERVIEW</p></Reveal>
          <h2 className="display-md text-ivory"><RevealLines lines={["THE", "ESSENTIALS."]} /></h2>
          <dl className="mt-12">
            {[
              ["PROJECT TYPE", p.type],
              ["STATUS", p.status],
              ["TOTAL UNITS", p.units],
              ["SITE AREA", p.siteArea],
              ["DENSITY", p.density],
              ["RERA ID", p.rera ?? "DATA NOT AVAILABLE"],
              ["LAST VERIFIED", p.verified],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-2 items-baseline border-t border-ivory/10 py-3.5 last:border-b">
                <dt className="label">{k}</dt>
                <dd className="text-right font-display text-lg leading-snug text-ivory num-tabular">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex flex-col gap-8 lg:col-span-6 lg:col-start-7">
          {p.description.map((para, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className={`leading-relaxed text-stone ${i === 0 ? "font-display text-2xl leading-snug text-ivory" : "text-[15px]"}`}>
                {para}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <ProjectActionsRow name={p.name} />

      <section className="container-x pb-4">
        <ProjectActionsRow name={p.name} />
      </section>

      <section id="score-section" className="mt-16 border-t border-ivory/10 bg-charcoal py-24 md:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal><p className="label-champagne mb-8">02 · JUDGEMENT</p></Reveal>
            <h2 className="display-md mb-12 text-ivory"><RevealLines lines={["THE GURGAON", "SCORE."]} /></h2>
            <ScoreBars parts={p.score.parts} />
            <Link href="/insights/reading-the-gurgaon-score" data-cursor="" className="mt-8 inline-flex items-center gap-3">
              <span className="text-[10px] uppercase tracking-[0.26em] text-champagne hover:text-bronze transition-colors">HOW WE SCORE →</span>
            </Link>
          </div>
          <div className="flex flex-col items-center justify-center gap-8 border border-ivory/10 p-10 lg:col-span-6 lg:col-start-7">
            <ScoreRing total={p.score.total} size={280} />
            <p className="label text-center">{p.sector} COHORT · EXPLAINABLE, NOT A GUARANTEE</p>
          </div>
        </div>
      </section>

      <section id="pricing" className="container-x grid gap-16 py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal><p className="label-champagne mb-8">03 · PRICING</p></Reveal>
          <h2 className="display-md text-ivory"><RevealLines lines={["THE", "NUMBERS."]} /></h2>
          <div className="mt-12">
            <p className="font-display text-[clamp(2.6rem,5vw,4.5rem)] leading-none text-champagne num-tabular">{cr(p.startingCr, "+")}</p>
            <p className="label mt-4">STARTING PRICE · UPDATED {p.verified}</p>
            <p className="mt-6 font-display text-xl text-ivory num-tabular">{inr(p.psf)}<span className="ml-2 align-middle text-[10px] uppercase tracking-[0.18em] text-graphite">INDICATIVE BASE RATE</span></p>
          </div>
          {costs && (
            <dl className="mt-10 border-t border-ivory/15">
              {costs.map((row, i) => (
                <div key={row.label} className={`grid grid-cols-2 items-baseline py-3 ${i === costs.length - 1 ? "border-t border-ivory/30" : "border-t border-ivory/10"}`}>
                  <dt className={`text-[9px] uppercase tracking-[0.18em] ${i === costs.length - 1 ? "text-champagne" : "label"}`}>{row.label}</dt>
                  <dd className={`text-right font-display num-tabular ${i === costs.length - 1 ? "text-lg text-champagne" : "text-base text-ivory"}`}>{row.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <div className="flex flex-col gap-10 lg:col-span-6 lg:col-start-7">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-ivory/20">
                <th className="pb-3 label">CONFIGURATION</th>
                <th className="pb-3 label">AREA</th>
                <th className="pb-3 text-right label">PRICE</th>
              </tr>
            </thead>
            <tbody>
              {p.configs.map((c) => (
                <tr key={c.label} className="border-b border-ivory/10">
                  <td className="py-4 font-display text-lg text-ivory">{c.label}</td>
                  <td className="py-4 text-[11px] uppercase tracking-[0.16em] text-stone num-tabular">{c.area}</td>
                  <td className="py-4 text-right font-display text-lg text-champagne num-tabular">{cr(c.priceCr, "+")}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <Reveal delay={0.08}>
            <div>
              <p className="label mb-3">PAYMENT PLAN</p>
              <p className="max-w-lg text-sm leading-relaxed text-stone">{p.paymentPlan}</p>
            </div>
          </Reveal>
          <Reveal delay={0.14}>
            <div>
              <p className="label mb-3">ADDITIONAL CHARGES</p>
              <p className="max-w-lg text-sm leading-relaxed text-stone">{p.charges}</p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div>
              <p className="label mb-6">PRICE HISTORY · PER SQ.FT.</p>
              {p.history ? (
                <LineChart points={p.history} height={220} />
              ) : (
                <p className="border border-dashed border-ivory/15 px-6 py-8 text-center text-[11px] uppercase leading-relaxed tracking-[0.2em] text-graphite">
                  DATA NOT AVAILABLE — HISTORY PUBLISHES FROM FIRST TRANSACTIONS
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="floor-plans" className="border-t border-ivory/10 bg-charcoal py-24">
        <div className="container-x">
          <Reveal><p className="label-champagne mb-8">04 · CONFIGURATIONS & FLOOR PLANS</p></Reveal>
          <h2 className="display-md mb-14 text-ivory"><RevealLines lines={["THE PLANS."]} /></h2>
          <ConfigPanels configs={p.configs} projectName={p.name} />
        </div>
      </section>

      <section id="amenities" className="container-x py-24">
        <Reveal><p className="label-champagne mb-8">05 · AMENITIES</p></Reveal>
        <h2 className="display-md mb-16 text-ivory"><RevealLines lines={["GROUPED BY", "HOW YOU LIVE."]} /></h2>
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-2">
          {GROUP_ORDER.filter((g) => p.amenities.some((a) => amenityGroup(a.name) === g)).map((g) => (
            <Reveal key={g}>
              <div className="border-t border-ivory/20 pt-6">
                <p className="label-champagne mb-6">{g}</p>
                <ul className="flex flex-col gap-4">
                  {p.amenities.filter((a) => amenityGroup(a.name) === g).map((a) => (
                    <li key={a.name} className="grid grid-cols-[130px_1fr] gap-4">
                      <span className="font-display text-lg leading-snug text-ivory">{a.name.charAt(0) + a.name.slice(1).toLowerCase()}</span>
                      <span className="text-[13px] leading-relaxed text-stone">{a.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-16">
          <AmenityIndex amenities={p.amenities} images={p.images.slice(1).concat(p.images[0])} />
        </div>
      </section>

      <section id="gallery" className="bg-charcoal py-24">
        <div className="container-x">
          <Reveal><p className="label-champagne mb-8">06 · GALLERY</p></Reveal>
          <h2 className="display-md mb-14 text-ivory"><RevealLines lines={["IN", "PICTURES."]} /></h2>
          <Gallery images={p.images} name={p.name} />
        </div>
      </section>

      <section id="location" className="container-x grid gap-16 py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal><p className="label-champagne mb-8">07 · LOCATION & CONNECTIVITY</p></Reveal>
          <h2 className="display-md text-ivory"><RevealLines lines={["THE", "ADDRESS."]} /></h2>
          <p className="mt-8 max-w-md text-sm leading-relaxed text-stone">
            {p.sector} sits within {extras ? `the ${market.name.toLowerCase()}` : market.name.toLowerCase()} — {market.blurb}
          </p>
          <ul className="mt-10">
            {p.travel.map((t) => (
              <li key={t.place} className="grid grid-cols-[88px_1fr_auto] items-baseline gap-4 border-t border-ivory/10 py-4 last:border-b">
                <span className="font-display text-xl text-champagne num-tabular">{t.time.split(" ")[0]}</span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-stone">{t.place}</span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-graphite">DRIVE</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-between gap-10 border border-ivory/10 p-8 md:p-12 lg:col-span-6 lg:col-start-7">
          <div>
            <p className="label mb-6">MARKET SNAPSHOT · {market.short}</p>
            <div className="grid grid-cols-2 gap-x-8">
              {[
                [`₹${market.stats.bandLow}–${market.stats.bandHigh} CR`, "PRICE BAND"],
                [inr(market.stats.psf), "AVG / SQ.FT."],
                [`+${market.stats.growth}%`, "3-YEAR GROWTH"],
                [`${market.stats.yield}%`, "RENTAL YIELD"],
                [extras?.demand.split("·")[0].trim() ?? "STEADY", "DEMAND"],
              ].map(([v, l]) => (
                <div key={l} className="border-t border-ivory/10 py-5">
                  <p className="font-display text-2xl text-ivory num-tabular">{v}</p>
                  <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-ash">{l}</p>
                </div>
              ))}
            </div>
          </div>
          <Link href={`/locations/${market.slug}`} data-cursor="" className="group inline-flex items-center gap-3 self-start">
            <span className="text-[10px] uppercase tracking-[0.26em] text-champagne group-hover:text-bronze transition-colors">EXPLORE {market.short} FULLY</span>
            <span aria-hidden className="font-display leading-none text-champagne transition-transform duration-500 group-hover:translate-x-1.5">→</span>
          </Link>
        </div>
      </section>

      <section id="developer" className="border-y border-ivory/10 bg-charcoal py-24">
        <div className="container-x grid items-start gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal><p className="label-champagne mb-8">08 · DEVELOPER</p></Reveal>
            <h2 className="display-md text-ivory"><RevealLines lines={[dev.name]} /></h2>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-stone">{dev.rep}</p>
            {devX?.position && <p className="mt-4 max-w-md font-display text-lg italic leading-snug text-ivory/85">{devX.position}</p>}
            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                [dev.est, "ESTABLISHED"],
                [num(dev.delivered), "DELIVERED"],
                [num(dev.current), "ACTIVE NOW"],
              ].map(([v, l]) => (
                <div key={l}>
                  <p className="font-display text-3xl text-ivory num-tabular">{v}</p>
                  <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-ash">{l}</p>
                </div>
              ))}
            </div>
            <Link href={`/developers/${dev.slug}`} data-cursor="" className="group mt-10 inline-flex items-center gap-3">
              <span className="text-[10px] uppercase tracking-[0.26em] text-champagne group-hover:text-bronze transition-colors">FULL DEVELOPER PROFILE</span>
              <span aria-hidden className="font-display leading-none text-champagne transition-transform duration-500 group-hover:translate-x-1.5">→</span>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-6 lg:col-start-7">
            {dev.images.map((img, i) => (
              <Reveal key={img} delay={i * 0.1} className={i % 3 === 0 ? "col-span-2 aspect-[21/10]" : "aspect-square"}>
                <Image src={img} alt={`${dev.name} portfolio`} fill sizes="(max-width:1024px) 50vw, 30vw" loading="lazy" className="object-cover" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="timeline" className="container-x py-24">
        <Reveal><p className="label-champagne mb-8">09 · CONSTRUCTION TIMELINE</p></Reveal>
        <h2 className="display-md mb-16 text-ivory"><RevealLines lines={["WHERE THINGS", "STAND."]} /></h2>
        <ConstructionTimeline project={p} />
      </section>

      <section id="read" className="border-t border-ivory/10 bg-charcoal py-24">
        <div className="container-x">
          <Reveal><p className="label-champagne mb-8">10 · EDITORIAL ANALYSIS</p></Reveal>
          <h2 className="display-md mb-16 text-ivory"><RevealLines lines={["OUR READ."]} /></h2>
          <div className="grid gap-14 lg:grid-cols-3">
            <Reveal>
              <div>
                <p className="label mb-6">WHY WE LIKE IT</p>
                <ul className="flex flex-col gap-4">
                  {p.read.like.map((t) => (
                    <li key={t} className="flex gap-3 text-sm leading-relaxed text-stone">
                      <span className="mt-2 h-1 w-4 shrink-0 bg-champagne" />{t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div>
                <p className="label mb-6">WHAT TO KNOW</p>
                <ul className="flex flex-col gap-4">
                  {p.read.know.map((t) => (
                    <li key={t} className="flex gap-3 text-sm leading-relaxed text-stone">
                      <span className="-translate-y-[2px] mt-2 h-px w-4 shrink-0 bg-stone" />{t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div>
                <p className="label mb-6">BEST FOR</p>
                <div className="flex flex-wrap gap-2">
                  {p.read.bestFor.map((b) => (
                    <span key={b} className="border border-champagne/40 px-4 py-2 text-[10px] uppercase tracking-[0.22em] text-champagne">{b}</span>
                  ))}
                </div>
                <p className="mt-8 text-[11px] leading-relaxed text-ash">
                  Independent editorial judgement. We accept no developer compensation for scores or reads.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="documents" className="container-x py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal><p className="label-champagne mb-8">11 · DOCUMENTS & RERA</p></Reveal>
            <h2 className="display-md text-ivory"><RevealLines lines={["TRUST IS A", "FILING CABINET."]} /></h2>
            <p className="mt-8 max-w-lg text-sm leading-relaxed text-stone">
              Brochure, price list, payment plan and the RERA certificate — requested in one place.
              Where a document doesn't exist yet, we say so rather than improvise.
            </p>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-4 lg:col-start-9">
            <DocumentsDrawer project={p} />
            <p className="text-[10px] leading-relaxed text-graphite">
              RERA · {p.rera ?? "NOT AVAILABLE"} — verify at haryanarera.gov.in before transacting.
            </p>
          </div>
        </div>
      </section>

      <section id="similar" className="border-t border-ivory/10 py-24">
        <div className="container-x">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
            <h2 className="display-md text-ivory"><RevealLines lines={["YOU MAY ALSO", "WANT TO SEE."]} /></h2>
            <p className="label">MATCHED ON LOCATION · PRICE · DEVELOPER</p>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12 md:gap-y-8">
            {similar.map((s, i) => (
              <ProjectCard key={s.slug} project={s} index={i + 1} editorial={false} />
            ))}
          </div>

          <div className="mt-28">
            <div className="mb-10 border-b border-ivory/15 pb-4">
              <h3 className="label-champagne">PEOPLE COMPARING THIS PROJECT ALSO VIEWED</h3>
            </div>
            <div className="border-t border-ivory/10">
              {alsoCompare.map((s) => (
                <Link key={s.slug} href={`/projects/${s.slug}`} data-cursor="" className="group grid grid-cols-[auto_1fr_auto] items-center gap-6 border-b border-ivory/10 py-5 transition-colors hover:bg-ivory/[0.03]">
                  <span className="relative block h-14 w-20 shrink-0 overflow-hidden bg-charcoal">
                    <Image src={s.images[0]} alt="" fill sizes="80px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block font-display text-xl leading-tight text-ivory group-hover:text-champagne transition-colors">{s.name}</span>
                    <span className="label mt-1 block num-tabular">{s.sector} · {cr(s.startingCr, "+")}</span>
                  </span>
                  <span aria-hidden className="font-display text-xl text-graphite group-hover:text-champagne transition-colors">→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="bg-charcoal py-24">
        <div className="container-x">
          <Reveal><p className="label-champagne mb-8">12 · QUESTIONS</p></Reveal>
          <h2 className="display-md mb-12 text-ivory"><RevealLines lines={["ASKED ABOUT", `${p.name}.`]} /></h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <section className="container-x py-24">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-8">
          <h2 className="display-md text-ivory"><RevealLines lines={["KEEP RESEARCHING."]} /></h2>
          <Link href="/insights" data-cursor="" className="hidden pb-2 text-[10px] uppercase tracking-[0.26em] text-champagne hover:text-bronze md:block">
            ALL INSIGHTS →
          </Link>
        </div>
        <Link href={`/insights/${relatedInsights}`} data-cursor="READ" className="group grid gap-8 border border-ivory/10 p-8 transition-colors hover:border-champagne/40 md:grid-cols-[240px_1fr] md:p-10">
          <div className="relative aspect-[4/3] overflow-hidden bg-charcoal md:aspect-auto">
            <Image src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80&auto=format&fit=crop" alt="Editorial" fill sizes="240px" loading="lazy" className="object-cover transition-transform duration-1000 ease-luxe group-hover:scale-[1.04]" />
          </div>
          <div className="self-center">
            <p className="label mb-3">MARKET ESSAY · 11 MIN</p>
            <p className="font-display text-2xl leading-tight text-ivory md:text-3xl">Golf Course Road vs Golf Course Extension — which corridor is yours?</p>
            <span className="label-champagne mt-5 inline-flex">READ THE ESSAY →</span>
          </div>
        </Link>
      </section>

      <ProjectActionBar name={p.name} />
    </>
  );
}
