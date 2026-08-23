"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Project } from "@/lib/types";
import { cr } from "@/lib/utils";
import { developerBySlug } from "@/lib/developers";
import { isEditorPick, cardInsight } from "@/lib/derive";
import { SaveButton, CompareToggle } from "./actions";

const SPANS = [
  "md:col-span-7 aspect-[4/3]",
  "md:col-span-5 aspect-[4/5]",
  "md:col-span-4 aspect-[3/4] md:mt-24",
  "md:col-span-8 aspect-[16/10]",
  "md:col-span-5 aspect-[4/5]",
  "md:col-span-7 aspect-[16/10] md:-mt-24",
  "md:col-span-6 aspect-[4/3]",
  "md:col-span-6 aspect-[16/10] md:mt-20",
];

export function ProjectCard({
  project,
  index = 0,
  editorial = true,
}: {
  project: Project;
  index?: number;
  editorial?: boolean;
}) {
  const [savedFlash, setSavedFlash] = useState(false);
  const frameClass = editorial ? SPANS[index % SPANS.length] : "aspect-[4/3]";
  const configsLabel =
    project.configs.length > 1
      ? `${project.configs[0].label.split(" ")[0]}–${project.configs[project.configs.length - 1].label.split(" ")[0]} BHK`
      : project.configs[0].label;

  return (
    <article className={`group relative mb-16 md:mb-0`} data-cursor="EXPLORE →">
      <Link href={`/projects/${project.slug}`} className="block" aria-label={`${project.name}, ${project.sector}, Gurgaon`}>
        <div
          className={`relative w-full overflow-hidden bg-charcoal transition-shadow duration-700 ${
            editorial ? frameClass : "aspect-[4/3]"
          } ${savedFlash ? "ring-1 ring-champagne" : ""}`}
        >
          <Image
            src={project.images[0]}
            alt={`${project.name} — ${project.sector}, Gurgaon`}
            fill
            sizes="(max-width: 768px) 100vw, 60vw"
            className="object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/45 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

          <span className="absolute left-5 top-5 flex items-center gap-2 border border-ivory/15 bg-obsidian/45 px-3 py-1.5 backdrop-blur-sm">
            <span className="text-[8px] uppercase tracking-[0.2em] text-stone">SCORE</span>
            <span className="font-display text-sm leading-none text-champagne num-tabular">{project.score.total}</span>
          </span>
          {isEditorPick(project) && (
            <span className="absolute right-16 top-5 hidden border border-champagne/40 bg-obsidian/45 px-3 py-1.5 text-[8px] uppercase tracking-[0.2em] text-champagne backdrop-blur-sm md:block">
              EDITOR'S PICK
            </span>
          )}
          <span className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center border border-ivory/25 bg-obsidian/45 backdrop-blur-sm">
            <SaveButton
              slug={project.slug}
              onFlash={() => {
                setSavedFlash(true);
                setTimeout(() => setSavedFlash(false), 900);
              }}
            />
          </span>
        </div>

        <div className="mt-6 flex items-start justify-between gap-6">
          <div>
            <p className="label mb-2.5">
              {project.sector} · {project.status}
            </p>
            <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.3rem)] leading-tight text-ivory transition-transform duration-700 ease-luxe group-hover:translate-x-2">
              {project.name}
            </h3>
            <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-stone num-tabular">
              {cr(project.startingCr, "+")} · {configsLabel} ·{" "}
              {project.possession.replace("DELIVERY ", "")}
            </p>
            <p className="mt-2.5 max-w-md text-[12px] leading-relaxed text-graphite transition-colors duration-500 group-hover:text-stone">
              <span className="mr-2 text-[9px] uppercase tracking-[0.18em] text-bronze">OUR READ</span>
              {cardInsight(project)}
            </p>
          </div>
          <span
            aria-hidden
            className="mt-2 hidden h-14 w-14 shrink-0 translate-y-2 items-center justify-center rounded-full border border-champagne/70 font-display text-xs text-champagne opacity-0 transition-all duration-500 ease-luxe group-hover:translate-y-0 group-hover:opacity-100 md:flex"
          >
            VIEW
          </span>
        </div>
      </Link>
      <div className="absolute -bottom-9 left-0 opacity-0 transition-opacity duration-300 focus-within:opacity-100 group-focus-within:opacity-100 md:pointer-events-none md:group-hover:pointer-events-auto md:group-hover:opacity-100">
        <CompareToggle slug={project.slug} labelled />
      </div>
    </article>
  );
}

export function ProjectRow({ project }: { project: Project }) {
  return (
    <article data-cursor="">
      <Link
        href={`/projects/${project.slug}`}
        className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-2 border-t border-ivory/10 px-2 py-6 transition-colors hover:bg-ivory/[0.03]"
      >
        <p className="label col-span-12 md:col-span-2">{project.sector}</p>
        <h3 className="col-span-12 font-display text-2xl text-ivory transition-transform duration-500 group-hover:translate-x-2 md:col-span-4">
          {project.name}
        </h3>
        <p className="col-span-4 text-[11px] uppercase tracking-[0.16em] text-stone num-tabular md:col-span-3">
          {cr(project.startingCr, "+")}
        </p>
        <p className="col-span-4 text-[11px] uppercase tracking-[0.16em] text-stone md:col-span-2">
          {project.status}
        </p>
        <p className="col-span-4 text-right text-[11px] uppercase tracking-[0.16em] text-stone num-tabular md:col-span-1">
          {project.score.total}
          <span className="text-graphite">/100</span>
        </p>
      </Link>
    </article>
  );
}

export function IntelligenceRow({ project }: { project: Project }) {
  return (
    <article data-cursor="">
      <Link
        href={`/projects/${project.slug}`}
        className="group grid grid-cols-12 items-center gap-x-5 gap-y-2 border-t border-ivory/10 px-2 py-7 transition-colors hover:bg-ivory/[0.03]"
      >
        <p className="hidden font-display text-lg leading-none text-graphite num-tabular md:col-span-1 md:block">
          {String(project.score.total).padStart(2, "0")}
        </p>
        <div className="col-span-12 md:col-span-4">
          <h3 className="font-display text-[clamp(1.35rem,1.8vw,1.8rem)] leading-tight text-ivory transition-transform duration-500 group-hover:translate-x-2">
            {project.name}
          </h3>
          <p className="mt-1 label">{developerName(project)} · {project.sector}</p>
        </div>
        <p className="col-span-5 font-display text-xl text-champagne num-tabular md:col-span-2">
          {cr(project.startingCr, "+")}
        </p>
        <p className="col-span-7 text-[11px] uppercase tracking-[0.16em] text-stone num-tabular md:col-span-2">
          {project.psf.toLocaleString("en-IN")}/SQ.FT.
        </p>
        <p className="col-span-6 text-[11px] uppercase tracking-[0.16em] text-stone md:col-span-2">
          {project.possession.replace("DELIVERY ", "")}
        </p>
        <p className="col-span-6 text-right text-[10px] uppercase tracking-[0.18em] text-graphite md:col-span-1">
          {project.status === "READY TO MOVE" ? "READY" : project.status}
        </p>
      </Link>
    </article>
  );
}

function developerName(p: Project) {
  return developerBySlug(p.developer)?.name ?? "";
}
