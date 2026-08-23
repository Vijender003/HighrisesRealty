"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { markets, developers } from "@/lib";
import { SORTS } from "@/lib/derive";
import { lockScroll } from "@/lib/utils";

const STATUSES = ["NEW LAUNCH", "UNDER CONSTRUCTION", "READY TO MOVE"];
const BUDGETS = [
  { v: "1-2", l: "₹1–2 CR" },
  { v: "2-4", l: "₹2–4 CR" },
  { v: "4-7", l: "₹4–7 CR" },
  { v: "7+", l: "₹7 CR+" },
];
const CONFIGS = ["2 BHK", "3 BHK", "4 BHK"];

const CHIP_LABELS: Record<string, string> = {
  budget: "BUDGET",
  market: "LOCATION",
  dev: "DEVELOPER",
  config: "CONFIG",
  status: "STATUS",
  q: "QUERY",
};

function labelFor(key: string, value: string): string {
  if (key === "budget") return BUDGETS.find((b) => b.v === value)?.l ?? value;
  if (key === "market") return markets.find((m) => m.slug === value)?.short ?? value;
  if (key === "dev") return developers.find((d) => d.slug === value)?.name ?? value;
  if (key === "status") return value === "READY TO MOVE" ? "READY" : value;
  return value;
}

