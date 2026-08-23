import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, articleBySlug } from "@/lib";
import { Reveal, RevealLines } from "@/components/system/reveal";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = articleBySlug(slug);
  if (!a) return {};
  return { title: a.title, description: a.dek };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articleBySlug(slug);
  if (!a) notFound();
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <>
      <header className="relative flex min-h-[70svh] flex-col justify-end overflow-hidden">
        <Image src={a.image} alt={a.title} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/75 via-obsidian/40 to-obsidian" />
        <div className="container-x relative pb-16 pt-44">
          <Reveal><p className="label-champagne mb-6">{a.category} · {a.date} · {a.read}</p></Reveal>
          <h1 className="display-lg max-w-4xl text-ivory"><RevealLines lines={[a.title]} /></h1>
        </div>
      </header>

      <article className="container-x grid gap-16 py-20 lg:grid-cols-12">
        <div className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-28 border-l border-ivory/15 pl-6">
            <p className="label mb-4">WRITTEN BY</p>
            <p className="font-display text-xl text-ivory">THE GURGAON DESK</p>
            <p className="mt-2 text-[11px] leading-relaxed text-ash">Independent research. No developer commissions on editorial.</p>
            <Link href="/projects" data-cursor="" className="label-champagne mt-8 inline-flex hover:text-bronze">BROWSE PROJECTS →</Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="serif-quote border-l-2 border-champagne pl-6 md:pl-8">{a.dek}</p>
          </Reveal>
          <div className="mt-10 flex flex-col gap-7">
            {a.body.map((para, i) => (
              <Reveal key={i} delay={Math.min(i * 0.05, 0.2)}>
                <p className={`leading-[1.85] text-stone ${i === 0 ? "text-base text-ivory/90 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-champagne" : "text-[15px]"}`}>
                  {para}
                </p>
              </Reveal>
            ))}
          </div>
          {a.quote && (
            <Reveal>
              <blockquote className="my-14 text-center">
                <p className="display-md italic text-ivory">{a.quote}</p>
              </blockquote>
            </Reveal>
          )}
          <Reveal>
            <p className="mt-6 border-t border-ivory/10 pt-8 text-[11px] leading-relaxed text-ash">
              Published by THE GURGAON research desk. Market views are editorial judgement, not
              investment advice. Figures are illustrative in this demonstration build.
            </p>
          </Reveal>
        </div>
      </article>

      <section className="border-t border-ivory/10 py-24">
        <div className="container-x">
          <h2 className="display-md mb-14 text-ivory"><RevealLines lines={["KEEP READING."]} /></h2>
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-3">
            {more.map((m, i) => (
              <Reveal key={m.slug} delay={i * 0.08}>
                <Link href={`/insights/${m.slug}`} data-cursor="READ" className="group block">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink">
                    <Image src={m.image} alt={m.title} fill sizes="33vw" loading="lazy" className="object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.05]" />
                  </div>
                  <p className="label mt-5 mb-2">{m.category}</p>
                  <h3 className="font-display text-xl leading-snug text-ivory group-hover:text-champagne transition-colors">{m.title}</h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
