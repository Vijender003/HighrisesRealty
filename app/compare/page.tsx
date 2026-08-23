"use client";

import { Suspense, Fragment, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { X } from "lucide-react";
import { projects, developerBySlug, marketBySlug } from "@/lib";
import type { Project } from "@/lib/types";
import { cr, inr } from "@/lib/utils";
import { useApp } from "@/components/global/app-state";
import { RevealLines, Reveal } from "@/components/system/reveal";

function pick(list: Project[], key: keyof Project | ((p: Project) => number), higher = true) {
  const val = (p: Project) => (typeof key === "function" ? (key as (p: Project) => number)(p) : 0);
  return typeof key === "function"
    ? [...list].sort((a, b) => (higher ? val(b) - val(a) : val(a) - val(b)))[0]
    : list[0];
}

const part = (p: Project, k: string) => p.score.parts.find((x) => x.k === k)?.v ?? 0;

type Row = {
  label: string;
  render: (p: Project) => string;
  highlight?: boolean;
  metric?: { val: (p: Project) => number; dir: "asc" | "desc"; tag: string };
};

function verdictsFor(list: Project[]) {
  if (list.length < 2) return [];
  const v: { title: string; project: Project; reason: string }[] = [];
  const value = pick(list, (p) => part(p, "VALUE"));
  v.push({ title: "BEST VALUE", project: value, reason: `Value score ${part(value, "VALUE")} — the strongest price-to-delivered-quality ratio in this selection at ${inr(value.psf)}/sq.ft.` });
  const enduse = pick(list, (p) => part(p, "END USE"));
  v.push({ title: "BEST FOR END USE", project: enduse, reason: `End-use score ${part(enduse, "END USE")}. Layouts, density and finish quality align best with actually living here.` });
  const inv = pick(list, (p) => part(p, "INVESTMENT"));
  v.push({ title: "BEST FOR INVESTMENT", project: inv, reason: `Investment score ${part(inv, "INVESTMENT")} — a corridor with credible absorption depth and a defensible entry.` });
  const conn = pick(list, (p) => part(p, "CONNECTIVITY"));
  v.push({ title: "BEST CONNECTIVITY", project: conn, reason: `Connectivity ${part(conn, "CONNECTIVITY")} — the fastest access to employment and the airport among these four.` });
  const lux = pick(list, (p) => part(p, "AMENITIES") + part(p, "DEVELOPER"));
  v.push({ title: "BEST LUXURY EXPERIENCE", project: lux, reason: `Amenities ${part(lux, "AMENITIES")} · developer ${part(lux, "DEVELOPER")} — the most complete experiential package here.` });
  const fam = pick(list, (p) => part(p, "DENSITY") + part(p, "END USE") - p.startingCr);
  v.push({ title: "BEST FAMILY OPTION", project: fam, reason: `${fam.density.toLowerCase()} keeps daily life calm while staying within ${cr(fam.startingCr)} entry.` });
  return v;
}

const GROUPS: { head: string; rows: Row[] }[] = [
  {
    head: "THE BASICS",
    rows: [
      { label: "DEVELOPER", render: (p) => developerBySlug(p.developer)?.name ?? "" },
      { label: "LOCATION", render: (p) => `${marketBySlug(p.market)?.short ?? ""} · ${p.sector}` },
      { label: "STATUS", render: (p) => p.status },
      { label: "POSSESSION", render: (p) => p.possession },
      { label: "RERA", render: (p) => p.rera ?? "DATA NOT AVAILABLE" },
    ],
  },
  {
    head: "THE NUMBERS",
    rows: [
      { label: "STARTING PRICE", render: (p) => cr(p.startingCr, "+"), highlight: true, metric: { val: (p) => p.startingCr, dir: "asc", tag: "LOWER ENTRY PRICE" } },
      { label: "PRICE / SQ.FT.", render: (p) => inr(p.psf), metric: { val: (p) => p.psf, dir: "asc", tag: "LOWEST BASE RATE" } },
      { label: "SMALLEST AREA", render: (p) => p.configs[0].area },
      { label: "CONFIGURATIONS", render: (p) => p.configs.map((c) => c.label).join(" · ") },
      { label: "UNITS", render: (p) => p.units },
      { label: "SITE AREA", render: (p) => p.siteArea },
      { label: "DENSITY", render: (p) => p.density },
    ],
  },
  {
    head: "JUDGEMENT",
    rows: [
      { label: "THE GURGAON SCORE", render: (p) => `${p.score.total}/100`, highlight: true, metric: { val: (p) => p.score.total, dir: "desc", tag: "HIGHEST RATED" } },
      { label: "LOCATION", render: (p) => String(part(p, "LOCATION")) },
      { label: "CONNECTIVITY", render: (p) => String(part(p, "CONNECTIVITY")) },
      { label: "DEVELOPER", render: (p) => String(part(p, "DEVELOPER")) },
      { label: "AMENITIES", render: (p) => String(part(p, "AMENITIES")) },
      { label: "VALUE", render: (p) => String(part(p, "VALUE")) },
      { label: "DENSITY", render: (p) => String(part(p, "DENSITY")) },
      { label: "INVESTMENT", render: (p) => String(part(p, "INVESTMENT")) },
      { label: "END USE", render: (p) => String(part(p, "END USE")) },
    ],
  },
  {
    head: "OUR READ",
    rows: [
      { label: "WHY WE LIKE IT", render: (p) => p.read.like[0] },
      { label: "WHAT TO KNOW", render: (p) => p.read.know[0] },
      { label: "BEST FOR", render: (p) => p.read.bestFor.join(" · ") },
    ],
  },
];

const POSSESSION_YEAR = (p: Project) => {
  const m = p.possession.match(/(20)\d{2}/);
  return m ? parseInt(m[0]) : 2099;
};
void POSSESSION_YEAR;

function CompareInner() {
  const sp = useSearchParams();
  const app = useApp();
  const [picker, setPicker] = useState(false);

  const initial = useMemo(() => {
    const ids = sp.get("ids")?.split(",").filter(Boolean) ?? [];
    return (ids.length ? ids : app.compare).map((s) => projects.find((p) => p.slug === s)).filter(Boolean) as Project[];
  }, [sp, app.compare]);

  const [selected, setSelected] = useState<Project[]>(initial);
  const verdicts = verdictsFor(selected);
  void pick;

  const toggle = (slug: string) => {
    const found = projects.find((p) => p.slug === slug)!;
    setSelected((prev) =>
      prev.find((p) => p.slug === slug)
        ? prev.filter((p) => p.slug !== slug)
        : prev.length >= 4
          ? [...prev.slice(1), found]
          : [...prev, found]
    );
  };

  return (
    <>
      <section className="container-x pb-12 pt-40 md:pt-52">
        <Reveal><p className="label-champagne mb-8">THE COMPARISON ENGINE</p></Reveal>
        <h1 className="display-xl text-ivory">
          <RevealLines lines={["PUT THEM", "HEAD TO HEAD."]} />
        </h1>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button type="button" onClick={() => setPicker(true)} data-cursor="" className="border border-ivory/25 px-7 py-3.5 text-[10px] uppercase tracking-[0.24em] text-ivory transition-colors hover:border-champagne hover:text-champagne">
            {selected.length ? "CHANGE SELECTION" : "SELECT PROJECTS"}
          </button>
          {!!selected.length && (
            <button type="button" onClick={() => setSelected([])} className="text-[10px] uppercase tracking-[0.2em] text-ash transition-colors hover:text-stone">
              CLEAR ×
            </button>
          )}
          <span className="label num-tabular">{selected.length} / 4 SELECTED</span>
        </div>
      </section>

      {selected.length >= 2 && (
        <section className="container-x pb-8">
          <div className="overflow-x-auto border border-ivory/10" data-cursor="">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ivory/15 bg-ink">
                  <th className="w-44 px-6 py-6" scope="col">
                    <span className="label">COMPARING</span>
                  </th>
                  {selected.map((p) => (
                    <th key={p.slug} scope="col" className="border-l border-ivory/10 px-6 py-6 align-top">
                      <div className="flex items-start justify-between gap-3">
                        <Link href={`/projects/${p.slug}`} data-cursor="" className="font-display text-xl leading-tight text-ivory hover:text-champagne">
                          {p.name}
                        </Link>
                        <button type="button" onClick={() => toggle(p.slug)} aria-label={`Remove ${p.name}`} className="text-ash transition-colors hover:text-champagne">
                          <X size={14} strokeWidth={1.5} />
                        </button>
                      </div>
                      <p className="mt-1.5 text-[9px] uppercase tracking-[0.18em] text-ash">{p.sector} · {p.status}</p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {GROUPS.map((g) => (
                  <Fragment key={g.head}>
                    <tr key={g.head} className="bg-obsidian/60">
                      <td colSpan={selected.length + 1} className="border-t border-ivory/15 px-6 py-3">
                        <span className="label-champagne">{g.head}</span>
                      </td>
                    </tr>
                    {g.rows.map((row) => {
                      let winnerSlug: string | null = null;
                      if (row.metric && selected.length > 1) {
                        const vals = selected.map((x) => row.metric!.val(x));
                        const best = row.metric.dir === "asc" ? Math.min(...vals) : Math.max(...vals);
                        if (new Set(vals).size > 1) {
                          winnerSlug = selected.find((x) => row.metric!.val(x) === best)?.slug ?? null;
                        }
                      }
                      return (
                      <tr key={row.label} className="border-t border-ivory/8">
                        <th scope="row" className="px-6 py-4 align-top font-normal">
                          <span className="text-[9px] uppercase tracking-[0.2em] text-ash md:text-[10px]">{row.label}</span>
                        </th>
                        {selected.map((p) => (
                          <td key={p.slug} className={`border-l border-ivory/8 px-6 py-4 align-top text-sm num-tabular ${row.highlight ? "font-display text-lg text-ivory" : "text-stone"}`}>
                            {row.render(p)}
                            {winnerSlug === p.slug && (
                              <span className="mt-1 flex items-center gap-2 text-[8px] uppercase tracking-[0.18em] text-champagne">
                                <span className="h-1 w-1 rounded-full bg-champagne" /> {row.metric?.tag}
                              </span>
                            )}
                          </td>
                        ))}
                      </tr>
                      );
                    })}
                 </Fragment>
                 ))}
                <tr>
                  <td className="border-t border-ivory/15 px-6 py-5">
                    <span className="label">ACTIONS</span>
                  </td>
                  {selected.map((p) => (
                    <td key={p.slug} className="border-l border-t border-ivory/15 px-6 py-5">
                      <Link href={`/projects/${p.slug}`} data-cursor="" className="text-[10px] uppercase tracking-[0.22em] text-champagne hover:text-bronze">
                        VIEW PROJECT →
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {verdicts.length > 0 && (
        <section className="container-x pb-32 pt-16">
          <h2 className="display-md mb-14 text-ivory"><RevealLines lines={["OUR VERDICT."]} /></h2>
          <div className="grid gap-px border border-ivory/10 bg-ivory/10 sm:grid-cols-2 lg:grid-cols-3">
            {verdicts.map((v) => (
              <div key={v.title} className="flex flex-col gap-4 bg-obsidian p-8">
                <p className="label-champagne">{v.title}</p>
                <p className="font-display text-2xl leading-tight text-ivory">{v.project.name}</p>
                <p className="text-[13px] leading-relaxed text-stone">{v.reason}</p>
                <p className="mt-auto pt-2 label num-tabular">{cr(v.project.startingCr, "+")} · {v.project.score.total}/100</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-2xl text-[11px] leading-relaxed text-ash">
            Verdicts are generated from each project's scored profile within this comparison only.
            They are reasoning aids, not guarantees. Read the full methodology before deciding.
          </p>
        </section>
      )}

      {!selected.length && (
        <section className="container-x pb-40">
          <p className="max-w-md text-sm leading-relaxed text-stone">
            Select two to four addresses — from your shortlist or the full portfolio — and the engine will
            line up identity, numbers and judgement side by side.
          </p>
          {app.saved.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <span className="label">FROM YOUR SHORTLIST</span>
              {app.saved.map((s) => {
                const p = projects.find((x) => x.slug === s);
                return p ? (
                  <button key={s} type="button" onClick={() => toggle(s)} className="border border-ivory/20 px-5 py-2.5 text-[10px] uppercase tracking-[0.18em] text-stone transition-colors hover:border-champagne hover:text-champagne">
                    + {p.name}
                  </button>
                ) : null;
              })}
            </div>
          )}
        </section>
      )}

      {picker && (
        <div className="fixed inset-0 z-[115] flex items-end justify-center md:items-center" role="dialog" aria-modal="true" aria-label="Select projects to compare">
          <div className="absolute inset-0 bg-obsidian/85 backdrop-blur-md" onClick={() => setPicker(false)} />
          <div className="relative max-h-[70vh] w-full max-w-3xl overflow-y-auto border border-ivory/12 bg-ink p-8 md:p-12">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="display-md text-ivory">SELECT UP TO FOUR.</h2>
              <button type="button" onClick={() => setPicker(false)} className="label-ivory" aria-label="Close picker">
                CLOSE ×
              </button>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2">
              {projects.map((p) => {
                const on = selected.some((s) => s.slug === p.slug);
                return (
                  <li key={p.slug}>
                    <button
                      type="button"
                      onClick={() => toggle(p.slug)}
                      aria-pressed={on}
                      className={`group flex w-full items-center justify-between border px-5 py-4 text-left transition-colors ${
                        on ? "border-champagne" : "border-ivory/12 hover:border-ivory/40"
                      }`}
                    >
                      <span>
                        <span className={`block font-display text-lg leading-tight ${on ? "text-champagne" : "text-ivory"}`}>{p.name}</span>
                        <span className="mt-1 block text-[9px] uppercase tracking-[0.18em] text-ash num-tabular">{p.sector} · {cr(p.startingCr, "+")}</span>
                      </span>
                      <Image src={p.images[0]} alt="" width={56} height={42} className="object-cover opacity-70" />
                    </button>
                  </li>
                );
              })}
            </ul>
            <button type="button" onClick={() => setPicker(false)} className="mt-10 w-full bg-ivory py-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-obsidian transition-colors hover:bg-champagne">
              COMPARE {selected.length} →
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default function ComparePage() {
  return (
    <Suspense fallback={<div className="pt-52 text-center label">LOADING…</div>}>
      <CompareInner />
    </Suspense>
  );
}
