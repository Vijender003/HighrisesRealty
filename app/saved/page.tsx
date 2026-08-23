"use client";

import Link from "next/link";
import Image from "next/image";
import { useApp } from "@/components/global/app-state";
import { projects } from "@/lib";
import { cr } from "@/lib/utils";
import { CompareToggle } from "@/components/shared/actions";
import { useEnquiry } from "@/components/global/enquiry";
import { RevealLines } from "@/components/system/reveal";

export default function SavedPage() {
  const app = useApp();
  const enquiry = useEnquiry();
  const list = app.saved.map((s) => projects.find((p) => p.slug === s)).filter(Boolean) as typeof projects;
  const viewed = (app.viewed ?? []).map((s) => projects.find((p) => p.slug === s)).filter(Boolean) as typeof projects;

  const share = async (slug: string) => {
    const url = `${window.location.origin}/projects/${slug}`;
    if (navigator.share) {
      try {
        await navigator.share({ url, title: "THE GURGAON — saved address" });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(url);
    } catch {}
  };

  const shareComparison = async () => {
    const url = `${window.location.origin}/compare?ids=${app.compare.join(",")}`;
    try {
      if (navigator.share) await navigator.share({ url, title: "THE GURGAON — comparison" });
      else await navigator.clipboard.writeText(url);
    } catch {}
  };

  return (
    <section className="container-x min-h-[80svh] pb-40 pt-40 md:pt-52">
      <RevealLines lines={["YOUR", "SHORTLIST."]} />
      <p className="label-champagne mt-8 num-tabular">{list.length} SAVED · {viewed.length} RECENTLY VIEWED</p>

      {!list.length && (
        <div className="mt-16 max-w-md">
          <p className="text-sm leading-relaxed text-stone">
            Nothing here yet. As you explore, save the addresses worth a second look —
            then bring them to the comparison engine or start a conversation.
          </p>
          <Link href="/projects" data-cursor="" className="mt-10 inline-flex border border-ivory/25 px-8 py-4 text-[10px] uppercase tracking-[0.24em] text-ivory transition-colors hover:border-champagne hover:text-champagne">
            EXPLORE PROJECTS →
          </Link>
        </div>
      )}

      {!!list.length && (
        <>
          <div className="mt-14 flex flex-wrap gap-3">
            <Link href={`/compare?ids=${list.map((p) => p.slug).join(",")}`} data-cursor="" className="bg-ivory px-7 py-3.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-obsidian transition-colors hover:bg-champagne">
              COMPARE ALL →
            </Link>
            <button type="button" onClick={() => enquiry.open()} data-cursor="" className="border border-ivory/25 px-7 py-3.5 text-[10px] uppercase tracking-[0.24em] text-ivory transition-colors hover:border-champagne hover:text-champagne">
              ENQUIRE ABOUT SHORTLIST
            </button>
          </div>

          <div className="mt-12 border-t border-ivory/20 pt-5">
            <h2 className="label-champagne mb-2">SAVED PROJECTS</h2>
          </div>
          <ul className="mb-20">
            {list.map((p) => (
              <li key={p.slug} className="grid grid-cols-12 items-center gap-4 border-b border-ivory/10 py-6">
                <Link href={`/projects/${p.slug}`} data-cursor="" className="group col-span-12 flex items-center gap-6 sm:col-span-5">
                  <span className="relative block h-20 w-28 shrink-0 overflow-hidden bg-charcoal">
                    <Image src={p.images[0]} alt="" fill sizes="120px" loading="lazy" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </span>
                  <span>
                    <span className="block font-display text-xl leading-tight text-ivory group-hover:text-champagne">{p.name}</span>
                    <span className="label mt-1.5 block num-tabular">{p.sector} · {cr(p.startingCr, "+")}</span>
                  </span>
                </Link>
                <p className="col-span-6 hidden text-[11px] uppercase tracking-[0.16em] text-stone num-tabular lg:col-span-2 lg:block">
                  {p.score.total}/100 SCORE
                </p>
                <div className="col-span-12 flex items-center justify-end gap-6 sm:col-span-7 lg:col-span-5">
                  <CompareToggle slug={p.slug} labelled />
                  <button type="button" onClick={() => share(p.slug)} data-cursor="" className="text-[10px] uppercase tracking-[0.22em] text-stone transition-colors hover:text-ivory">
                    SHARE
                  </button>
                  <button type="button" onClick={() => enquiry.open({ project: p.name })} data-cursor="" className="text-[10px] uppercase tracking-[0.22em] text-champagne transition-colors hover:text-bronze">
                    ENQUIRE
                  </button>
                  <button type="button" onClick={() => app.removeSaved(p.slug)} aria-label={`Remove ${p.name}`} className="text-[10px] uppercase tracking-[0.22em] text-graphite transition-colors hover:text-ivory">
                    REMOVE ×
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      {!!app.compare.length && (
        <>
          <div className="border-t border-ivory/20 pt-5">
            <h2 className="label-champagne mb-2">COMPARISON IN PROGRESS</h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 border-b border-ivory/10 pb-10 pt-4">
            {app.compare.map((slug) => {
              const p = projects.find((x) => x.slug === slug);
              return p ? (
                <span key={slug} className="rounded-[4px] border border-ivory/15 px-4 py-2 text-[9px] uppercase tracking-[0.16em] text-stone num-tabular">
                  {p.name}
                </span>
              ) : null;
            })}
            <Link href={`/compare?ids=${app.compare.join(",")}`} data-cursor="" className="ml-2 text-[10px] uppercase tracking-[0.2em] text-champagne hover:text-bronze">
              OPEN CANVAS →
            </Link>
            <button type="button" onClick={shareComparison} data-cursor="" className="text-[10px] uppercase tracking-[0.2em] text-stone hover:text-ivory">
              SHARE
            </button>
            <button type="button" onClick={app.clearCompare} className="text-[10px] uppercase tracking-[0.2em] text-graphite hover:text-ivory">
              CLEAR ×
            </button>
          </div>
        </>
      )}

      {!!viewed.length && (
        <>
          <div className="border-t border-ivory/20 pt-5">
            <h2 className="label-champagne mb-2">RECENTLY VIEWED</h2>
          </div>
          <ul>
            {viewed.slice(0, 4).map((p) => (
              <li key={p.slug} className="border-b border-ivory/10">
                <Link href={`/projects/${p.slug}`} data-cursor="" className="group grid grid-cols-[auto_1fr_auto] items-center gap-6 py-5 transition-colors hover:bg-ivory/[0.03]">
                  <span className="relative block h-14 w-20 shrink-0 overflow-hidden bg-charcoal">
                    <Image src={p.images[0]} alt="" fill sizes="80px" loading="lazy" className="object-cover" />
                  </span>
                  <span>
                    <span className="block font-display text-xl leading-tight text-ivory group-hover:text-champagne">{p.name}</span>
                    <span className="label mt-1 block num-tabular">{p.sector} · {cr(p.startingCr, "+")}</span>
                  </span>
                  <span aria-hidden className="font-display text-xl text-graphite group-hover:text-champagne">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
