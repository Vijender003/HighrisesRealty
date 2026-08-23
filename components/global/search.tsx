"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search as SearchIcon, ArrowRight, CornerDownLeft } from "lucide-react";
import { searchAll, SearchResult } from "@/lib";
import { lockScroll } from "@/lib/utils";

const SUGGESTIONS = [
  "3 BHK under 4 crore",
  "Golf Course Extension",
  "ready to move luxury",
  "Dwarka Expressway new launch",
];

const GROUP_ORDER: SearchResult["group"][] = ["PROJECTS", "LOCATIONS", "DEVELOPERS", "ARTICLES"];

function readRecents(): string[] {
  try {
    return JSON.parse(localStorage.getItem("tgr:recent-searches") ?? "[]").slice(0, 4);
  } catch {
    return [];
  }
}

export function openSearch() {
  window.dispatchEvent(new Event("tgr:search"));
}

export function useSearchPalette(): [boolean, (v: boolean) => void] {
  const [openState, setOpen] = useState(false);
  useEffect(() => {
    const h = () => setOpen(true);
    window.addEventListener("tgr:search", h);
    return () => window.removeEventListener("tgr:search", h);
  }, []);
  return [openState, setOpen];
}

export function SearchPalette({
  openState,
  setOpen,
}: {
  openState: boolean;
  setOpen: (v: boolean) => void;
}) {
  const [q, setQ] = useState("");
  const [hi, setHi] = useState(0);
  const recents = useRef<string[]>([]);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => (q.trim() ? searchAll(q) : []), [q]);

  useEffect(() => {
    if (openState) {
      recents.current = readRecents();
      setQ("");
      setHi(0);
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [openState]);

  useEffect(() => {
    lockScroll(openState);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [openState, setOpen]);

  useEffect(() => setHi(0), [q]);

  const flat = useMemo(
    () =>
      GROUP_ORDER.flatMap((g) =>
        results.filter((r) => r.group === g).slice(0, 5).map((r) => ({ ...r, g }))
      ),
    [results]
  );

  const commit = (r?: { href: string }) => {
    const term = q.trim();
    if (term) {
      try {
        const next = [term, ...recents.current.filter((x) => x !== term)].slice(0, 6);
        localStorage.setItem("tgr:recent-searches", JSON.stringify(next));
      } catch {}
    }
    setOpen(false);
    if (r) router.push(r.href);
    else if (term) router.push(`/projects?q=${encodeURIComponent(term)}`);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHi((h) => Math.min(h + 1, flat.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHi((h) => Math.max(h - 1, 0));
    } else if (e.key === "Enter") {
      commit(flat[hi]);
    }
  };

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>("[data-hi='true']")?.scrollIntoView({ block: "nearest" });
  }, [hi]);

  const groups = GROUP_ORDER.map((g) => ({ g, items: results.filter((r) => r.group === g).slice(0, 5) })).filter(
    (x) => x.items.length
  );

  let cursor = -1;

  return (
    <AnimatePresence>
      {openState && (
        <motion.div
          className="fixed inset-0 z-[115] flex items-start justify-center px-4 pt-[11vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-obsidian/88 backdrop-blur-md" onClick={() => setOpen(false)} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search THE GURGAON"
            className="relative w-full max-w-2xl border border-ivory/12 bg-charcoal shadow-[0_40px_120px_rgba(0,0,0,0.75)]"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 16, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 border-b border-ivory/10 px-6 py-5">
              <SearchIcon size={17} strokeWidth={1.5} className="shrink-0 text-champagne" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="SEARCH GURGAON"
                className="w-full bg-transparent text-sm uppercase tracking-[0.14em] text-ivory placeholder:text-graphite"
                aria-label="Search Gurgaon — projects, sectors, developers, locations or natural language"
                role="combobox"
                aria-expanded={flat.length > 0}
                aria-activedescendant={flat[hi] ? `opt-${hi}` : undefined}
              />
              <button onClick={() => setOpen(false)} className="label text-graphite hover:text-stone" type="button">
                ESC
              </button>
            </div>

            <div ref={listRef} className="max-h-[54vh] overflow-y-auto">
              {!q && (
                <>
                  {recents.current.length > 0 && (
                    <div className="px-6 pb-2 pt-6">
                      <p className="label mb-3">RECENT</p>
                      <div className="flex flex-wrap gap-2">
                        {recents.current.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setQ(s)}
                            className="border border-ivory/10 px-4 py-2 text-[10px] uppercase tracking-[0.16em] text-stone transition-colors hover:border-champagne hover:text-champagne"
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="px-6 py-6">
                    <p className="label mb-3">TRY</p>
                    <ul>
                      {SUGGESTIONS.map((s, i) => (
                        <li key={s}>
                          <button
                            type="button"
                            onClick={() => setQ(s)}
                            className="group flex w-full items-center justify-between border-b border-ivory/8 py-3.5 text-left last:border-0"
                          >
                            <span className="font-display text-lg text-ivory group-hover:text-champagne transition-colors">{s}</span>
                            <ArrowRight size={13} strokeWidth={1.5} className="text-graphite group-hover:text-champagne" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              {q && !flat.length && (
                <div className="px-6 py-12 text-center">
                  <p className="font-display text-3xl text-ivory">NOTHING MATCHES THIS SEARCH.</p>
                  <p className="mx-auto mt-4 max-w-sm text-[13px] leading-relaxed text-stone">
                    Try widening the budget, naming a nearby corridor, or a developer's name.
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-2">
                    {["Golf Course Road", "under 2 crore", "Sansara"].map((s) => (
                      <button key={s} type="button" onClick={() => setQ(s)} className="border border-ivory/15 px-4 py-2 text-[10px] uppercase tracking-[0.16em] text-stone hover:border-champagne hover:text-champagne transition-colors">
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {groups.map(({ g, items }) => (
                <div key={g} className="border-b border-ivory/8 last:border-0">
                  <p className="label px-6 pb-2 pt-5">{g}</p>
                  {items.map((r) => {
                    cursor += 1;
                    const idx = cursor;
                    return (
                      <Link
                        id={`opt-${idx}`}
                        key={r.href + r.title}
                        href={r.href}
                        data-hi={idx === hi}
                        onClick={(e) => {
                          e.preventDefault();
                          commit(r);
                        }}
                        onMouseEnter={() => setHi(idx)}
                        className={`group flex items-center justify-between px-6 py-3.5 transition-colors ${idx === hi ? "bg-ivory/[0.06]" : ""}`}
                      >
                        <span>
                          <span className={`block font-display text-lg leading-tight transition-colors ${idx === hi ? "text-champagne" : "text-ivory"}`}>
                            {r.title}
                          </span>
                          <span className="mt-0.5 block text-[10px] uppercase tracking-[0.18em] text-graphite num-tabular">
                            {r.sub}
                          </span>
                        </span>
                        {idx === hi ? (
                          <CornerDownLeft size={13} strokeWidth={1.5} className="text-champagne" />
                        ) : (
                          <ArrowRight size={13} strokeWidth={1.5} className="text-graphite" />
                        )}
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-ivory/10 px-6 py-3 text-[9px] uppercase tracking-[0.18em] text-graphite">
              <span>↑↓ NAVIGATE · ↵ OPEN · ESC CLOSE</span>
              <span>THE GURGAON INTELLIGENCE</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
