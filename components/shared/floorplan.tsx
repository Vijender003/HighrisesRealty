"use client";

import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

type Room = { x: number; y: number; w: number; h: number; name: string; sub?: string };

function buildPlan(seed: number, bhk: number): Room[] {
  const flip = seed % 2 === 0;
  const rooms: Room[] = [];
  const bedW = 250;
  const bedH = 200;
  const mainX = flip ? 60 : 430;

  rooms.push({ x: 60, y: 70, w: 370, h: 300, name: "LIVING", sub: "DINING" });
  rooms.push({ x: 60, y: 390, w: 180, h: 190, name: "KITCHEN" });
  rooms.push({ x: 250, y: 390, w: 180, h: 190, name: "UTILITY" });
  for (let i = 0; i < bhk; i++) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const bx = (flip ? 460 : 60) + col * (bedW + 20);
    const by = 70 + row * (bedH + 30);
    if (bx + bedW > 940) continue;
    rooms.push({
      x: bx,
      y: by,
      w: bedW,
      h: bedH,
      name: i === 0 ? "MASTER SUITE" : `BEDROOM ${i + 1}`,
    });
    if (i % 2 === 1 || i === bhk - 1) {
      rooms.push({ x: bx, y: by + bedH - 70, w: bedW, h: 0, name: "" });
    }
  }
  void mainX;
  return rooms;
}

export function FloorPlanSVG({ seed, label }: { seed: number; label: string }) {
  const bhk = Math.max(2, parseInt(label) || 2);
  const rooms = useMemo(() => buildPlan(seed, bhk), [seed, bhk]);
  const flip = seed % 2 === 0;

  return (
    <svg viewBox="0 0 1000 640" className="h-full w-full" role="img" aria-label={`Indicative floor plan — ${label}`}>
      <rect x="40" y="40" width="920" height="560" fill="none" stroke="rgba(242,239,232,0.55)" strokeWidth="3" />
      <rect x="46" y="46" width="908" height="548" fill="none" stroke="rgba(242,239,232,0.14)" strokeWidth="1" />
      {rooms
        .filter((r) => r.name)
        .map((r, i) => (
          <g key={i}>
            <rect x={r.x} y={r.y} width={r.w} height={r.h} fill="rgba(242,239,232,0.02)" stroke="rgba(242,239,232,0.28)" strokeWidth="1" />
            <text x={r.x + r.w / 2} y={r.y + r.h / 2 - 4} textAnchor="middle" fontSize="13" letterSpacing="3" fill="#F2EFE8" opacity="0.85">
              {r.name}
            </text>
            {r.sub && (
              <text x={r.x + r.w / 2} y={r.y + r.h / 2 + 16} textAnchor="middle" fontSize="11" letterSpacing="3" fill="#A7A198">
                {r.sub}
              </text>
            )}
          </g>
        ))}
      <line x1={flip ? 430 : 450} y1="46" x2={flip ? 430 : 450} y2="594" stroke="rgba(242,239,232,0.18)" strokeWidth="1" strokeDasharray="4 6" />
      <g transform="translate(880,86)">
        <circle r="22" fill="none" stroke="#C8AA72" strokeWidth="1" opacity="0.7" />
        <path d="M0,-14 L6,10 L0,4 L-6,10 Z" fill="#C8AA72" />
        <text y="-30" textAnchor="middle" fontSize="12" letterSpacing="2" fill="#C8AA72">N</text>
      </g>
      <g transform="translate(60,612)">
        <line x1="0" y1="0" x2="120" y2="0" stroke="#A7A198" strokeWidth="1" />
        <line x1="0" y1="-4" x2="0" y2="4" stroke="#A7A198" strokeWidth="1" />
        <line x1="120" y1="-4" x2="120" y2="4" stroke="#A7A198" strokeWidth="1" />
        <text x="132" y="4" fontSize="11" letterSpacing="2" fill="#A7A198">0 — 10 M</text>
      </g>
      <g transform="translate(940,600)" textAnchor="end">
        <text fontSize="11" letterSpacing="3" fill="#6E6A63">INDICATIVE PLAN · NOT TO SCALE</text>
        <text y="18" fontSize="10" letterSpacing="3" fill="#6E6A63">VERIFY WITH OFFICIAL DRAWINGS</text>
      </g>
    </svg>
  );
}

export function FloorPlanViewer({
  seed,
  label,
  onRequest,
}: {
  seed: number;
  label: string;
  onRequest?: () => void;
}) {
  const [zoom, setZoom] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const drag = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null);

  const clampZoom = (z: number) => Math.min(3, Math.max(1, z));

  return (
    <div>
      <div className="flex items-center justify-between border-b border-ivory/10 pb-4">
        <p className="label">{label} · FLOOR PLAN</p>
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Zoom out" onClick={() => setZoom((z) => clampZoom(z - 0.25))} className="flex h-9 w-9 items-center justify-center border border-ivory/15 text-stone transition-colors hover:border-champagne hover:text-champagne">
            <Minus size={14} strokeWidth={1.5} />
          </button>
          <span className="w-12 text-center text-[10px] tracking-[0.15em] text-stone num-tabular">{Math.round(zoom * 100)}%</span>
          <button type="button" aria-label="Zoom in" onClick={() => setZoom((z) => clampZoom(z + 0.25))} className="flex h-9 w-9 items-center justify-center border border-ivory/15 text-stone transition-colors hover:border-champagne hover:text-champagne">
            <Plus size={14} strokeWidth={1.5} />
          </button>
          <button type="button" aria-label="Reset view" onClick={() => { setZoom(1); setPos({ x: 0, y: 0 }); }} className="flex h-9 w-9 items-center justify-center border border-ivory/15 text-stone transition-colors hover:border-champagne hover:text-champagne">
            <RotateCcw size={13} strokeWidth={1.5} />
          </button>
          {onRequest && (
            <button type="button" onClick={onRequest} className="ml-3 hidden border border-champagne/50 px-5 py-2 text-[10px] uppercase tracking-[0.2em] text-champagne transition-colors hover:bg-champagne hover:text-obsidian md:block">
              REQUEST FULL SET
            </button>
          )}
        </div>
      </div>
      <div
        className="relative mt-4 aspect-[1000/640] overflow-hidden border border-ivory/10 bg-ink"
        data-cursor="ZOOM"
        onWheel={(e) => {
          e.preventDefault();
          setZoom((z) => clampZoom(z + (e.deltaY < 0 ? 0.25 : -0.25)));
        }}
        onPointerDown={(e) => {
          if (zoom <= 1) return;
          drag.current = { sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y };
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          setPos({
            x: drag.current.ox + (e.clientX - drag.current.sx),
            y: drag.current.oy + (e.clientY - drag.current.sy),
          });
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerLeave={() => (drag.current = null)}
      >
        <motion.div
          className={cn("h-full w-full", zoom > 1 && "cursor-grab active:cursor-grabbing")}
          animate={{ scale: zoom, x: pos.x, y: pos.y }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <FloorPlanSVG seed={seed} label={label} />
        </motion.div>
        <span className="pointer-events-none absolute bottom-3 left-4 text-[9px] uppercase tracking-[0.2em] text-ash">
          SCROLL TO ZOOM · DRAG TO PAN
        </span>
      </div>
    </div>
  );
}
