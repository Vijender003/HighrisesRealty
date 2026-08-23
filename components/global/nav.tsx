"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Heart, Menu, X } from "lucide-react";
import { useApp } from "./app-state";
import { useEnquiry } from "./enquiry";
import { openSearch, useSearchPalette, SearchPalette } from "./search";
import { lockScroll } from "@/lib/utils";
import { Magnetic } from "@/components/system/magnetic";

const CENTER = [
  { label: "PROJECTS", href: "/projects" },
  { label: "LOCATIONS", href: "/locations" },
  { label: "COMPARE", href: "/compare" },
  { label: "INSIGHTS", href: "/insights" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useSearchPalette();
  const enquiry = useEnquiry();
  const app = useApp();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, [setSearchOpen]);

  useEffect(() => {
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    lockScroll(menu);
  }, [menu]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-700 ${
          scrolled
            ? "border-b border-ivory/10 bg-obsidian/90 backdrop-blur-xl"
            : pathname !== "/"
              ? "border-b border-ivory/10 bg-obsidian"
              : "border-b border-transparent bg-transparent"
        }`}
      >
        <div
          className={`container-x flex items-center justify-between transition-all duration-700 ${
            scrolled ? "py-3.5" : "py-6"
          }`}
        >
          <Link href="/" aria-label="THE GURGAON — home" data-cursor="" className="group flex items-center gap-4">
            <span
              className={`flex items-center justify-center border transition-all duration-700 ${
                scrolled ? "h-8 w-8" : "h-10 w-10"
              } border-ivory/30 group-hover:border-champagne`}
            >
              <span className={`font-display text-ivory transition-all duration-700 ${scrolled ? "text-[11px]" : "text-xs"}`}>
                TG
              </span>
            </span>
            <span className="flex flex-col leading-none">
              <span
                className={`font-display text-ivory transition-all duration-700 ${
                  scrolled ? "text-sm tracking-[0.08em]" : "text-base tracking-[0.1em]"
                }`}
              >
                THE GURGAON
              </span>
              <span className="mt-1 text-[8px] uppercase tracking-mega text-stone">REAL ESTATE</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {CENTER.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                data-cursor=""
                className={`text-[10px] uppercase tracking-[0.22em] transition-colors duration-300 hover:text-champagne ${
                  pathname.startsWith(l.href) ? "text-champagne" : "text-ivory/75"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              data-cursor=""
              className="hidden items-center gap-2 text-ivory/75 transition-colors hover:text-champagne md:flex"
            >
              <Search size={15} strokeWidth={1.5} />
              <span className="text-[10px] uppercase tracking-[0.22em]">SEARCH</span>
            </button>
            <Link
              href="/saved"
              data-cursor=""
              aria-label="Saved projects"
              className="relative hidden text-ivory/75 transition-colors hover:text-champagne md:block"
            >
              <Heart size={15} strokeWidth={1.5} />
              {app.saved.length > 0 && (
                <span className="absolute -right-2.5 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-champagne px-1 text-[9px] font-semibold text-obsidian num-tabular">
                  {app.saved.length}
                </span>
              )}
            </Link>
            <Magnetic strength={0.2} className="hidden md:block">
              <button
                type="button"
                onClick={() => enquiry.open()}
                data-cursor=""
                className="border border-ivory/25 px-6 py-2.5 text-[10px] uppercase tracking-[0.24em] text-ivory transition-colors duration-500 hover:border-champagne hover:text-champagne"
              >
                ENQUIRE
              </button>
            </Magnetic>
            <button
              type="button"
              onClick={() => (menu ? setMenu(false) : setMenu(true))}
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              className="flex h-9 w-9 items-center justify-center border border-ivory/20 text-ivory lg:hidden"
            >
              {menu ? <X size={16} strokeWidth={1.5} /> : <Menu size={16} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.div
            className="fixed inset-0 z-[95] flex flex-col bg-obsidian pt-28 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <nav aria-label="Mobile primary" className="flex flex-col px-6">
              {[...CENTER, { label: "SAVED", href: "/saved" }, { label: "THE INDEX", href: "/#index" }, { label: "ABOUT", href: "/about" }].map(
                (l, i) => (
                  <motion.div
                    key={l.label}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 * i + 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setMenu(false)}
                      className="block border-b border-ivory/10 py-5 font-display text-4xl text-ivory active:text-champagne"
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                )
              )}
            </nav>
            <div className="mt-auto flex items-center justify-between border-t border-ivory/10 px-6 py-6">
              <button
                type="button"
                onClick={() => {
                  setMenu(false);
                  openSearch();
                }}
                className="label-ivory inline-flex items-center gap-2"
              >
                <Search size={14} strokeWidth={1.5} /> SEARCH
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenu(false);
                  enquiry.open();
                }}
                className="bg-ivory px-7 py-3.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-obsidian"
              >
                ENQUIRE
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchPalette openState={searchOpen} setOpen={setSearchOpen} />
    </>
  );
}
