"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { markets } from "@/lib";
import { inr, cn } from "@/lib/utils";

function RoadLabel({ text, x, y, angle = 0 }: { text: string; x: number; y: number; angle?: number }) {
  return (
    <text x={x} y={y} transform={`rotate(${angle} ${x} ${y})`} fontSize="10" letterSpacing="3" fill="#6E6A63">
      {text}
    </text>
  );
}

export function CityMap() {
  const [active, setActive] = useState("dwarka-expressway");
  const m = markets.find((x) => x.slug === active)!;

  const nodeProps = (slug: string) => ({
    onMouseEnter: () => setActive(slug),
    onClick: () => setActive(slug),
    onFocus: () => setActive(slug),
    tabIndex: 0,
    role: "button",
    "aria-label": markets.find((x) => x.slug === slug)?.name,
    className: "cursor-pointer focus-visible:outline-none",
    style: { outline: "none" },
  });

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-7 xl:col-span-8">
        <div className="mb-5 flex gap-2 overflow-x-auto pb-2 lg:hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {markets.map((mk) => (
            <button
              key={mk.slug}
              type="button"
              onClick={() => setActive(mk.slug)}
              className={cn(
                "shrink-0 border px-4 py-2 text-[9px] uppercase tracking-[0.18em] transition-colors",
                mk.slug === active ? "border-champagne text-champagne" : "border-ivory/15 text-stone"
              )}
            >
              {mk.short}
            </button>
          ))}
        </div>

        <div className="relative border border-ivory/10 bg-[#0C0C0A]" data-cursor="">
          <svg viewBox="0 0 760 860" className="h-auto w-full select-none" aria-label="Interactive map of Gurgaon micro-markets">
            <defs>
              <radialGradient id="mapGlow" cx="50%" cy="42%" r="65%">
                <stop offset="0%" stopColor="#F2EFE8" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#F2EFE8" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="760" height="860" fill="url(#mapGlow)" />

            <g opacity="0.05" stroke="#F2EFE8" strokeWidth="1">
              {Array.from({ length: 7 }).map((_, i) => (
                <rect key={`r${i}`} x={140 + ((i * 83) % 420)} y={90 + ((i * 137) % 600)} width={54 + (i % 3) * 22} height={44 + (i % 4) * 26} />
              ))}
              {Array.from({ length: 5 }).map((_, i) => (
                <rect key={`s${i}`} x={430 + i * 62} y={480 - i * 40} width={48} height={60} transform={`rotate(${-18 + i * 4} ${430 + i * 62} ${480 - i * 40})`} />
              ))}
            </g>

            <path d="M210 30 L192 830" stroke="#F2EFE8" strokeOpacity="0.16" strokeWidth="2.5" />
            <RoadLabel text="NH · 48" x={172} y={120} angle={91} />

            <path d="M92 108 C190 190, 270 240, 352 292" stroke="#F2EFE8" strokeOpacity="0.2" strokeWidth="2.5" />
            <RoadLabel text="DWARKA EXPRESSWAY" x={128} y={96} angle={31} />

            <path d="M352 330 C430 300, 520 272, 648 236" stroke="#F2EFE8" strokeOpacity="0.2" strokeWidth="2" />
            <RoadLabel text="GOLF COURSE ROAD" x={452} y={244} angle={-13} />

            <path d="M372 430 C470 422, 570 404, 688 382" stroke="#F2EFE8" strokeOpacity="0.14" strokeWidth="1.75" />
            <RoadLabel text="GOLF COURSE EXTENSION" x={468} y={450} angle={-7} />

            <path d="M424 556 C500 596, 562 650, 612 722" stroke="#F2EFE8" strokeOpacity="0.14" strokeWidth="1.75" />
            <RoadLabel text="SPR" x={586} y={636} angle={52} />

            <path d="M430 618 C520 692, 606 764, 684 832" stroke="#F2EFE8" strokeOpacity="0.14" strokeWidth="1.75" />
            <RoadLabel text="SOHNA ROAD" x={566} y={780} angle={39} />

            <path d="M170 522 C260 556, 344 594, 430 618" stroke="#F2EFE8" strokeOpacity="0.1" strokeWidth="1.25" />
            <RoadLabel text="PATAUDI RD" x={196} y={528} angle={11} />

            <path d="M212 300 C280 380, 344 480, 430 618" stroke="#C8AA72" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="2 7" />
            <RoadLabel text="METRO" x={252} y={352} angle={53} />

            <path d="M700 120 C744 260, 748 420, 700 560 C678 640, 690 720, 722 800" stroke="#F2EFE8" strokeOpacity="0.14" strokeWidth="1.25" strokeDasharray="2 7" />
            <RoadLabel text="ARAVALI RIDGE" x={712} y={330} angle={84} />

            <text x="380" y="530" fontSize="9" letterSpacing="6" fill="#3D3B36">SECTOR FABRIC</text>

            {markets.map((mk) => {
              const on = mk.slug === active;
              return (
                <g key={mk.slug} {...nodeProps(mk.slug)}>
                  {on && (
                    <circle cx={mk.x} cy={mk.y} r="6" fill="none" stroke="#C8AA72" strokeWidth="1" className="pulse-node" />
                  )}
                  <motion.circle
                    cx={mk.x}
                    cy={mk.y}
                    animate={{ r: on ? 5.5 : 3.5 }}
                    transition={{ duration: 0.4 }}
                    fill={on ? "#C8AA72" : "#F2EFE8"}
                    opacity={on ? 1 : 0.65}
                  />
                  <text
                    x={mk.labelSide === "l" ? mk.x - 14 : mk.x + 14}
                    y={mk.labelSide === "t" ? mk.y - 14 : mk.y + 4}
                    textAnchor={mk.labelSide === "l" ? "end" : "start"}
                    fontSize="10.5"
                    letterSpacing="2.5"
                    fontWeight={on ? 600 : 400}
                    fill={on ? "#F2EFE8" : "#A7A198"}
                  >
                    {mk.short}
                  </text>
                  <circle cx={mk.x} cy={mk.y} r="22" fill="transparent" />
                </g>
              );
            })}

            <g transform="translate(700,64)">
              <line x1="-14" y1="14" x2="14" y2="-14" stroke="#6E6A63" strokeWidth="1" />
              <path d="M14,-14 l-8,2 m8,-2 l-2,8" stroke="#C8AA72" strokeWidth="1.25" fill="none" />
              <text x="20" y="-12" fontSize="11" letterSpacing="2" fill="#A7A198">N</text>
            </g>
            <g transform="translate(48,806)">
              <line x1="0" y1="0" x2="90" y2="0" stroke="#6E6A63" strokeWidth="1" />
              <line x1="0" y1="-4" x2="0" y2="4" stroke="#6E6A63" strokeWidth="1" />
              <line x1="90" y1="-4" x2="90" y2="4" stroke="#6E6A63" strokeWidth="1" />
              <text x="104" y="4" fontSize="10" letterSpacing="2" fill="#6E6A63">2 KM</text>
            </g>
            <g stroke="#F2EFE8" strokeOpacity="0.3" strokeWidth="1">
              <path d="M16 40 v-24 h24" fill="none" />
              <path d="M744 40 v-24 h-24" fill="none" />
              <path d="M16 820 v24 h24" fill="none" />
              <path d="M744 820 v24 h-24" fill="none" />
            </g>
          </svg>
          <span className="pointer-events-none absolute bottom-3 left-4 hidden text-[9px] uppercase tracking-[0.24em] text-ash md:block lg:hidden">
            TAP A MICRO-MARKET
          </span>
        </div>
      </div>

      <div className="flex flex-col justify-between border border-ivory/10 bg-ink/60 p-8 md:p-10 lg:col-span-5 xl:col-span-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={m.slug}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="label-champagne mb-4">MICRO-MARKET</p>
            <h3 className="font-display text-[clamp(1.7rem,2.4vw,2.4rem)] leading-tight text-ivory">{m.name}</h3>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-stone">{m.blurb}</p>

            <dl className="mt-8 grid grid-cols-2 gap-x-6">
              {[
                ["PROJECTS", `${m.stats.projects}`],
                ["PRICE BAND", `₹${m.stats.bandLow}–${m.stats.bandHigh} CR`],
                ["AVG / SQ.FT.", inr(m.stats.psf)],
                ["3-YEAR GROWTH", `+${m.stats.growth}%`],
                ["RENTAL YIELD", `${m.stats.yield}%`],
                ["BEST FOR", m.bestFor.slice(0, 2).join(" · ")],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-ivory/10 py-3.5">
                  <dt className="label mb-1.5">{k}</dt>
                  <dd className="font-display text-xl text-ivory num-tabular">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <p className="label mb-4">UPCOMING INFRASTRUCTURE</p>
              <ol className="flex flex-col gap-3">
                {m.infra.map((it, i) => (
                  <li key={it} className="flex gap-4 text-sm leading-relaxed text-stone">
                    <span className="font-display text-champagne num-tabular">{String(i + 1).padStart(2, "0")}</span>
                    {it}
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </AnimatePresence>

        <Link
          href={`/locations/${m.slug}`}
          data-cursor=""
          className="group mt-10 inline-flex items-center justify-between border border-ivory/15 px-6 py-4 transition-colors duration-500 hover:border-champagne"
        >
          <span className="text-[10px] uppercase tracking-[0.26em] text-ivory group-hover:text-champagne transition-colors">
            EXPLORE {m.short}
          </span>
          <span aria-hidden className="ml-6 font-display text-lg leading-none text-champagne">
            →
          </span>
        </Link>
      </div>
    </div>
  );
}
