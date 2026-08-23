import type { Metadata } from "next";
import Link from "next/link";
import { markets } from "@/lib";
import { inr } from "@/lib/utils";
import { CityMap } from "@/components/home/city-map";
import { Reveal, RevealLines } from "@/components/system/reveal";

export const metadata: Metadata = {
  title: "Locations — The City, Mapped",
  description:
    "Gurgaon is not one market. Explore its eight micro-markets — Golf Course Road, Dwarka Expressway, SPR and more — with pricing, growth and yield intelligence.",
};

export default function LocationsPage() {
  return (
    <>
      <section className="container-x pb-16 pt-40 md:pt-52">
        <Reveal><p className="label-champagne mb-8">THE GEOGRAPHY</p></Reveal>
        <h1 className="display-xl text-ivory">
          <RevealLines lines={["THE CITY,", "MAPPED."]} />
        </h1>
        <Reveal delay={0.2}>
          <p className="mt-10 max-w-lg text-sm leading-relaxed text-stone md:text-base">
            Eight micro-markets. Eight separate economies of price, yield and risk.
            Choose the corridor before you choose the tower.
          </p>
        </Reveal>
      </section>

      <section className="container-x">
        <CityMap />
      </section>

      <section className="container-x py-24 md:py-32">
        <div className="mb-12 flex items-end justify-between gap-6 border-b border-ivory/10 pb-6">
          <h2 className="display-md text-ivory">EVERY CORRIDOR.</h2>
          <p className="label num-tabular">{markets.length} MICRO-MARKETS</p>
        </div>
        <div className="border-t border-ivory/10">
          {markets.map((m) => (
            <Link
              key={m.slug}
              href={`/locations/${m.slug}`}
              data-cursor=""
              className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-3 border-b border-ivory/10 px-2 py-7 transition-colors hover:bg-ivory/[0.03]"
            >
              <p className="label col-span-12 md:col-span-1 num-tabular">{String(markets.indexOf(m) + 1).padStart(2, "0")}</p>
              <h3 className="col-span-12 font-display text-[clamp(1.5rem,2.6vw,2.4rem)] leading-tight text-ivory transition-transform duration-500 ease-luxe group-hover:translate-x-3 md:col-span-5">
                {m.name}
              </h3>
              <p className="col-span-4 text-[11px] uppercase tracking-[0.14em] text-stone num-tabular md:col-span-2">
                {inr(m.stats.psf)}
              </p>
              <p className="col-span-4 text-[11px] uppercase tracking-[0.14em] text-stone num-tabular md:col-span-2">
                +{m.stats.growth}% / 3Y
              </p>
              <p className="col-span-4 text-right text-[11px] uppercase tracking-[0.14em] text-champagne num-tabular md:col-span-2">
                {m.stats.projects} PROJECTS
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
