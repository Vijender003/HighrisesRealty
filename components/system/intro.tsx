"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { lockScroll } from "@/lib/utils";

export function useIntroDone() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if ((window as any).__tgrIntroDone) {
      setDone(true);
      return;
    }
    const h = () => setDone(true);
    window.addEventListener("tgr:intro-done", h, { once: true });
    return () => window.removeEventListener("tgr:intro-done", h);
  }, []);
  return done;
}

export function Intro() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("tgr:intro");
    if (reduced || seen) {
      (window as any).__tgrIntroDone = true;
      window.dispatchEvent(new Event("tgr:intro-done"));
      setShow(false);
      return;
    }
    lockScroll(true);
    document.documentElement.classList.add("intro-lock");
    const t1 = setTimeout(() => {
      sessionStorage.setItem("tgr:intro", "1");
      (window as any).__tgrIntroDone = true;
      window.dispatchEvent(new Event("tgr:intro-done"));
      setShow(false);
      lockScroll(false);
    }, 2100);
    return () => {
      clearTimeout(t1);
      lockScroll(false);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-obsidian"
          exit={{ y: "-100%" }}
          transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden
        >
          <div className="flex flex-col items-center gap-5">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7 }}
              className="flex h-14 w-14 items-center justify-center border border-ivory/25"
            >
              <span className="font-display text-xl text-ivory">TG</span>
              <span className="absolute mt-8 h-px w-6 bg-champagne" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, letterSpacing: "0.9em" }}
              animate={{ opacity: 1, letterSpacing: "0.42em" }}
              transition={{ duration: 1.3, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="label-ivory pl-[0.42em]"
            >
              THE GURGAON
            </motion.div>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.4, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="h-px w-24 origin-left bg-champagne/70"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
