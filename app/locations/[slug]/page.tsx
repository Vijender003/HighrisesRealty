import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { markets, marketBySlug, projectsByMarket } from "@/lib";
import { marketExtras } from "@/lib/extras";
import { nearbyMarkets, isEditorPick } from "@/lib/derive";
import { cr, inr } from "@/lib/utils";
import { Reveal, RevealLines } from "@/components/system/reveal";
import { ProjectCard } from "@/components/shared/project-card";

export function generateStaticParams() {
  return markets.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const m = marketBySlug(slug);
  if (!m) return {};
  return {
    title: `${m.name} — The Address`,
    description: `${m.name}, Gurgaon — ${m.blurb} Average ${inr(m.stats.psf)}/sq.ft., +${m.stats.growth}% in three years, ${m.stats.projects} tracked projects.`,
  };
}

export default async function MarketPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = marketBySlug(slug);
  if (!m) notFound();
  const x = marketExtras[m.slug];
  const list = projectsByMarket(m.slug);
  const ordered = [...list].sort((a, b) => Number(isEditorPick(b)) - Number(isEditorPick(a)));
  const nearby = nearbyMarkets(m.slug, 3);

  return (
    <>
      <header className="relative flex min-h-[78svh] flex-col justify-end overflow-hidden">
        <Image src={x?.hero ?? "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=2200&q=80&auto=format&fit=crop"} alt={m.name} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/75 via-obsidian/30 to-obsidian" />
        <div className="container-x relative pb-16 pt-44">
          <Reveal><p className="label-champagne mb-6">MICRO-MARKET · GURGAON</p></Reveal>
          <h1 className="display-xl text-ivory">
            <RevealLines lines={[m.name, "THE ADDRESS."]} />
          </h1>
          <Reveal delay={0.25}>
            <p className="mt-10 max-w-xl text-sm leading-relaxed text-stone md:text-base">{m.blurb}</p>
          </Reveal>
        </div>
      </header>

      <section className="border-b border-ivory/10 bg-charcoal">
        <div className="container-x grid grid-cols-2 gap-x-6 md:grid-cols-5">
          {[
            [`${m.stats.projects}`, "TRACKED PROJECTS"],
            [`₹${m.stats.bandLow}–${m.stats.bandHigh} CR`, "PRICE BAND"],
            [inr(m.stats.psf), "AVG / SQ.FT."],
            [`+${m.stats.growth}%`, "3-YEAR MOVEMENT"],
            [x?.demand.split("·")[0].trim() ?? `${m.stats.yield}%`, x ? "DEMAND" : "RENTAL YIELD"],
          ].map(([v, l], i) => (
            <div key={l} className={`py-7 md:pr-6 ${i > 0 ? "border-l border-ivory/10 pl-6" : ""}`}>
              <p className="font-display text-xl leading-tight text-ivory num-tabular md:text-2xl">{v}</p>
              <p className="mt-1.5 text-[9px] uppercase tracking-[0.2em] text-graphite">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x grid gap-16 py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="display-md text-ivory"><RevealLines lines={["WHY PEOPLE", "CHOOSE IT."]} /></h2>
        </div>
        <div className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7">
          {(x?.whyChoose ?? []).map((w, i) => (
            <Reveal key={w} delay={i * 0.08}>
              <p className="flex gap-4 border-t border-ivory/10 pt-5 font-display text-xl leading-snug text-ivory first:border-0 first:pt-0 md:text-2xl">
                <span className="text-sm text-champagne num-tabular">{String(i + 1).padStart(2, "0")}</span>
                {w}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-ivory/10 bg-charcoal py-20">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal><p className="label-champagne mb-8">WHAT TO KNOW</p></Reveal>
            <h2 className="font-display text-2xl italic leading-snug text-ivory/90">The honest footnotes.</h2>
            <Link href={`/projects?market=${m.slug}`} data-cursor="" className="group mt-10 inline-flex items-center gap-3">
              <span className="text-[10px] uppercase tracking-[0.26em] text-champagne group-hover:text-bronze transition-colors">SEE ALL PROJECTS HERE →</span>
            </Link>
          </div>
          <ul className="flex flex-col gap-5 lg:col-span-6 lg:col-start-6">
            {(x?.know ?? []).map((k) => (
              <li key={k} className="flex gap-3 text-sm leading-relaxed text-stone">
                <span className="-translate-y-[2px] mt-2.5 h-px w-5 shrink-0 bg-stone" />{k}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <h2 className="display-md text-ivory"><RevealLines lines={["THE SHORTLIST."]} /></h2>
            <p className="label num-tabular">{ordered.length} PROJECTS · EDITOR'S PICKS FIRST</p>
          </div>
          {ordered.length ? (
            <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12 md:gap-y-8">
              {ordered.map((p, i) => (
                <ProjectCard key={p.slug} project={p} index={i + 1} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-stone">No tracked projects here yet.</p>
          )}
        </div>
      </section>

      <section className="border-y border-ivory/10 bg-charcoal py-24">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display-md text-ivory"><RevealLines lines={["THE", "LIFE."]} /></h2>
            <ul className="mt-12">
              {m.connectivity.map((c) => (
                <li key={c.place} className="grid grid-cols-[88px_1fr] items-baseline gap-4 border-t border-ivory/10 py-4 last:border-b">
                  <span className="font-display text-xl text-champagne num-tabular">{c.time.split(" ")[0]}</span>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-stone">{c.place}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid content-start gap-6 lg:col-span-6 lg:col-start-7">
            {m.lifestyle.map((l, i) => (
              <Reveal key={l} delay={i * 0.08}>
                <div className="flex items-center justify-between gap-5 border border-ivory/10 px-6 py-5">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-stone">{l}</span>
                  <span aria-hidden className="font-display leading-none text-graphite">{String(i + 1).padStart(2, "0")}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-24">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="display-md text-ivory"><RevealLines lines={["NEARBY", "MICRO-MARKETS."]} /></h2>
          <p className="label">CLOSEST ON THE MAP</p>
        </div>
        <div className="grid gap-px border border-ivory/10 bg-ivory/10 md:grid-cols-3">
          {nearby.map((nm) => (
            <Link key={nm.slug} href={`/locations/${nm.slug}`} data-cursor="" className="group flex flex-col gap-4 bg-obsidian p-8 transition-colors hover:bg-charcoal">
              <p className="font-display text-2xl leading-tight text-ivory group-hover:text-champagne transition-colors">{nm.short}</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-stone num-tabular">
                AVG {inr(nm.stats.psf)} · +{nm.stats.growth}% / 3Y
              </p>
              <p className="mt-auto text-[9px] uppercase tracking-[0.22em] text-champagne pt-6">EXPLORE →</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-ivory/10 py-24 text-center">
        <h2 className="display-lg mx-auto max-w-3xl text-ivory">
          <RevealLines lines={["KNOW YOUR", "ADDRESS."]} />
        </h2>
        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link href={`/projects?market=${m.slug}`} data-cursor="" className="group inline-flex items-center gap-4 bg-ivory px-9 py-5 text-obsidian transition-colors duration-500 hover:bg-champagne">
              <span className="text-[11px] font-semibold uppercase tracking-[0.28em]">EXPLORE PROJECTS</span>
              <span aria-hidden className="font-display text-xl leading-none">→</span>
            </Link>
            <Link href="/find" data-cursor="" className="inline-flex items-center border border-ivory/25 px-9 py-5 text-[10px] uppercase tracking-[0.24em] text-ivory transition-colors hover:border-champagne hover:text-champagne">
              FIND YOUR ADDRESS
            </Link>
          </div>
        </Reveal>
        <p className="mt-10 label num-tabular">FROM {cr(m.stats.bandLow)} · {inr(m.stats.psf)} AVG</p>
      </section>
    </>
  );
}
