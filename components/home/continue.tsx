"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/lib";
import { cr } from "@/lib/utils";

export function ContinueStrip() {
  const [slugs, setSlugs] = useState<string[]>([]);

  useEffect(() => {
    try {
      setSlugs(JSON.parse(localStorage.getItem("tgr:viewed") ?? "[]").slice(0, 3));
    } catch {}
  }, []);

  const list = slugs.map((s) => projects.find((p) => p.slug === s)).filter(Boolean) as typeof projects;
  if (!list.length) return null;

  return (
    <section aria-label="Recently viewed" className="border-b border-ivory/10 bg-ink py-10">
      <div className="container-x flex flex-wrap items-center gap-x-10 gap-y-6">
        <p className="label-champagne shrink-0">CONTINUE WHERE YOU LEFT</p>
        <div className="flex flex-1 flex-wrap gap-8">
          {list.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} data-cursor="" className="group flex items-center gap-4">
              <span className="relative block h-12 w-16 shrink-0 overflow-hidden bg-charcoal">
                <Image src={p.images[0]} alt="" fill sizes="64px" className="object-cover opacity-80 transition-opacity group-hover:opacity-100" />
              </span>
              <span>
                <span className="block font-display text-base leading-tight text-ivory group-hover:text-champagne transition-colors">{p.name}</span>
                <span className="text-[9px] uppercase tracking-[0.18em] text-graphite num-tabular">{cr(p.startingCr, "+")} · {p.sector}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
