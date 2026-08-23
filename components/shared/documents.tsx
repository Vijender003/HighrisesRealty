"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, FileText, ExternalLink } from "lucide-react";
import type { Project } from "@/lib/types";
import { documentSet } from "@/lib/derive";
import { useEnquiry } from "@/components/global/enquiry";
import { lockScroll } from "@/lib/utils";

export function DocumentsDrawer({ project }: { project: Project }) {
  const [openState, setOpenState] = useState(false);
  const enquiry = useEnquiry();
  const docs = documentSet(project);

  useEffect(() => {
    lockScroll(openState);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpenState(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [openState]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenState(true)}
        data-cursor=""
        className="group inline-flex items-center gap-3 border border-ivory/15 px-6 py-4 transition-colors duration-500 hover:border-champagne"
      >
        <FileText size={14} strokeWidth={1.5} className="text-stone group-hover:text-champagne transition-colors" />
        <span className="text-[10px] uppercase tracking-[0.26em] text-ivory group-hover:text-champagne transition-colors">
          DOCUMENT CENTER
        </span>
      </button>

      <AnimatePresence>
        {openState && (
          <>
            <motion.button
              aria-label="Close documents"
              className="fixed inset-0 z-[106] bg-obsidian/75 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpenState(false)}
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Document center"
              className="fixed right-0 top-0 z-[112] flex h-full w-full max-w-[480px] flex-col border-l border-ivory/10 bg-charcoal"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-start justify-between px-8 pt-9 md:px-11">
                <div>
                  <p className="label-champagne mb-3">{project.name}</p>
                  <h2 className="display-md text-ivory">DOCUMENTS.</h2>
                  <p className="mt-4 max-w-xs text-[12px] leading-relaxed text-stone">
                    Downloads are enabled only where documents genuinely exist. Everything else is
                    requested directly through the desk.
                  </p>
                </div>
                <button type="button" onClick={() => setOpenState(false)} aria-label="Close" className="mt-1 flex h-10 w-10 items-center justify-center border border-ivory/15 text-stone transition-colors hover:text-ivory">
                  <X size={15} strokeWidth={1.5} />
                </button>
              </div>

              <ul className="mt-10 flex-1 px-8 md:px-11">
                {docs.map((d) => (
                  <li key={d.name} className="grid grid-cols-[1fr_auto] items-center gap-4 border-t border-ivory/10 py-5 last:border-b">
                    <div>
                      <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-ivory">{d.name}</p>
                      <p className={`mt-1.5 text-[10px] uppercase tracking-[0.18em] ${d.status === "NOT AVAILABLE" ? "text-graphite" : "text-champagne"}`}>
                        {d.status}
                      </p>
                    </div>
                    {d.action === "rera" && (
                      <a
                        href="https://haryanarera.gov.in"
                        target="_blank"
                        rel="noreferrer"
                        data-cursor=""
                        className="inline-flex items-center gap-2 border border-ivory/20 px-5 py-2.5 text-[9px] uppercase tracking-[0.2em] text-stone transition-colors hover:border-champagne hover:text-champagne"
                      >
                        VERIFY <ExternalLink size={11} strokeWidth={1.5} />
                      </a>
                    )}
                    {(d.action === "request" || d.action === "viewer") && (
                      <button
                        type="button"
                        data-cursor=""
                        onClick={() => {
                          setOpenState(false);
                          enquiry.open({
                            project: project.name,
                            interest: d.action === "viewer" ? "FLOOR PLANS" : "PRICE & AVAILABILITY",
                          });
                        }}
                        className="border border-ivory/20 px-5 py-2.5 text-[9px] uppercase tracking-[0.2em] text-stone transition-colors hover:border-champagne hover:text-champagne"
                      >
                        REQUEST
                      </button>
                    )}
                  </li>
                ))}
              </ul>

              <p className="px-8 pb-10 text-[10px] leading-relaxed text-graphite md:px-11">
                THE GURGAON hosts no developer documents itself. Always verify titles and
                approvals against original filings before transacting.
              </p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
