"use client";

import { motion } from "framer-motion";
import { ScorePart } from "@/lib/types";

export function ScoreRing({
  total,
  size = 220,
  className,
}: {
  total: number;
  size?: number;
  className?: string;
}) {
  const r = 42;
  const c = 2 * Math.PI * r;
  return (
    <div className={`relative ${className ?? ""}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(242,239,232,0.08)" strokeWidth="1.5" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="rgba(242,239,232,0.18)"
          strokeWidth="0.5"
          strokeDasharray="1 3"
        />
        <motion.circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="#C8AA72"
          strokeWidth="2"
          strokeLinecap="butt"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: c - (c * total) / 100 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display leading-none text-champagne num-tabular" style={{ fontSize: size * 0.26 }}>
          {total}
        </span>
        <span className="mt-1 text-[9px] uppercase tracking-mega text-stone">/ 100</span>
      </div>
    </div>
  );
}

export function ScoreBars({ parts }: { parts: ScorePart[] }) {
  return (
    <ul className="flex flex-col">
      {parts.map((p, i) => (
        <li key={p.k} className="grid grid-cols-[110px_1fr_44px] items-center gap-4 border-t border-ivory/10 py-3 md:grid-cols-[140px_1fr_48px]">
          <span className="text-[9px] uppercase tracking-[0.22em] text-stone md:text-[10px]">{p.k}</span>
          <span className="relative h-px bg-ivory/12">
            <motion.span
              className={`absolute left-0 top-0 h-px ${p.v >= 88 ? "bg-champagne" : "bg-ivory/80"}`}
              initial={{ width: 0 }}
              whileInView={{ width: `${p.v}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            />
          </span>
          <span className="text-right font-display text-lg leading-none text-ivory num-tabular">{p.v}</span>
        </li>
      ))}
    </ul>
  );
}
