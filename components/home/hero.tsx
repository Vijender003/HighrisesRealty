"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { Search as SearchIcon } from "lucide-react";
import { openSearch } from "@/components/global/search";
import { Lines } from "@/components/system/reveal";
import { useIntroDone } from "@/components/system/intro";

const CHIPS = [
  { label: "NEW LAUNCHES", href: "/projects?status=NEW+LAUNCH" },
  { label: "LUXURY", href: "/projects?q=luxury" },
  { label: "READY TO MOVE", href: "/projects?status=READY+TO+MOVE" },
  { label: "INVESTMENT", href: "/projects?q=investment" },
  { label: "GOLF COURSE", href: "/locations/golf-course-road" },
  { label: "DWARKA EXPRESSWAY", href: "/locations/dwarka-expressway" },
  { label: "UNDER ₹2 CR", href: "/projects?budget=1-2" },
  { label: "₹2–5 CR", href: "/projects?budget=2-4" },
  { label: "₹5 CR+", href: "/projects?budget=7+" },
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 40, damping: 20 });
  const y = useSpring(my, { stiffness: 40, damping: 20 });
  const rm = useReducedMotion();
  const introDone = useIntroDone();

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden"
      onMouseMove={(e) => {
        if (rm || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width - 0.5) * -14);
        my.set(((e.clientY - r.top) / r.height - 0.5) * -10);
      }}
    >
      <motion.div className="absolute inset-[-3%]" style={rm ? undefined : { x, y }} aria-hidden>
        <div className="relative h-full w-full">
          <Image
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=2400&q=80&auto=format&fit=crop"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-70"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/35 to-obsidian" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/60 via-transparent to-obsidian/40" />
      </motion.div>

      <div className="container-x relative z-10 pb-14 pt-36 md:pb-20">
        <motion.p
          className="label-champagne mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: introDone ? 1 : 0 }}
          transition={{ duration: 1 }}
        >
          GURGAON · EST. MARKET INTELLIGENCE
        </motion.p>

        <h1 className="display-xl text-ivory">
          <Lines
            lines={["GURGAON,", "AT YOUR", "FINGERTIPS."]}
            start={introDone}
            delay={0.15}
            lineClassName="text-ivory"
          />
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={introDone ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 max-w-xl text-sm leading-relaxed text-stone md:text-base"
        >
          Explore Gurgaon's most significant residential and commercial addresses — projects,
          prices, floor plans, developers, locations, amenities and market intelligence.
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={introDone ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 max-w-3xl"
        >
          <button
            type="button"
            onClick={() => openSearch()}
            data-cursor=""
            aria-label="Open search"
            className="group flex w-full items-center gap-5 border border-ivory/20 bg-obsidian/50 px-6 py-5 text-left backdrop-blur-md transition-all duration-500 hover:border-champagne/70 hover:bg-obsidian/70 md:px-8"
          >
            <SearchIcon size={17} strokeWidth={1.5} className="shrink-0 text-champagne" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-stone transition-colors group-hover:text-ivory md:text-xs">
              SEARCH PROJECT, SECTOR, DEVELOPER OR LOCATION
            </span>
            <span className="ml-auto hidden shrink-0 border border-ivory/15 px-2.5 py-1 text-[9px] tracking-[0.2em] text-ash md:block">
              ⌘K
            </span>
          </button>

          <div className="mt-5 flex flex-wrap gap-2">
            {CHIPS.map((c) => (
              <Link
                key={c.label}
                href={c.href}
                data-cursor=""
                className="border border-ivory/12 bg-obsidian/30 px-4 py-2 text-[9px] uppercase tracking-[0.18em] text-stone backdrop-blur-sm transition-colors duration-300 hover:border-ivory/40 hover:text-ivory md:text-[10px]"
              >
                {c.label}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        className="pointer-events-none absolute bottom-6 right-8 hidden flex-col items-center gap-3 lg:flex"
        initial={{ opacity: 0 }}
        animate={introDone ? { opacity: 1 } : {}}
        transition={{ delay: 1.4, duration: 1 }}
      >
        <span className="text-[9px] uppercase tracking-mega text-ash [writing-mode:vertical-lr]">
          SCROLL
        </span>
        <span className="block h-14 w-px overflow-hidden bg-ivory/15">
          <motion.span
            className="block h-6 w-px bg-champagne"
            animate={{ y: [-24, 56] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
