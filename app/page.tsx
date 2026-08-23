import Link from "next/link";
import Image from "next/image";
import { projects, articles } from "@/lib";
import { Hero } from "@/components/home/hero";
import { CityMap } from "@/components/home/city-map";
import { IndexSection } from "@/components/home/index-section";
import { ContinueStrip } from "@/components/home/continue";
import { ProjectCard } from "@/components/shared/project-card";
import { ScoreRing } from "@/components/shared/score";
import { Reveal, RevealLines } from "@/components/system/reveal";
import { ArrowLink } from "@/components/system/ui";

const TICKER = [
  "CITYWIDE AVG ₹11,900/SQ.FT.",
  "DWARKA EXPRESSWAY +71% / 3Y",
  "295 ACTIVE PROJECTS",
  "GCX YIELD 3.2%",
  "METRO EXTENSION — FUNDED",
  "SPR WIDENING COMPLETE",
  "3.2% AVG RENTAL YIELD",
  "THE MARKET, RIGHT NOW.",
];

export default function HomePage() {
  const featured = [projects[1], projects[4], projects[5], projects[0], projects[7], projects[2], projects[8], projects[10]];

  return (
    <>
      <Hero />

      <div className="marquee overflow-hidden border-y border-ivory/10 bg-ink py-4" aria-hidden>
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {TICKER.map((t, i) => (
                <span key={`${dup}-${i}`} className="flex items-center">
                  <span className="px-8 text-[10px] uppercase tracking-[0.26em] text-stone num-tabular">{t}</span>
                  <span className="h-1 w-1 rounded-full bg-champagne/60" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <ContinueStrip />

      <section className="container-x py-28 md:py-40">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="label-champagne mb-8">01 · THE PREMISE</p>
            </Reveal>
            <h2 className="display-lg text-ivory">
              <RevealLines lines={["GURGAON IS NOT", "ONE MARKET."]} />
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-10 lg:col-span-5 lg:pt-16">
            <Reveal delay={0.15}>
              <p className="max-w-md text-sm leading-relaxed text-stone md:text-base">
                It is a collection of micro-markets — eight corridors that behave like separate
                economies, each with its own price memory, rental logic and risk profile.
                Treating them as one is how bad decisions are made.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <ArrowLink href="/locations">EXPLORE THE MARKET →</ArrowLink>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-px border border-ivory/10 bg-ivory/10 md:grid-cols-4">
          {[
            ["08", "MICRO-MARKETS"],
            ["295", "TRACKED PROJECTS"],
            ["₹0.9–28 CR", "PRICE UNIVERSE"],
            ["100%", "RERA-VERIFIED"],
          ].map(([v, l], i) => (
            <Reveal key={l} delay={i * 0.07} className="bg-obsidian">
              <div className="flex flex-col gap-3 px-6 py-10 md:py-14">
                <span className="font-display text-[clamp(1.6rem,2.6vw,2.6rem)] leading-none text-ivory num-tabular">{v}</span>
                <span className="text-[9px] uppercase tracking-[0.22em] text-ash">{l}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="mapped" className="border-t border-ivory/10 py-24 md:py-36">
        <div className="container-x">
          <div className="mb-16 flex flex-wrap items-end justify-between gap-8">
            <div>
              <Reveal>
                <p className="label-champagne mb-8">02 · THE ADDRESS</p>
              </Reveal>
              <h2 className="display-lg text-ivory">
                <RevealLines lines={["THE CITY,", "MAPPED."]} />
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-stone">
              Hover the map. Every corridor carries its own intelligence — pricing,
              growth, yield and what the government will build next.
            </p>
          </div>
          <CityMap />
        </div>
      </section>

      <section id="addresses" className="container-x py-24 md:py-36">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-8">
          <div>
            <Reveal>
              <p className="label-champagne mb-8">03 · DISCOVERY</p>
            </Reveal>
            <h2 className="display-lg text-ivory">
              <RevealLines lines={["SELECT", "ADDRESSES."]} />
            </h2>
          </div>
          <ArrowLink href="/projects" className="pb-2">ALL PROJECTS →</ArrowLink>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12 md:gap-y-8">
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>

      <section id="score" className="border-t border-ivory/10 bg-ink py-24 md:py-36">
        <div className="container-x grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label-champagne mb-8">04 · JUDGEMENT</p>
            </Reveal>
            <h2 className="display-lg text-ivory">
              <RevealLines lines={["THE GURGAON", "SCORE."]} />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-md text-sm leading-relaxed text-stone md:text-base">
                One number across eight deliberate judgements — location, connectivity, developer,
                amenities, value, density, investment, end use. Explainable, weighted within each
                project's own cohort, and never a guarantee of returns.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-10">
                <ArrowLink href="/insights/reading-the-gurgaon-score">HOW WE SCORE →</ArrowLink>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <div className="grid items-center gap-12 border border-ivory/10 p-8 md:p-14 sm:grid-cols-[auto_1fr]">
              <div className="mx-auto sm:mx-0">
                <ScoreRing total={87} size={240} />
                <p className="mt-5 text-center label">ARAVALLI HOUSE · SECTOR 58</p>
              </div>
              <ul className="flex flex-col gap-0">
                {[
                  ["LOCATION", 92],
                  ["CONNECTIVITY", 89],
                  ["DEVELOPER", 95],
                  ["AMENITIES", 91],
                  ["VALUE", 76],
                  ["DENSITY", 84],
                  ["INVESTMENT", 88],
                  ["END USE", 91],
                ].map(([k, v]) => (
                  <li key={k as string} className="grid grid-cols-[110px_1fr_40px] items-center gap-4 border-t border-ivory/10 py-2.5">
                    <span className="text-[9px] uppercase tracking-[0.22em] text-stone">{k}</span>
                    <span className="relative h-px bg-ivory/10">
                      <span className={`absolute left-0 top-0 h-px ${(v as number) >= 88 ? "bg-champagne" : "bg-ivory/70"}`} style={{ width: `${v}%` }} />
                    </span>
                    <span className="text-right font-display text-base text-ivory num-tabular">{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <IndexSection />

      <section className="relative overflow-hidden py-28 md:py-44">
        <Image
          src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=2200&q=80&auto=format&fit=crop"
          alt="Aerial city at dusk"
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian/70 to-obsidian" />
        <div className="container-x relative text-center">
          <Reveal>
            <p className="label mb-8">05 · A BETTER WAY TO SHOP</p>
          </Reveal>
          <h2 className="display-xl mx-auto max-w-5xl text-ivory">
            <RevealLines lines={["FIND YOUR", "ADDRESS."]} />
          </h2>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-8 max-w-lg text-sm leading-relaxed text-stone">
              Four questions. No phone number required to look. We rank every address in Gurgaon
              against your budget, priorities and purpose — then show our reasoning.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <Link href="/find" data-cursor="" className="group inline-flex items-center gap-4 bg-ivory px-9 py-5 text-obsidian transition-colors duration-500 hover:bg-champagne">
                <span className="text-[11px] font-semibold uppercase tracking-[0.28em]">START THE ENGINE</span>
                <span aria-hidden className="font-display text-xl leading-none">→</span>
              </Link>
              <Link href="/compare" data-cursor="" className="inline-flex items-center border border-ivory/25 px-9 py-5 text-[10px] uppercase tracking-[0.24em] text-ivory transition-colors hover:border-champagne hover:text-champagne">
                OR COMPARE FIRST
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-x pb-28 pt-4 md:pb-40">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
          <div>
            <Reveal>
              <p className="label-champagne mb-8">06 · EDITORIAL</p>
            </Reveal>
            <h2 className="display-lg text-ivory">
              <RevealLines lines={["DO YOUR", "RESEARCH."]} />
            </h2>
          </div>
          <ArrowLink href="/insights" className="pb-2">ALL INSIGHTS →</ArrowLink>
        </div>

        <div className="grid gap-x-8 gap-y-14 md:grid-cols-12">
          {articles.slice(0, 3).map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.1} className={i === 0 ? "md:col-span-7" : "md:col-span-5"}>
              <Link href={`/insights/${a.slug}`} data-cursor="READ" className="group block">
                <div className={`relative w-full overflow-hidden bg-ink ${i === 0 ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
                  <Image src={a.image} alt={a.title} fill sizes="(max-width:768px) 100vw, 55vw" className="object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.05]" />
                </div>
                <p className="label mt-6 mb-3">{a.category} · {a.read}</p>
                <h3 className={`font-display leading-tight text-ivory transition-transform duration-700 ease-luxe group-hover:translate-x-2 ${i === 0 ? "text-3xl md:text-4xl" : "text-2xl"}`}>
                  {a.title}
                </h3>
                <p className="mt-3 line-clamp-2 max-w-md text-sm leading-relaxed text-stone">{a.dek}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