export function FilterBar({ total }: { total: number }) {
  const router = useRouter();
  const sp = useSearchParams();
  const [drawer, setDrawer] = useState(false);
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    lockScroll(drawer);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [drawer]);

  const paramCount = useMemo(() => Object.keys(CHIP_LABELS).filter((k) => sp.get(k)).length, [sp]);

  const push = useCallback(
    (next: Record<string, string>) => {
      const usp = new URLSearchParams(sp.toString());
      for (const [k, v] of Object.entries(next)) {
        if (v) usp.set(k, v);
        else usp.delete(k);
      }
      router.push(`/projects?${usp.toString()}`, { scroll: false });
    },
    [router, sp]
  );

  const set = useCallback(
    (key: string, value: string) => {
      const next = new URLSearchParams(sp.toString());
      if (value) next.set(key, value);
      else next.delete(key);
      router.push(`/projects?${next.toString()}`, { scroll: false });
    },
    [router, sp]
  );

  const openDrawer = () => {
    const d: Record<string, string> = {};
    for (const k of Object.keys(CHIP_LABELS)) {
      const v = sp.get(k);
      if (v) d[k] = v;
    }
    setDraft(d);
    setDrawer(true);
  };

  const applyDraft = () => {
    const next: Record<string, string> = {};
    for (const k of Object.keys(CHIP_LABELS)) next[k] = draft[k] ?? "";
    push(next);
    setDrawer(false);
  };

  const chips = Object.keys(CHIP_LABELS).flatMap((k) => {
    const v = sp.get(k);
    return v ? [{ key: k, value: v }] : [];
  });

  const selCls =
    "cursor-pointer rounded-[4px] border border-ivory/15 bg-transparent px-4 py-2.5 text-[10px] uppercase tracking-[0.18em] text-stone transition-colors hover:border-ivory/40 hover:text-ivory focus:border-champagne";

  return (
    <>
      <div className="sticky top-[57px] z-40 border-b border-ivory/10 bg-obsidian/92 backdrop-blur-xl">
        <div className="container-x flex flex-wrap items-center gap-2 py-3.5">
          <button
            type="button"
            onClick={openDrawer}
            data-cursor=""
            className="flex items-center gap-3 border border-champagne/50 px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] text-champagne transition-colors duration-300 hover:bg-champagne hover:text-obsidian"
          >
            FILTER
            <span className="border-l border-champagne/40 pl-3 num-tabular">
              {paramCount || ""}
            </span>
          </button>

          <select
            aria-label="Sort listings"
            className={selCls}
            value={sp.get("sort") ?? "recommended"}
            onChange={(e) => set("sort", e.target.value)}
          >
            {SORTS.map((s) => (
              <option key={s.v} value={s.v} className="bg-charcoal">
                {s.l}
              </option>
            ))}
          </select>

          <div className="ml-auto flex items-center gap-4">
            {mounted && (
              <div role="group" aria-label="View mode" className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em]">
                {(["grid", "list"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={(sp.get("view") ?? "grid") === mode}
                    onClick={() => set("view", mode === "grid" ? "" : mode)}
                    data-cursor=""
                    className={`transition-colors ${(sp.get("view") ?? "grid") === mode ? "text-champagne" : "text-graphite hover:text-stone"}`}
                  >
                    {mode === "grid" ? "GRID — EDITORIAL" : "LIST — INTELLIGENCE"}
                  </button>
                ))}
              </div>
            )}
            <span className="label hidden num-tabular md:block">{total} ADDRESSES</span>
          </div>
        </div>

        {chips.length > 0 && (
          <div className="container-x flex flex-wrap items-center gap-2 pb-3.5">
            {chips.map(({ key, value }) => (
              <button
                key={key}
                type="button"
                onClick={() => set(key, "")}
                className="group inline-flex items-center gap-2 rounded-[4px] border border-ivory/20 px-3.5 py-1.5 text-[9px] uppercase tracking-[0.16em] text-stone transition-colors hover:border-champagne hover:text-champagne"
              >
                {labelFor(key, value)}
                <X size={11} strokeWidth={1.5} className="text-graphite group-hover:text-champagne" />
              </button>
            ))}
            <button
              type="button"
              onClick={() => router.push("/projects", { scroll: false })}
              className="px-2 py-1.5 text-[9px] uppercase tracking-[0.16em] text-graphite transition-colors hover:text-ivory"
            >
              CLEAR ALL ×
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {drawer && (
          <>
            <motion.button
              aria-label="Close filters"
              className="fixed inset-0 z-[104] bg-obsidian/70 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawer(false)}
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Filter projects"
              className="fixed inset-0 z-[108] flex-col overflow-y-auto bg-charcoal md:inset-y-0 md:left-auto md:right-0 md:flex md:w-full md:max-w-[460px] md:border-l md:border-ivory/10"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center justify-between px-7 pt-8 md:px-10">
                <p className="label-champagne">REFINE THE SEARCH</p>
                <button type="button" onClick={() => setDrawer(false)} aria-label="Close filters" className="flex h-10 w-10 items-center justify-center border border-ivory/15 text-stone transition-colors hover:text-ivory">
                  <X size={15} strokeWidth={1.5} />
                </button>
              </div>

              <div className="grow px-7 pb-8 pt-6 md:px-10">
                <FilterSection head="BUDGET" options={BUDGETS.map((b) => ({ v: b.v, l: b.l }))} value={draft.budget} onChange={(v) => setDraft((d) => ({ ...d, budget: d.budget === v ? "" : v }))} />
                <FilterSection head="LOCATION" options={markets.map((m) => ({ v: m.slug, l: m.short }))} value={draft.market} onChange={(v) => setDraft((d) => ({ ...d, market: d.market === v ? "" : v }))} />
                <FilterSection head="STATUS" options={STATUSES.map((s) => ({ v: s, l: s }))} value={draft.status} onChange={(v) => setDraft((d) => ({ ...d, status: d.status === v ? "" : v }))} />
                <FilterSection head="CONFIGURATION" options={CONFIGS.map((c) => ({ v: c, l: c }))} value={draft.config} onChange={(v) => setDraft((d) => ({ ...d, config: d.config === v ? "" : v }))} />
                <FilterSection head="DEVELOPER" options={developers.map((d) => ({ v: d.slug, l: d.name }))} value={draft.dev} onChange={(v) => setDraft((d) => ({ ...d, dev: d.dev === v ? "" : v }))} />
              </div>

              <div className="sticky bottom-0 border-t border-ivory/10 bg-charcoal px-7 py-5 md:px-10" style={{ paddingBottom: "calc(1.25rem + env(safe-area-inset-bottom))" }}>
                <button
                  type="button"
                  onClick={applyDraft}
                  data-cursor=""
                  className="group flex w-full items-center justify-between bg-ivory px-7 py-5 text-obsidian transition-colors duration-500 hover:bg-champagne"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.26em] num-tabular">
                    VIEW {total} PROJECTS
                  </span>
                  <span aria-hidden className="font-display text-xl leading-none">→</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function FilterSection({
  head,
  options,
  value,
  onChange,
}: {
  head: string;
  options: { v: string; l: string }[];
  value?: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset className="mb-9">
      <legend className="label mb-4">{head}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.v}
            type="button"
            aria-pressed={value === o.v}
            onClick={() => onChange(o.v)}
            className={`rounded-[4px] border px-4 py-2.5 text-[10px] uppercase tracking-[0.16em] transition-colors duration-300 ${
              value === o.v ? "border-champagne text-champagne" : "border-ivory/12 text-stone hover:border-ivory/35 hover:text-ivory"
            }`}
          >
            {o.l}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
