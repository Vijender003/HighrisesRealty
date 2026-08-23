"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { lockScroll } from "@/lib/utils";

const CAPTIONS = ["EXTERIOR", "INTERIOR", "INTERIOR", "AMENITIES", "LANDSCAPE"];

export function Gallery({ images, name }: { images: string[]; name: string }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const close = useCallback(() => setOpenIdx(null), []);
  const step = useCallback(
    (d: number) => setOpenIdx((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length]
  );

  useEffect(() => {
    lockScroll(openIdx !== null);
    if (openIdx === null) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [openIdx, close, step]);

  const spans = [
    "md:col-span-7 aspect-[16/10]",
    "md:col-span-5 aspect-[4/3]",
    "md:col-span-5 aspect-[3/4]",
    "md:col-span-7 aspect-[16/10]",
    "md:col-span-12 aspect-[21/9]",
  ];

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {images.map((img, i) => (
          <button
            key={img}
            type="button"
            onClick={() => setOpenIdx(i)}
            data-cursor="VIEW"
            aria-label={`Open image ${i + 1} of ${images.length}`}
            className={`group relative w-full overflow-hidden bg-charcoal ${spans[i % spans.length]}`}
          >
            <Image
              src={img}
              alt={`${name} — view ${i + 1}`}
              fill
              loading="lazy"
              sizes="(max-width:768px) 100vw, 55vw"
              className="object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-4 left-4 border border-ivory/15 bg-obsidian/50 px-3 py-1.5 text-[8px] uppercase tracking-[0.2em] text-stone opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100">
              {CAPTIONS[i % CAPTIONS.length]}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {openIdx !== null && (
          <motion.div
            className="fixed inset-0 z-[118] flex flex-col bg-obsidian/97"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
          >
            <div className="flex items-center justify-between px-6 py-5 md:px-10">
              <p className="label num-tabular">
                {String(openIdx + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")} ·{" "}
                <span className="text-champagne">{CAPTIONS[openIdx % CAPTIONS.length]}</span>
              </p>
              <button type="button" onClick={close} aria-label="Close viewer" className="flex h-10 w-10 items-center justify-center border border-ivory/20 text-stone transition-colors hover:border-champagne hover:text-champagne">
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>
            <div className="relative flex flex-1 items-center justify-center overflow-hidden px-14 pb-14 md:px-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={openIdx}
                  className="relative h-full w-full"
                  initial={{ opacity: 0, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Image src={images[openIdx]} alt={`${name} — view ${openIdx + 1}`} fill sizes="90vw" className="object-contain" />
                </motion.div>
              </AnimatePresence>
              <button type="button" onClick={() => step(-1)} aria-label="Previous" data-cursor="" className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-ivory/15 bg-obsidian/60 text-stone backdrop-blur-sm transition-colors hover:border-champagne hover:text-champagne">
                <ChevronLeft size={18} strokeWidth={1.5} />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next" data-cursor="" className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-ivory/15 bg-obsidian/60 text-stone backdrop-blur-sm transition-colors hover:border-champagne hover:text-champagne">
                <ChevronRight size={18} strokeWidth={1.5} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
