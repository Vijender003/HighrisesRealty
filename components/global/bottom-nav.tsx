"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Map, GitCompareArrows, Heart, Ellipsis } from "lucide-react";
import { useApp } from "./app-state";

const ITEMS = [
  { label: "EXPLORE", href: "/projects", icon: Compass },
  { label: "MAP", href: "/locations", icon: Map },
  { label: "COMPARE", href: "/compare", icon: GitCompareArrows },
  { label: "SAVED", href: "/saved", icon: Heart, badge: true },
  { label: "MORE", href: "/about", icon: Ellipsis },
];

export function BottomNav() {
  const pathname = usePathname();
  const app = useApp();
  if (/^\/projects\/[^/]+$/.test(pathname)) return null;

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-[96] border-t border-ivory/10 bg-obsidian/92 backdrop-blur-xl lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid grid-cols-5">
        {ITEMS.map(({ label, href, icon: Icon, badge }) => {
          const active = pathname.startsWith(href.split("#")[0]) && href !== "/#index" ? href !== "/about" || pathname === "/about" : false;
          return (
            <Link
              key={label}
              href={href}
              className={`relative flex flex-col items-center gap-1.5 py-3.5 ${
                active ? "text-champagne" : "text-stone"
              }`}
            >
              <span className="relative">
                <Icon size={17} strokeWidth={1.4} />
                {badge && app.saved.length > 0 && (
                  <span className="absolute -right-2 -top-1.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-champagne px-1 text-[8px] font-bold text-obsidian num-tabular">
                    {app.saved.length}
                  </span>
                )}
              </span>
              <span className="text-[8px] uppercase tracking-[0.22em]">{label}</span>
              {active && <span className="absolute top-0 h-px w-8 bg-champagne" />}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
