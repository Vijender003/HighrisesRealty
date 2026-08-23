"use client";

import { motion } from "framer-motion";
import { Project } from "@/lib/types";
import { projectTimeline } from "@/lib/derive";

export function ConstructionTimeline({ project }: { project: Project }) {
  const phases = projectTimeline(project);
  return (
    <div>
      <ol className="relative flex flex-col gap-0 md:flex-row md:gap-0">
        {phases.map((f, i) => (
          <li key={f.label} className="relative flex-1 pb-10 md:pb-0 md:pr-6">
            <span
              aria-hidden
              className={`absolute left-[7px] top-2 h-full w-px md:left-0 md:top-[7px] md:h-px md:w-full ${
                f.state === "done" ? "bg-champagne/60" : "bg-ivory/12"
              }`}
            />
            <span
              aria-hidden
              className={`absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border md:top-0 ${
                f.state === "done"
                  ? "border-champagne bg-champagne"
                  : f.state === "current"
                    ? "border-champagne bg-obsidian"
                    : "border-ivory/25 bg-obsidian"
              }`}
            >
              {f.state === "current" && (
                <motion.span
                  className="absolute inset-[3px] rounded-full bg-champagne"
                  animate={{ opacity: [1, 0.35, 1] }}
                  transition={{ duration: 2.4, repeat: Infinity }}
                />
              )}
            </span>
            <p className={`pl-8 text-[11px] font-medium uppercase tracking-[0.18em] md:pl-0 md:pt-7 ${f.state === "ahead" ? "text-graphite" : "text-ivory"}`}>
              {String(i + 1).padStart(2, "0")} · {f.label}
            </p>
            <p className="mt-2 pl-8 text-[11px] leading-relaxed text-stone md:pl-0 num-tabular">{f.note}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="grid gap-x-16 lg:grid-cols-2">
      {items.map((f) => (
        <details key={f.q} className="group border-t border-ivory/10 last:border-b [&_summary::-webkit-details-marker]:hidden">
          <summary data-cursor="" className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 transition-colors hover:text-champagne [&]:text-ivory">
            <span className="text-[13px] font-medium uppercase tracking-[0.14em]">{f.q}</span>
            <span aria-hidden className="font-display text-xl leading-none text-champagne transition-transform duration-500 group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="max-w-lg pb-6 text-sm leading-relaxed text-stone">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
