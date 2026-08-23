"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { markets } from "@/lib";
import { findAddresses, FindAnswers } from "@/lib";
import { cr, cn } from "@/lib/utils";

const STEPS = [
  {
    key: "budget" as const,
    kicker: "QUESTION 01",
    q: ["WHAT KIND OF", "ADDRESS ARE YOU", "LOOKING FOR?"],
    options: [
      { v: "1-2", l: "₹1–2 CR" },
      { v: "2-4", l: "₹2–4 CR" },
      { v: "4-7", l: "₹4–7 CR" },
      { v: "7+", l: "₹7 CR+" },
    ],
  },
  {
    key: "priority" as const,
    kicker: "QUESTION 02",
    q: ["WHAT IS YOUR", "COMFORT ZONE?"],
    options: [
      { v: "LOCATION", l: "LOCATION" },
      { v: "LUXURY", l: "LUXURY" },
      { v: "SPACE", l: "SPACE" },
      { v: "INVESTMENT", l: "INVESTMENT" },
      { v: "CONNECTIVITY", l: "CONNECTIVITY" },
      { v: "COMMUNITY", l: "COMMUNITY" },
    ],
  },
  {
    key: "purpose" as const,
    kicker: "QUESTION 03",
    q: ["WHERE SHOULD", "GURGAON TAKE YOU?"],
    options: [
      { v: "END USE", l: "END USE — LIVE HERE" },
      { v: "INVESTMENT", l: "INVESTMENT" },
      { v: "RENTAL", l: "RENTAL INCOME" },
      { v: "SECOND HOME", l: "SECOND HOME" },
    ],
  },
  {
    key: "area" as const,
    kicker: "QUESTION 04",
    q: ["WHAT MATTERS", "MOST ABOUT PLACE?"],
    options: [...markets.map((m) => ({ v: m.slug, l: m.short })), { v: "none", l: "NO PREFERENCE" }],
  },
];

export default function FindPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<FindAnswers>({ budget: null, priority: null, purpose: null, area: null });
  const done = step >= STEPS.length;
  const results = done ? findAddresses(answers) : [];
  const current = STEPS[Math.min(step, STEPS.length - 1)];

  const choose = (key: keyof FindAnswers, v: string) => {
    setAnswers((a) => ({ ...a, [key]: v }) as FindAnswers);
    setTimeout(() => setStep((s) => s + 1), 280);
  };

  return (
    <section className="flex min-h-[100svh] flex-col pb-40 pt-32 md:pt-36">
      {!done && (
        <div className="container-x">
          <div className="flex items-baseline justify-between border-b border-ivory/10 pb-6">
            <p className="label-champagne">{current.kicker}</p>
            <p className="label num-tabular">
              {String(step + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
            </p>
          </div>
          <div className="mt-px h-px w-full bg-ivory/10">
            <motion.div
              className="h-px bg-champagne"
              animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>
      )}

      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="container-x flex flex-1 flex-col"
          >
            <h1 className="display-lg mt-16 text-ivory">
              {current.q.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </h1>
            <div className={cn("mt-14 grid gap-3", current.key === "priority" || current.key === "area" ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4")}>
              {current.options.map((o, i) => (
                <motion.button
                  key={o.v}
                  type="button"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => choose(current.key, o.v)}
                  data-cursor=""
                  className={cn(
                    "group flex min-h-24 items-center justify-between border px-6 py-5 text-left transition-colors duration-300",
                    answers[current.key] === o.v
                      ? "border-champagne bg-champagne/[0.06]"
                      : "border-ivory/15 hover:border-champagne hover:bg-ivory/[0.02]"
                  )}
                >
                  <span className={cn("text-[11px] uppercase tracking-[0.22em]", answers[current.key] === o.v ? "text-champagne" : "text-stone group-hover:text-ivory")}>
                    {o.l}
                  </span>
                  <span aria-hidden className={cn("font-display text-xl leading-none", answers[current.key] === o.v ? "text-champagne" : "text-graphite group-hover:text-champagne")}>
                    →
                  </span>
                </motion.button>
              ))}
            </div>
            <div className="mt-auto pt-14">
              <button type="button" disabled={!step} onClick={() => setStep((s) => Math.max(0, s - 1))} className={`text-[10px] uppercase tracking-[0.22em] ${step ? "text-stone hover:text-ivory" : "text-ash/40"}`}>
                ← BACK
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="container-x"
          >
            <p className="label-champagne mb-8 mt-16">YOUR RESULT</p>
            <h1 className="display-xl text-ivory">YOUR SHORTLIST.</h1>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-stone num-tabular">
              {results.length} addresses ranked against your answers — each with its reasoning shown.
              Nothing is hidden; disagree with any match and simply skip it.
            </p>

            <div className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-12 md:gap-y-8">
              {results.map(({ project, reasons }, i) => (
                <article
                  key={project.slug}
                  className={`group relative ${i % 4 === 0 ? "md:col-span-7 aspect-[16/9]" : "md:col-span-5 aspect-[4/3]"}`}
                  data-cursor="EXPLORE →"
                >
                  <Link href={`/projects/${project.slug}`} className="block">
                    <div className="relative w-full overflow-hidden bg-charcoal ring-1 ring-inset ring-[rgba(242,239,232,0.04)]">
                      <Image src={project.images[0]} alt={`${project.name}, ${project.sector}`} fill sizes="(max-width:768px) 100vw, 55vw" loading={i > 1 ? "lazy" : undefined} className="object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.03]" />
                      <span className="absolute left-4 top-4 border border-champagne/60 bg-obsidian/60 px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] text-champagne backdrop-blur-sm num-tabular">
                        MATCH {Math.min(99, project.score.total + 4)}%
                      </span>
                    </div>
                    <div className="mt-5">
                      <h2 className="font-display text-2xl leading-tight text-ivory md:text-3xl">{project.name}</h2>
                      <p className="label mt-1.5 num-tabular">
                        {project.sector} · {cr(project.startingCr, "+")} · {project.status}
                      </p>
                      <ul className="mt-4 flex flex-col gap-1.5">
                        {reasons.slice(0, 3).map((r) => (
                          <li key={r} className="flex gap-2.5 text-[12px] leading-relaxed text-stone">
                            <span className="mt-1.5 h-px w-3 shrink-0 bg-champagne" />{r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Link>
                </article>
              ))}
            </div>

            <div className="mt-20 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => {
                  setStep(0);
                  setAnswers({ budget: null, priority: null, purpose: null, area: null });
                }}
                data-cursor=""
                className="border border-ivory/25 px-8 py-4 text-[10px] uppercase tracking-[0.24em] text-ivory transition-colors hover:border-champagne hover:text-champagne"
              >
                RUN IT AGAIN
              </button>
              <Link href="/compare" data-cursor="" className="bg-ivory px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-obsidian transition-colors hover:bg-champagne">
                COMPARE YOUR RESULTS →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
