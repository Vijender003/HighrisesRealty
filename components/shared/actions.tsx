"use client";

import { useApp } from "@/components/global/app-state";
import { Heart, Scale } from "lucide-react";
import { cn } from "@/lib/utils";

export function SaveButton({
  slug,
  className,
  labelled = false,
  onFlash,
}: {
  slug: string;
  className?: string;
  labelled?: boolean;
  onFlash?: () => void;
}) {
  const app = useApp();
  const on = app.isSaved(slug);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        app.toggleSaved(slug);
        if (!on && onFlash) onFlash();
      }}
      aria-pressed={on}
      aria-label={on ? "Remove from shortlist" : "Save to shortlist"}
      data-cursor=""
      className={cn(
        "flex items-center gap-2 transition-colors duration-300",
        on ? "text-champagne" : "text-ivory/80 hover:text-champagne",
        className
      )}
    >
      <Heart size={labelled ? 13 : 15} strokeWidth={1.5} fill={on ? "currentColor" : "none"} />
      {labelled && (
        <span className="text-[10px] uppercase tracking-[0.22em]">{on ? "SAVED" : "SAVE"}</span>
      )}
    </button>
  );
}

export function CompareToggle({
  slug,
  className,
  labelled = true,
}: {
  slug: string;
  className?: string;
  labelled?: boolean;
}) {
  const app = useApp();
  const on = app.isCompared(slug);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        app.toggleCompare(slug);
      }}
      aria-pressed={on}
      aria-label={on ? "Remove from comparison" : "Add to comparison"}
      title={on ? "Remove from comparison" : "Compare"}
      data-cursor=""
      className={cn(
        "flex items-center gap-2 transition-colors duration-300",
        on ? "text-champagne" : "text-stone hover:text-ivory",
        className
      )}
    >
      <Scale size={labelled ? 13 : 15} strokeWidth={1.5} />
      {labelled && (
        <span className="text-[10px] uppercase tracking-[0.22em]">
          {on ? "IN COMPARE" : "COMPARE"}
        </span>
      )}
    </button>
  );
}
