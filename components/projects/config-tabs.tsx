"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Config } from "@/lib/types";
import { cr } from "@/lib/utils";
import { FloorPlanViewer } from "@/components/shared/floorplan";
import { useEnquiry } from "@/components/global/enquiry";

export function ConfigPanels({ configs, projectName }: { configs: Config[]; projectName: string }) {
  const [active, setActive] = useState(0);
  const enquiry = useEnquiry();
  const c = configs[active];

  return (
    <div>
      <div className="grid gap-px border border-ivory/10 bg-ivory/10 sm:grid-cols-2 lg:grid-cols-4">
        {configs.map((cfg, i) => (
          <button
            key={cfg.label}
            type="button"
            onClick={() => setActive(i)}
            aria-expanded={i === active}
            data-cursor=""
            className={`flex min-h-[168px] flex-col justify-between p-6 text-left transition-colors duration-500 ${
              i === active ? "bg-charcoal" : "bg-obsidian hover:bg-ink"
            }`}
          >
            <div>
              <p className={`font-display text-[clamp(1.5rem,2vw,2rem)] leading-none ${i === active ? "text-champagne" : "text-ivory"}`}>
                {cfg.label}
              </p>
              <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-stone num-tabular">{cfg.area}</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-stone num-tabular">{cr(cfg.priceCr)}+</p>
            </div>
            <span className={`mt-5 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.22em] ${i === active ? "text-champagne" : "text-graphite"}`}>
              {i === active ? "VIEWING PLAN" : "VIEW FLOOR PLAN"} <span aria-hidden>→</span>
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <dl className="mt-12 grid grid-cols-2 border-y border-ivory/10 md:grid-cols-5">
            {[
              ["AREA", c.area],
              ["PRICE", cr(c.priceCr, "+")],
              ["VIEW", c.view],
              ["AVAILABILITY", c.availability],
              ["FACING", ["EAST", "NORTH-EAST", "WEST", "NORTH"][c.seed % 4]],
            ].map(([k, v]) => (
              <div key={k} className="py-6 md:pr-6 [&:not(:first-child)]:md:border-l [&:not(:first-child)]:md:border-ivory/10 [&:not(:first-child)]:md:pl-6">
                <dt className="label mb-2">{k}</dt>
                <dd className="font-display text-xl leading-tight text-ivory num-tabular">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10">
            <FloorPlanViewer
              seed={c.seed}
              label={`${c.label} · ${c.area}`}
              onRequest={() => enquiry.open({ project: projectName, interest: "FLOOR PLANS" })}
            />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
