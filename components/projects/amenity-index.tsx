"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

export function AmenityIndex({
  amenities,
  images,
}: {
  amenities: { name: string; note: string }[];
  images: string[];
}) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <ul className="lg:col-span-7">
        {amenities.map((a, i) => (
          <li key={a.name} className="border-t border-ivory/10 last:border-b">
            <button
              type="button"
              onMouseEnter={() => setActive(i % Math.max(images.length, 1))}
              onFocus={() => setActive(i % Math.max(images.length, 1))}
              onClick={() => setActive(i % Math.max(images.length, 1))}
              data-cursor=""
              aria-pressed={active === i}
              className="group grid w-full grid-cols-[56px_1fr] items-start gap-4 py-6 text-left md:grid-cols-[72px_220px_1fr] md:gap-8"
            >
              <span className={`font-display text-lg num-tabular transition-colors ${active === i ? "text-champagne" : "text-ash"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className={`font-display text-2xl leading-tight transition-all duration-500 md:text-3xl ${
                  active === i ? "translate-x-2 text-ivory" : "text-stone"
                }`}
              >
                {a.name}
              </span>
              <span className={`col-span-2 max-w-md text-[13px] leading-relaxed transition-colors duration-500 md:col-span-1 ${active === i ? "text-stone" : "text-ash"}`}>
                {a.note}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="relative hidden aspect-[4/5] overflow-hidden border border-ivory/10 bg-ink lg:col-span-5 lg:block">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={active}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src={images[active % images.length]}
              alt={`${amenities[active]?.name ?? "Amenity"} visual`}
              fill
              sizes="40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent" />
            <p className="absolute bottom-6 left-6 label-ivory">{amenities[active]?.name}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
