"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 320, damping: 30, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 320, damping: 30, mass: 0.5 });

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = (e.target as HTMLElement)?.closest?.("[data-cursor]") as HTMLElement | null;
      if (el) {
        const l = el.getAttribute("data-cursor") ?? "";
        setLabel(l === "" ? null : l);
        setActive(true);
      } else {
        const interactive = (e.target as HTMLElement)?.closest?.("a,button,input,select,textarea,[role=button]");
        setLabel(null);
        setActive(Boolean(interactive));
      }
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[130]"
      style={{ x: rx, y: ry }}
    >
      <motion.div
        className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-champagne"
        animate={{
          width: label ? 92 : active ? 44 : 10,
          height: label ? 92 : active ? 44 : 10,
          backgroundColor: label ? "rgba(200,170,114,0.92)" : "rgba(200,170,114,0)",
        }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        {label && (
          <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-obsidian">
            {label}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
