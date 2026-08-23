"use client";

import { useEnquiry } from "./enquiry";
import { Magnetic } from "@/components/system/magnetic";

export function EnquiryButton({
  project,
  interest,
  variant = "ghost",
  label = "ENQUIRE",
}: {
  project?: string;
  interest?: string;
  variant?: "ghost" | "solid" | "link";
  label?: string;
}) {
  const { open } = useEnquiry();

  if (variant === "solid")
    return (
      <button
        type="button"
        onClick={() => open({ project, interest })}
        data-cursor=""
        className="group flex w-full items-center justify-between bg-ivory px-7 py-5 text-obsidian transition-colors duration-500 hover:bg-champagne"
      >
        <span className="text-[11px] font-semibold uppercase tracking-[0.28em]">{label}</span>
        <span aria-hidden className="font-display text-xl leading-none">
          →
        </span>
      </button>
    );

  if (variant === "link")
    return (
      <button
        type="button"
        onClick={() => open({ project, interest })}
        data-cursor=""
        className="label-champagne transition-colors hover:text-bronze"
      >
        {label} →
      </button>
    );

  return (
    <Magnetic strength={0.18}>
      <button
        type="button"
        onClick={() => open({ project, interest })}
        data-cursor=""
        className="border border-ivory/25 px-7 py-3.5 text-[10px] uppercase tracking-[0.24em] text-ivory transition-colors duration-500 hover:border-champagne hover:text-champagne"
      >
        {label}
      </button>
    </Magnetic>
  );
}
