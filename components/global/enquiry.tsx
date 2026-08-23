"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Phone, MessageCircle, ArrowRight, ArrowLeft } from "lucide-react";
import { lockScroll } from "@/lib/utils";

const INTERESTS = [
  "SITE VISIT",
  "PRICE & AVAILABILITY",
  "FLOOR PLANS",
  "INVESTMENT DISCUSSION",
  "CALLBACK",
];

type EnquiryCtx = {
  open: (opts?: { project?: string; interest?: string }) => void;
  close: () => void;
};

const Ctx = createContext<EnquiryCtx | null>(null);

export function useEnquiry() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useEnquiry outside provider");
  return ctx;
}

export const PHONE_DISPLAY = "+91 98100 00000";
export const PHONE_TEL = "tel:+919810000000";
export const WHATSAPP = (msg: string) =>
  `https://wa.me/919810000000?text=${encodeURIComponent(msg)}`;

const stepVariants = {
  initial: { opacity: 0, x: 28 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -22 },
};

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [openState, setOpen] = useState(false);
  const [project, setProject] = useState<string | undefined>();
  const [step, setStep] = useState(0);
  const [interest, setInterest] = useState(INTERESTS[0]);
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const open = useCallback((opts?: { project?: string; interest?: string }) => {
    setProject(opts?.project);
    if (opts?.interest) setInterest(opts.interest);
    setStep(0);
    setSent(false);
    setOpen(true);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    lockScroll(openState);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [openState, close]);

  return (
    <Ctx.Provider value={{ open, close }}>
      {children}
      <AnimatePresence>
        {openState && (
          <>
            <motion.button
              aria-label="Close enquiry"
              className="fixed inset-0 z-[105] bg-obsidian/75 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Start a conversation"
              className="fixed right-0 top-0 z-[110] flex h-full w-full max-w-[520px] flex-col overflow-y-auto border-l border-ivory/10 bg-charcoal"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-start justify-between px-8 pt-8 md:px-12 md:pt-10">
                <div>
                  <p className="label-champagne">{project ? project : "THE GURGAON"}</p>
                  <h2 className="display-md mt-4 text-ivory">
                    START A
                    <br />
                    CONVERSATION.
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={close}
                  className="mt-2 flex h-10 w-10 items-center justify-center border border-ivory/15 text-stone transition-colors hover:border-ivory/40 hover:text-ivory"
                  aria-label="Close"
                >
                  <X size={16} strokeWidth={1.5} />
                </button>
              </div>

              {sent ? (
                <div className="flex flex-1 flex-col items-start justify-center gap-6 px-8 py-16 md:px-12">
                  <span className="label-champagne">RECEIVED</span>
                  <p className="font-display text-5xl leading-none text-ivory">
                    CONSIDER IT
                    <br />
                    STARTED.
                  </p>
                  <p className="max-w-sm text-sm leading-relaxed text-stone">
                    Your request has been received. A member of our research desk will reach you
                    within one working day — usually much sooner.
                  </p>
                  <div className="flex gap-3 pt-2">
                    <a href={PHONE_TEL} className="label-ivory inline-flex items-center gap-2 border border-ivory/20 px-6 py-3 transition-colors hover:border-champagne hover:text-champagne">
                      <Phone size={13} strokeWidth={1.5} /> CALL NOW
                    </a>
                    <button type="button" onClick={close} className="label-ivory border border-ivory/20 px-6 py-3 transition-colors hover:border-ivory/50">
                      CONTINUE EXPLORING →
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  ref={formRef}
                  className="flex flex-1 flex-col px-8 pb-10 pt-8 md:px-12"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (step < 2) {
                      if (step === 1 && !formRef.current?.reportValidity()) return;
                      setStep(step + 1);
                      return;
                    }
                    const fd = new FormData(formRef.current!);
                    const lead = {
                      name: fd.get("name"),
                      phone: fd.get("phone"),
                      email: fd.get("email"),
                      message: fd.get("message"),
                      project: project ?? null,
                      interest,
                      source: typeof window !== "undefined" ? window.location.pathname : "/",
                      ts: new Date().toISOString(),
                    };
                    try {
                      const prev = JSON.parse(localStorage.getItem("tgr:leads") ?? "[]");
                      localStorage.setItem("tgr:leads", JSON.stringify([lead, ...prev]));
                    } catch {}
                    setSent(true);
                  }}
                >
                  <div className="mb-9 flex items-center gap-3" aria-hidden>
                    {[0, 1, 2].map((s) => (
                      <span key={s} className={`h-px w-14 transition-colors duration-500 ${s <= step ? "bg-champagne" : "bg-ivory/15"}`} />
                    ))}
                    <span className="label ml-2 num-tabular">{String(step + 1).padStart(2, "0")} / 03</span>
                  </div>

                  <AnimatePresence mode="wait">
                    {step === 0 && (
                      <motion.fieldset key="s0" {...stepVariants} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="flex grow flex-col">
                        <legend className="label mb-6">WHAT ARE YOU INTERESTED IN?</legend>
                        <div className="flex flex-col gap-2">
                          {INTERESTS.map((it) => (
                            <button
                              type="button"
                              key={it}
                              onClick={() => setInterest(it)}
                              aria-pressed={interest === it}
                              className={`flex items-center justify-between border px-5 py-4 text-left text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                                interest === it ? "border-champagne text-champagne" : "border-ivory/12 text-stone hover:border-ivory/35 hover:text-ivory"
                              }`}
                            >
                              {it}
                              <ArrowRight size={13} strokeWidth={1.5} className={interest === it ? "text-champagne" : "text-graphite"} />
                            </button>
                          ))}
                        </div>
                      </motion.fieldset>
                    )}

                    {step === 1 && (
                      <motion.div key="s1" {...stepVariants} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="flex grow flex-col gap-7">
                        <p className="label">HOW CAN WE REACH YOU?</p>
                        <label className="block">
                          <span className="label mb-3 block">NAME</span>
                          <input required name="name" autoComplete="name" placeholder="Your full name" className="w-full border-b border-ivory/15 bg-transparent pb-3 text-base text-ivory placeholder:text-graphite transition-colors focus:border-champagne" />
                        </label>
                        <label className="block">
                          <span className="label mb-3 block">PHONE</span>
                          <input required name="phone" type="tel" autoComplete="tel" placeholder="+91" className="w-full border-b border-ivory/15 bg-transparent pb-3 text-base text-ivory placeholder:text-graphite transition-colors focus:border-champagne num-tabular" />
                        </label>
                        <label className="block">
                          <span className="label mb-3 block">
                            EMAIL <span className="tracking-normal normal-case text-ash">(OPTIONAL)</span>
                          </span>
                          <input name="email" type="email" autoComplete="email" placeholder="you@example.com" className="w-full border-b border-ivory/15 bg-transparent pb-3 text-base text-ivory placeholder:text-graphite transition-colors focus:border-champagne" />
                        </label>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div key="s2" {...stepVariants} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="flex grow flex-col gap-6">
                        <p className="label">ANYTHING WE SHOULD KNOW? <span className="tracking-normal normal-case text-ash">(OPTIONAL)</span></p>
                        <textarea
                          name="message"
                          rows={4}
                          placeholder="Budget range, timeline, questions — anything helps us prepare."
                          className="w-full resize-none border border-ivory/12 bg-transparent p-4 text-sm leading-relaxed text-ivory placeholder:text-graphite transition-colors focus:border-champagne"
                        />
                        <div className="border border-ivory/10 bg-ink px-5 py-4">
                          <p className="text-[10px] leading-relaxed tracking-wide text-ash">
                            {interest} · {project ?? "OPEN BRIEF"}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-auto flex flex-col gap-5 pt-8">
                    <div className="flex items-center gap-4">
                      {step > 0 && (
                        <button type="button" onClick={() => setStep(step - 1)} className="label flex items-center gap-2 pr-2 text-stone transition-colors hover:text-ivory">
                          <ArrowLeft size={14} strokeWidth={1.5} /> BACK
                        </button>
                      )}
                      <button
                        type="submit"
                        data-cursor=""
                        className="group ml-auto flex flex-1 items-center justify-between bg-ivory px-7 py-5 text-obsidian transition-colors duration-500 hover:bg-champagne"
                      >
                        <span className="text-[11px] font-semibold uppercase tracking-[0.28em]">
                          {step < 2 ? "CONTINUE" : "START A CONVERSATION"}
                        </span>
                        <span aria-hidden className="font-display text-xl leading-none transition-transform duration-500 group-hover:translate-x-1">→</span>
                      </button>
                    </div>
                    <div className="flex gap-3">
                      <a href={PHONE_TEL} className="label-ivory flex flex-1 items-center justify-center gap-2 border border-ivory/15 py-4 transition-colors hover:border-ivory/50">
                        <Phone size={13} strokeWidth={1.5} /> CALL · SALES DESK
                      </a>
                      <a
                        href={WHATSAPP(`Hi, I'm interested in ${project ?? "Gurgaon real estate"}. Please share current availability and pricing.`)}
                        target="_blank"
                        rel="noreferrer"
                        className="label-ivory flex flex-1 items-center justify-center gap-2 border border-ivory/15 py-4 transition-colors hover:border-ivory/50"
                      >
                        <MessageCircle size={13} strokeWidth={1.5} /> WHATSAPP
                      </a>
                    </div>
                    <p className="text-[11px] leading-relaxed text-ash">
                      Used only to respond to this enquiry. No spam, no resold data — that is not
                      what serious people do.
                    </p>
                  </div>
                </form>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}
