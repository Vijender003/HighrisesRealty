import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { developers, developerBySlug, projectsByDeveloper } from "@/lib";
import { developerExtras } from "@/lib/extras";
import { isEditorPick } from "@/lib/derive";
import { cr } from "@/lib/utils";
import { Reveal, RevealLines } from "@/components/system/reveal";
import { ProjectRow } from "@/components/shared/project-card";
import { ArrowLink } from "@/components/system/ui";

export function generateStaticParams() {
  return developers.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const d = developerBySlug(slug);
  if (!d) return {};
  return {
    title: `${d.name} — Developer Profile`,
    description: `${d.name} — established ${d.est}, ${d.delivered} projects delivered. Track record, active portfolio and the desk's read.`,
  };
}

export default async function DeveloperPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = developerBySlug(slug);
  if (!d) notFound();
  const x = developerExtras[d.slug];
  const portfolio = [...projectsByDeveloper(d.slug)].sort((a, b) => Number(isEditorPick(b)) - Number(isEditorPick(a)));

  return (
    <>
      <section className="container-x pb-14 pt-40 md:pt-52">
        <Reveal><p className="label-champagne mb-8">DEVELOPER PROFILE</p></Reveal>
        <h1 className="display-xl text-ivory">
          <RevealLines lines={[d.name]} />
        </h1>
        <Reveal delay={0.2}>
          <p className="mt-10 max-w-xl text-sm leading-relaxed text-stone md:text-base">{d.rep}</p>
          {x?.position && (
            <p className="mt-6 max-w-xl font-display text-xl italic leading-snug text-ivory/85">{x.position}</p>
          )}
        </Reveal>
      </section>

      <section className="border-y border-ivory/10 bg-charcoal">
        <div className="container-x grid grid-cols-2 gap-x-6 md:grid-cols-4">
          {[
            [d.est, "ESTABLISHED"],
            [String(d.delivered), "PROJECTS DELIVERED"],
            [String(d.current), "ACTIVE PROJECTS"],
            ["AUG 2026", "RECORD LAST AUDITED"],
          ].map(([v, l], i) => (
            <div key={l} className={`py-7 md:pr-6 ${i > 0 ? "border-l border-ivory/10 pl-6" : ""}`}>
              <p className="font-display text-xl text-ivory num-tabular md:text-2xl">{v}</p>
              <p className="mt-1.5 text-[9px] uppercase tracking-[0.2em] text-graphite">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x grid gap-16 py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal><p className="label-champagne mb-8">OUR READ</p></Reveal>
          <h2 className="display-md text-ivory"><RevealLines lines={["STRENGTHS &", "POSITION."]} /></h2>
        </div>
        <div className="flex flex-col gap-10 lg:col-span-6 lg:col-start-7">
          <Reveal delay={0.08}>
            <ul className="grid gap-3 sm:grid-cols-3">
              {(x?.strengths ?? []).map((s) => (
                <li key={s} className="border border-ivory/12 px-5 py-4 text-[10px] uppercase tracking-[0.18em] text-stone">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.16}>
            <div>
              <p className="label mb-4">DELIVERY RECORD</p>
              <p className="max-w-lg text-sm leading-relaxed text-stone">
                Judged on completed handovers against filed RERA dates, snag quality at possession,
                and how buildings perform five years on — not on launch-week announcements.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.22}>
            <div>
              <p className="label mb-4">MARKET POSITION</p>
              <p className="max-w-lg font-display text-lg italic leading-snug text-ivory/85">{x?.position}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-ivory/10 bg-charcoal py-24">
        <div className="container-x">
          <Reveal><p className="label-champagne mb-8">TIMELINE</p></Reveal>
          <h2 className="display-md mb-14 text-ivory"><RevealLines lines={["THE ARC."]} /></h2>
          <ol>
            {(x?.timeline ?? []).map((t, i) => (
              <li key={t.year} className="grid grid-cols-[90px_1fr] items-baseline gap-6 border-t border-ivory/10 py-6 last:border-b">
                <span className="font-display text-2xl text-champagne num-tabular">{t.year}</span>
                <span className="text-sm leading-relaxed text-stone">{t.event}</span>
                <span aria-hidden className="hidden" />
                <span className="hidden" aria-hidden>{String(i)}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x py-24">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="display-md text-ivory"><RevealLines lines={["PORTFOLIO", "ON THE PLATFORM."]} /></h2>
          <p className="label num-tabular">{portfolio.length} PROJECTS</p>
        </div>
        <div className="border-t border-ivory/10">
          {portfolio.map((p) => (
            <ProjectRow key={p.slug} project={p} />
          ))}
        </div>
        {!portfolio.length && (
          <p className="py-16 text-sm text-stone">No tracked inventory from this developer yet.</p>
        )}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-ivory/15 pt-8">
          <ArrowLink href="/projects">ALL PROJECTS →</ArrowLink>
          <p className="text-[11px] uppercase tracking-[0.16em] text-graphite num-tabular">
            FROM {portfolio.length ? cr(Math.min(...portfolio.map((p) => p.startingCr)), "+") : "—"}
          </p>
        </div>
      </section>

      <section className="border-t border-ivory/10 py-20 text-center">
        <Image src={d.images[0]} alt="" width={120} height={120} className="mx-auto object-cover opacity-70 grayscale" />
        <h2 className="display-md mt-8 text-ivory">{d.name}</h2>
        <Link href={`/projects?dev=${d.slug}`} data-cursor="" className="label-champagne mt-6 inline-flex hover:text-bronze transition-colors">
          VIEW LIVE INVENTORY →
        </Link>
      </section>
    </>
  );
}
