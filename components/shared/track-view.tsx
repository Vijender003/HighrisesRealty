"use client";

import { useEffect } from "react";

export function TrackProjectView({ slug }: { slug: string }) {
  useEffect(() => {
    try {
      const prev: string[] = JSON.parse(localStorage.getItem("tgr:viewed") ?? "[]");
      const next = [slug, ...prev.filter((s) => s !== slug)].slice(0, 6);
      localStorage.setItem("tgr:viewed", JSON.stringify(next));
      window.dispatchEvent(new Event("tgr:viewed-changed"));
    } catch {}
  }, [slug]);
  return null;
}
