import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, RevealLines } from "@/components/system/reveal";

export const metadata: Metadata = {
  title: "About — The Premise",
  description:
    "THE GURGAON REAL ESTATE is a luxury real-estate intelligence and discovery platform dedicated exclusively to Gurgaon. Know your address.",
};

const PRINCIPLES = [
  ["RESEARCH OVER INVENTORY", "We are a research desk that happens to know every address — not a listings board that happens to have opinions."],
  ["EXPLAIN THE JUDGEMENT", "Scores, verdicts and recommendations always show their reasoning. Disagreement is invited; black boxes are not."],
  ["NEVER FABRICATE", "When data does not exist we print DATA NOT AVAILABLE. We do not invent prices, timelines or promises."],
  ["NO DESPERATE SELLING", "No countdown timers, no fake scarcity, no lead traps. Serious people recognise serious behaviour."],
];

export default function AboutPage() {
  return (
    <>
      <section className="container-x pb-20 pt-40 md:pt-52">
        <Reveal><p className="label-champagne mb-8">THE PREMISE</p></Reveal>
        <h1 className="display-xl text-ivory">
          <RevealLines lines={["GURGAON,", "REDEFINED."]} />
        </h1>
      </section>

      <section className="container-x grid gap-14 pb-24 lg:grid-cols-12">
        <div className="lg:col-span-7 lg:col-start-6">
          <Reveal>
            <p className="font-display text-2xl leading-snug text-ivory md:text-3xl">
              We built the platform we wanted to use ourselves: one place where Gurgaon's
              addresses can be discovered beautifully, understood deeply, compared honestly,
              and acted on without theatre.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 text-sm leading-relaxed text-stone md:text-base">
              THE GURGAON REAL ESTATE combines three layers. Discovery — an editorial experience
              of the city's significant projects. Intelligence — pricing history, micro-market
              data, developer track records and THE GURGAON SCORE. And action — call, WhatsApp,
              enquire, save and compare, without leaving the platform or surrendering your inbox
              to it.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-6 text-sm leading-relaxed text-stone md:text-base">
              This demonstration build uses illustrative project data with fictional names to show
              the full product experience. In production, every figure carries its source, its
              verification date, and its RERA anchor.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-ivory/10 bg-ink py-24">
        <div className="container-x">
          <h2 className="display-md mb-16 text-ivory"><RevealLines lines={["WHAT WE", "STAND ON."]} /></h2>
          <div className="grid gap-px border border-ivory/10 bg-ivory/10 md:grid-cols-2">
            {PRINCIPLES.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.06} className="bg-ink">
                <div className="flex h-full flex-col gap-4 p-10">
                  <p className="label-champagne">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="font-display text-2xl text-ivory">{t}</h3>
                  <p className="text-sm leading-relaxed text-stone">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-28 text-center">
        <h2 className="display-lg mx-auto max-w-4xl text-ivory">
          <RevealLines lines={["START A", "CONVERSATION."]} />
        </h2>
        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link href="/projects" className="bg-ivory px-9 py-5 text-[11px] font-semibold uppercase tracking-[0.26em] text-obsidian transition-colors hover:bg-champagne" data-cursor="">
              EXPLORE THE MARKET →
            </Link>
            <a href="mailto:desk@thegurgaon.in" className="inline-flex items-center border border-ivory/25 px-9 py-5 text-[10px] uppercase tracking-[0.24em] text-ivory transition-colors hover:border-champagne hover:text-champagne" data-cursor="">
              DESK@THEGURGAON.IN
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
