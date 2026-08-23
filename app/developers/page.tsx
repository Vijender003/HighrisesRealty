import type { Metadata } from "next";
import Link from "next/link";
import { developers } from "@/lib";
import { projectsByDeveloper } from "@/lib";
import { Reveal, RevealLines } from "@/components/system/reveal";

export const metadata: Metadata = {
  title: "Developers — Track Records",
  description:
    "The builders shaping Gurgaon — delivery records, active portfolios, strengths and market position. Judged by the desk, not by marketing budgets.",
};

export default function DevelopersPage() {
  return (
    <>
      <section className="container-x pb-16 pt-40 md:pt-52">
        <Reveal><p className="label-champagne mb-8">THE BUILDERS</p></Reveal>
        <h1 className="display-xl text-ivory">
          <RevealLines lines={["TRACK RECORDS,", "NOT", "BROCHURES."]} />
        </h1>
        <Reveal delay={0.2}>
          <p className="mt-10 max-w-lg text-sm leading-relaxed text-stone md:text-base">
            A developer's past delivery is the only honest preview of their next project.
            Five houses, judged on evidence.
          </p>
        </Reveal>
      </section>

      <section className="container-x pb-32">
        <div className="border-t border-ivory/10">
          {developers.map((d) => {
            const count = projectsByDeveloper(d.slug).length;
            return (
              <Link
                key={d.slug}
                href={`/developers/${d.slug}`}
                data-cursor=""
                className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-3 border-b border-ivory/10 px-2 py-8 transition-colors hover:bg-ivory/[0.03]"
              >
                <h2 className="col-span-12 font-display text-[clamp(1.6rem,3vw,2.8rem)] leading-tight text-ivory transition-transform duration-500 ease-luxe group-hover:translate-x-3 md:col-span-5">
                  {d.name}
                </h2>
                <p className="col-span-4 label num-tabular md:col-span-2">EST. {d.est}</p>
                <p className="col-span-4 label num-tabular md:col-span-2">{d.delivered} DELIVERED</p>
                <p className="col-span-4 label num-tabular md:col-span-2">{count} TRACKED HERE</p>
                <span aria-hidden className="hidden text-right font-display text-xl text-graphite transition-colors group-hover:text-champagne md:col-span-1 md:block">→</span>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
