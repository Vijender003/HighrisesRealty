import Link from "next/link";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal, RevealLines } from "./reveal";

export function SectionHead({
  index,
  label,
  titleLines,
  className,
}: {
  index?: string;
  label?: string;
  titleLines: string[];
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      {(index || label) && (
        <Reveal>
          <div className="flex items-baseline gap-4">
            {index && <span className="label-champagne num-tabular">{index}</span>}
            {label && <span className="label">{label}</span>}
            <span className="h-px w-16 bg-ivory/20" aria-hidden />
          </div>
        </Reveal>
      )}
      <h2 className="display-lg text-ivory">
        <RevealLines lines={titleLines} />
      </h2>
    </div>
  );
}

export function DataBlock({
  value,
  label,
  accent,
  className,
}: {
  value: string;
  label: string;
  accent?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <span
        className={cn(
          "font-display leading-none num-tabular",
          accent ? "text-champagne" : "text-ivory",
          "text-[clamp(1.6rem,2.6vw,2.4rem)]"
        )}
      >
        {value}
      </span>
      <span className="label">{label}</span>
    </div>
  );
}

export function ArrowLink({
  href,
  children,
  onClick,
  className,
}: {
  href?: string;
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  const inner = (
    <span className="group inline-flex items-center gap-3">
      <span className="label-ivory group-hover:text-champagne transition-colors duration-500">
        {children}
      </span>
      <span
        aria-hidden
        className="inline-block h-px w-10 bg-ivory/40 transition-all duration-500 group-hover:w-14 group-hover:bg-champagne"
      />
    </span>
  );
  const cls = cn("inline-flex", className);
  if (href)
    return (
      <Link href={href} className={cls} data-cursor="">
        {inner}
      </Link>
    );
  return (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
