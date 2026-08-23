"use client";

import { Phone, MessageCircle } from "lucide-react";
import { useApp } from "@/components/global/app-state";
import { useEnquiry, PHONE_TEL, WHATSAPP } from "@/components/global/enquiry";

export function ProjectActionBar({ name }: { name: string }) {
  const app = useApp();
  const enquiry = useEnquiry();
  const on = app.isSaved(name);

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[97] lg:hidden" style={{ paddingBottom: "calc(env(safe-area-inset-bottom))" }}>
        <div className="pointer-events-auto grid grid-cols-[1fr_1fr_1.4fr] border-t border-ivory/10 bg-obsidian/95 backdrop-blur-xl">
          <a href={PHONE_TEL} className="flex items-center justify-center gap-2 py-4 text-[10px] uppercase tracking-[0.2em] text-ivory">
            <Phone size={13} strokeWidth={1.5} /> CALL
          </a>
          <a
            href={WHATSAPP(`Hello THE GURGAON — I'd like to discuss ${name}.`)}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 border-x border-ivory/10 py-4 text-[10px] uppercase tracking-[0.2em] text-ivory"
          >
            <MessageCircle size={13} strokeWidth={1.5} /> WHATSAPP
          </a>
          <button
            type="button"
            onClick={() => enquiry.open({ project: name })}
            className="bg-champagne py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-obsidian"
          >
            ENQUIRE
          </button>
        </div>
      </div>

      <div className="fixed bottom-8 right-8 z-[60] hidden flex-col items-end gap-3 lg:flex">
        <button
          type="button"
          onClick={() => app.toggleSaved(name)}
          aria-pressed={app.isSaved(name)}
          data-cursor=""
          className={`border px-6 py-3 text-[10px] uppercase tracking-[0.22em] transition-colors duration-300 ${
            on ? "border-champagne text-champagne" : "border-ivory/20 bg-obsidian/80 text-stone backdrop-blur-md hover:border-ivory/50 hover:text-ivory"
          }`}
        >
          {app.isSaved(name) ? "SAVED ✓" : "SAVE"}
        </button>
      </div>
    </>
  );
}

export function ProjectActionsRow({ name }: { name: string }) {
  const app = useApp();
  const enquiry = useEnquiry();
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
      <button type="button" onClick={() => app.toggleSaved(name)} data-cursor="" className="label-ivory inline-flex items-center gap-2 transition-colors hover:text-champagne">
        {app.isSaved(name) ? "SAVED ✓" : "SAVE"}
      </button>
      <CompareInline slug={name} />
      <a href={PHONE_TEL} data-cursor="" className="label-ivory transition-colors hover:text-champagne">CALL</a>
      <a href={WHATSAPP(`Hello THE GURGAON — ${name}.`)} target="_blank" rel="noreferrer" data-cursor="" className="label-ivory transition-colors hover:text-champagne">
        WHATSAPP
      </a>
      <button type="button" onClick={() => enquiry.open({ project: name })} data-cursor="" className="ml-auto bg-ivory px-7 py-3.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-obsidian transition-colors hover:bg-champagne">
        ENQUIRE →
      </button>
    </div>
  );
}

function CompareInline({ slug }: { slug: string }) {
  const app = useApp();
  return (
    <button
      type="button"
      onClick={() => app.toggleCompare(slug)}
      aria-pressed={app.isCompared(slug)}
      data-cursor=""
      className={`text-[10px] font-medium uppercase tracking-[0.28em] transition-colors ${
        app.isCompared(slug) ? "text-champagne" : "text-ivory/90 hover:text-champagne"
      }`}
    >
      {app.isCompared(slug) ? "IN COMPARE ✓" : "COMPARE"}
    </button>
  );
}
