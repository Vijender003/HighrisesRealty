import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80svh] flex-col items-start justify-center pb-32 pt-44">
      <p className="label-champagne mb-8">404</p>
      <h1 className="display-lg text-ivory">
        <span className="block">NOTHING HERE.</span>
        <span className="block italic text-stone">YET.</span>
      </h1>
      <p className="mt-8 max-w-md text-sm leading-relaxed text-stone">
        This address doesn't exist — but the city has a few thousand that do.
      </p>
      <div className="mt-12 flex flex-wrap gap-4">
        <Link href="/projects" data-cursor="" className="bg-ivory px-9 py-5 text-[11px] font-semibold uppercase tracking-[0.26em] text-obsidian transition-colors hover:bg-champagne">
          EXPLORE PROJECTS →
        </Link>
        <Link href="/" data-cursor="" className="border border-ivory/25 px-9 py-5 text-[10px] uppercase tracking-[0.24em] text-ivory transition-colors hover:border-champagne hover:text-champagne">
          FRONT PAGE
        </Link>
      </div>
    </section>
  );
}
