"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { markets, projects } from "@/lib";
import { inr } from "@/lib/utils";
import { LineChart } from "@/components/shared/charts";
import { Reveal } from "@/components/system/reveal";

const CITY_TREND = [
  { label: "2021", psf: 7900 },
  { label: "2022", psf: 8600 },
  { label: "2023", psf: 9400 },
  { label: "2024", psf: 10300 },
  { label: "2025", psf: 11200 },
  { label: "2026", psf: 11900 },
];

const CITY_STATS = [
  { v: "₹11,900", l: "AVG PRICE / SQ.FT." },
  { v: "+45%", l: "3-YEAR MOVEMENT" },
  { v: "3.2%", l: "AVG RENTAL YIELD" },
  { v: "295", l: "ACTIVE PROJECTS" },
];

export function IndexSection() {
  const ranked = [...markets].sort((a, b) => b.stats.growth - a.stats.growth);

  return (
    <section id="index" className="light-section bg-paper text-obsidian">
      <div className="container-x py-24 md:py-36">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Reveal>
              <p className="mb-6 flex items-center gap-4">
                <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-bronze md:text-[11px]">04 · MARKET INTELLIGENCE</span>
                <span className="h-px w-16 bg-obsidian/20" />
              </p>
            </Reveal>
            <h2 className="display-lg text-obsidian">
              <span className="block">THE GURGAON</span>
              <span className="block italic text-bronze">INDEX.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ash">
            THE MARKET, RIGHT NOW. Citywide averages across tracked micro-markets,
            updated monthly from registered transactions and verified launches.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-6 border-y border-obsidian/15 py-10 md:grid-cols-4">
          {CITY_STATS.map((s) => (
            <Reveal key={s.l}>
              <p className="font-display text-[clamp(1.8rem,3vw,3rem)] leading-none text-obsidian num-tabular">{s.v}</p>
              <p className="mt-3 text-[9px] uppercase tracking-[0.24em] text-ash md:text-[10px]">{s.l}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-baseline justify-between">
              <p className="text-[11px] uppercase tracking-[0.24em] text-ash">AVERAGE PRICE / SQ.FT. — CITYWIDE</p>
              <p className="text-[11px] uppercase tracking-[0.24em] text-bronze num-tabular">2021 → 2026</p>
            </div>
            <div className="mt-8 border border-obsidian/10 bg-white/50 p-6 md:p-10">
              <LineChart points={CITY_TREND} accent="#9F8355" height={340} />
            </div>
            <p className="mt-4 text-[10px] leading-relaxed tracking-wide text-ash">
              SOURCE: THE GURGAON INDEX · WEIGHTED AVERAGE OF REGISTERED TRANSACTIONS ACROSS EIGHT MICRO-MARKETS.
              ILLUSTRATIVE DATA FOR DEMONSTRATION.
            </p>
          </div>

          <div className="lg:col-span-5">
            <p className="mb-8 text-[11px] uppercase tracking-[0.24em] text-ash">SECTOR PERFORMANCE — 3-YEAR GROWTH</p>
            <ul>
              {ranked.map((m, i) => (
                <li key={m.slug}>
                  <Link
                    href={`/locations/${m.slug}`}
                    data-cursor=""
                    className="group grid grid-cols-[1fr_auto] items-baseline gap-4 border-t border-obsidian/10 py-4 transition-colors hover:bg-obsidian/[0.03]"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-[10px] text-ash num-tabular">{String(i + 1).padStart(2, "0")}</span>
                      <span>
                        <span className="block text-[12px] font-medium uppercase tracking-[0.14em] text-obsidian transition-colors group-hover:text-bronze">
                          {m.short}
                        </span>
                        <span className="mt-1 block text-[10px] uppercase tracking-[0.16em] text-ash num-tabular">
                          AVG {inr(m.stats.psf)} · YIELD {m.stats.yield}%
                        </span>
                      </span>
                    </span>
                    <span className="flex items-center gap-4">
                      <span className="hidden h-px w-20 bg-obsidian/15 sm:block">
                        <motion.span
                          className="block h-px bg-bronze"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${(m.stats.growth / 75) * 100}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </span>
                      <span className="font-display text-xl text-bronze num-tabular">+{m.stats.growth}%</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-obsidian/15 pt-6 text-center">
              {[
                ["61", "NEW LAUNCHES"],
                ["168", "UNDER CONSTRUCTION"],
                ["66", "READY TO MOVE"],
              ].map(([v, l]) => (
                <div key={l}>
                  <p className="font-display text-2xl text-obsidian num-tabular">{v}</p>
                  <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-ash">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
