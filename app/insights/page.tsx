import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { articles } from "@/lib";
import { Reveal, RevealLines } from "@/components/system/reveal";

export const metadata: Metadata = {
  title: "Insights — Do Your Research",
  description:
    "Editorial analysis of the Gurgaon market — corridor comparisons, investment essays, new-launch reviews and buyer guides from THE GURGAON research desk.",
};

const CATEGORIES = ["ALL", "MARKET", "INVESTMENT", "NEW LAUNCHES", "GUIDES", "INFRASTRUCTURE"];

export default async function InsightsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const category = typeof sp.category === "string" ? sp.category.toUpperCase() : "ALL";
  const pool = category === "ALL" || !CATEGORIES.includes(category) ? articles : articles.filter((a) => a.category === category);
  const [lead, ...rest] = pool.length ? pool : articles;

  return (
    <>
      <section className="container-x pb-16 pt-40 md:pt-52">
        <Reveal><p className="label-champagne mb-8">THE DESK</p></Reveal>
        <h1 className="display-xl text-ivory">
          <RevealLines lines={["DO YOUR", "RESEARCH."]} />
        </h1>
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <Link
                key={c}
                href={c === "ALL" ? "/insights" : `/insights?category=${c}`}
                data-cursor=""
                className={`rounded-[4px] border px-4 py-2 text-[9px] uppercase tracking-[0.18em] transition-colors md:text-[10px] ${
                  c === category ? "border-champagne text-champagne" : "border-ivory/12 text-stone hover:border-ivory/40 hover:text-ivory"
                }`}
              >
                {c}
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="container-x pb-24">
        <Reveal>
          <Link href={`/insights/${lead.slug}`} data-cursor="READ" className="group grid gap-10 border-b border-ivory/10 pb-16 lg:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden bg-ink lg:col-span-7">
              <Image src={lead.image} alt={lead.title} fill priority sizes="(max-width:1024px) 100vw, 60vw" className="object-cover transition-transform duration-[1600ms] ease-luxe group-hover:scale-[1.04]" />
            </div>
            <div className="flex flex-col justify-center lg:col-span-5">
              <p className="label mb-5">{lead.category} · {lead.date} · {lead.read}</p>
              <h2 className="display-md leading-[1.05] text-ivory transition-transform duration-700 ease-luxe group-hover:translate-x-2">{lead.title}</h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-stone">{lead.dek}</p>
              <span className="label-champagne mt-8 inline-flex">READ THE ESSAY →</span>
            </div>
          </Link>
        </Reveal>

        <div className="grid gap-x-8 gap-y-16 pt-16 md:grid-cols-12 md:gap-y-14">
          {rest.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 0.08} className="md:col-span-4">
              <Link href={`/insights/${a.slug}`} data-cursor="READ" className="group block">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink">
                  <Image src={a.image} alt={a.title} fill sizes="(max-width:768px) 100vw, 33vw" loading="lazy" className="object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.05]" />
                </div>
                <p className="label mt-6 mb-3">{a.category} · {a.read}</p>
                <h3 className="font-display text-2xl leading-tight text-ivory transition-transform duration-700 ease-luxe group-hover:translate-x-2">{a.title}</h3>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-stone">{a.dek}</p>
                <p className="label mt-4 num-tabular">{a.date}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
