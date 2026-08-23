"use client";

import { motion } from "framer-motion";
import { inr } from "@/lib/utils";

export function LineChart({
  points,
  height = 300,
  accent = "#C8AA72",
  showLabels = true,
}: {
  points: { label: string; psf: number }[];
  height?: number;
  accent?: string;
  showLabels?: boolean;
}) {
  const W = 760;
  const H = 320;
  const PADX = 8;
  const PADY = 26;
  const vals = points.map((p) => p.psf);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const span = max - min || 1;
  const xy = (i: number, v: number): [number, number] => [
    PADX + (i * (W - PADX * 2)) / Math.max(points.length - 1, 1),
    PADY + (1 - (v - min) / span) * (H - PADY * 2),
  ];
  const coords = points.map((p, i) => xy(i, p.psf));
  const path = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ");
  const area = `${path} L${coords[coords.length - 1][0]},${H} L${coords[0][0]},${H} Z`;
  const first = points[0].psf;
  const last = points[points.length - 1].psf;
  const delta = Math.round(((last - first) / first) * 100);

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ maxHeight: height }} role="img" aria-label={`Price trend from ${inr(first)} to ${inr(last)} per square foot`}>
        <defs>
          <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.14" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((t) => (
          <line key={t} x1={PADX} x2={W - PADX} y1={PADY + t * (H - PADY * 2)} y2={PADY + t * (H - PADY * 2)} stroke="rgba(242,239,232,0.06)" strokeWidth="1" />
        ))}
        <motion.path d={area} fill="url(#chartFill)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.4 }} />
        <motion.path
          d={path}
          fill="none"
          stroke={accent}
          strokeWidth="1.75"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
        />
        {coords.map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r={i === coords.length - 1 ? 4 : 2.5}
            fill={i === coords.length - 1 ? accent : "#F2EFE8"}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 + i * 0.18 }}
          />
        ))}
        <text x={coords[coords.length - 1][0] - 6} y={coords[coords.length - 1][1] - 14} textAnchor="end" fontSize="15" letterSpacing="2" fill="#C8AA72">
          +{delta}%
        </text>
      </svg>
      {showLabels && (
        <div className="mt-3 flex justify-between border-t border-ivory/10 pt-3">
          {points.map((p) => (
            <span key={p.label} className="text-[9px] uppercase tracking-[0.18em] text-ash md:text-[10px]">
              {p.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function MiniBars({ values }: { values: { label: string; v: number; hint: string }[] }) {
  const max = Math.max(...values.map((v) => v.v));
  return (
    <ul className="flex flex-col gap-5">
      {values.map((row, i) => (
        <li key={row.label}>
          <div className="mb-2 flex items-baseline justify-between">
            <span className="text-[10px] uppercase tracking-[0.2em] text-stone">{row.label}</span>
            <span className="font-display text-base text-ivory num-tabular">{row.hint}</span>
          </div>
          <div className="h-px w-full bg-ivory/10">
            <motion.div
              className="h-px bg-champagne"
              initial={{ width: 0 }}
              whileInView={{ width: `${(row.v / max) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
