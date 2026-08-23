"use client";

import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from "react";

type AppState = {
  saved: string[];
  compare: string[];
  viewed: string[];
  toggleSaved: (slug: string) => void;
  toggleCompare: (slug: string) => void;
  isSaved: (slug: string) => boolean;
  isCompared: (slug: string) => boolean;
  removeSaved: (slug: string) => void;
  clearCompare: () => void;
};

const Ctx = createContext<AppState | null>(null);

function read(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(key) ?? "[]");
  } catch {
    return [];
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<string[]>([]);
  const [compare, setCompare] = useState<string[]>([]);
  const [viewed, setViewed] = useState<string[]>([]);

  useEffect(() => {
    setSaved(read("tgr:saved"));
    setCompare(read("tgr:compare"));
    try {
      setViewed(JSON.parse(localStorage.getItem("tgr:viewed") ?? "[]"));
    } catch {}
    const syncViewed = () => {
      try {
        setViewed(JSON.parse(localStorage.getItem("tgr:viewed") ?? "[]"));
      } catch {}
    };
    window.addEventListener("tgr:viewed-changed", syncViewed);
    return () => window.removeEventListener("tgr:viewed-changed", syncViewed);
  }, []);

  const persist = (key: string, v: string[]) => {
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch {}
  };

  const toggleSaved = useCallback((slug: string) => {
    setSaved((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      persist("tgr:saved", next);
      return next;
    });
  }, []);

  const removeSaved = useCallback(
    (slug: string) => {
      setSaved((prev) => {
        const next = prev.filter((s) => s !== slug);
        persist("tgr:saved", next);
        return next;
      });
    },
    []
  );

  const toggleCompare = useCallback((slug: string) => {
    setCompare((prev) => {
      let next: string[];
      if (prev.includes(slug)) next = prev.filter((s) => s !== slug);
      else if (prev.length >= 4) next = [...prev.slice(1), slug];
      else next = [...prev, slug];
      persist("tgr:compare", next);
      return next;
    });
  }, []);

  const clearCompare = useCallback(() => {
    setCompare([]);
    persist("tgr:compare", []);
  }, []);

  const value: AppState = {
    saved,
    compare,
    viewed,
    toggleSaved,
    toggleCompare,
    isSaved: (s) => saved.includes(s),
    isCompared: (s) => compare.includes(s),
    removeSaved,
    clearCompare,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp outside provider");
  return ctx;
}
