"use client";

import Link from "next/link";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="container-x flex min-h-[80svh] flex-col items-start justify-center pb-32 pt-44">
      <p className="label-champagne mb-8">ERROR</p>
      <h1 className="display-lg text-ivory">
        <span className="block">SOMETHING</span>
        <span className="block">WENT OFF COURSE.</span>
      </h1>
      <p className="mt-8 max-w-md text-sm leading-relaxed text-stone">
        We couldn't load this information right now. The desk has been notified.
      </p>
      <div className="mt-12 flex flex-wrap gap-4">
        <button type="button" onClick={reset} data-cursor="" className="bg-ivory px-9 py-5 text-[11px] font-semibold uppercase tracking-[0.26em] text-obsidian transition-colors hover:bg-champagne">
          TRY AGAIN
        </button>
        <Link href="/" data-cursor="" className="border border-ivory/25 px-9 py-5 text-[10px] uppercase tracking-[0.24em] text-ivory transition-colors hover:border-champagne hover:text-champagne">
          GO BACK
        </Link>
      </div>
    </section>
  );
}
