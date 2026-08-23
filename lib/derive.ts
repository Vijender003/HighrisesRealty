import { projects, markets, developerBySlug, marketBySlug } from "./index";
import type { Project, Market } from "./types";

export const EDITOR_PICKS = ["the-arbour", "noir-65", "aravalli-house", "the-meridian"];
export const POPULAR = ["vayu-89", "lumen-62", "orya", "eira-53"];

export function isEditorPick(p: Project) {
  return EDITOR_PICKS.includes(p.slug);
}

export function cardInsight(p: Project) {
  return p.read.like[0];
}

export type CostRow = { label: string; value: string };

const COSTS: Record<string, CostRow[]> = {
  "the-arbour": [
    { label: "BASE PRICE", value: "₹8.90 CR+" },
    { label: "PARKING", value: "INCLUDED · 2 BAYS" },
    { label: "CLUB MEMBERSHIP", value: "₹7.5 L" },
    { label: "PLC", value: "NIL — SINGLE ELEVATION" },
    { label: "STAMP DUTY & REG.", value: "AS APPLICABLE (~7%)" },
    { label: "INDICATIVE TOTAL", value: "≈ ₹9.65 CR ALL-IN" },
  ],
  "noir-65": [
    { label: "BASE PRICE", value: "₹11.50 CR+" },
    { label: "PARKING", value: "INCLUDED · 4 BAYS" },
    { label: "CLUB & SERVICES", value: "INCLUSIVE IN PSF" },
    { label: "PLC", value: "RIDGE WEST INCLUDED" },
    { label: "FURNITURE PACKAGE", value: "OPTIONAL · ON REQUEST" },
    { label: "INDICATIVE TOTAL", value: "≈ ₹12.4 CR ALL-IN" },
  ],
  "vayu-89": [
    { label: "BASE PRICE", value: "₹4.20 CR+" },
    { label: "PARKING", value: "₹9 L PER BAY" },
    { label: "EDC / IDC", value: "₹310 / SQ.FT." },
    { label: "LEASE RENT", value: "INCLUDED" },
    { label: "CLP DISCOUNT", value: "10:80:10 PLAN" },
    { label: "INDICATIVE TOTAL", value: "≈ ₹4.6 CR ALL-IN" },
  ],
  "lumen-62": [
    { label: "BASE PRICE", value: "₹3.40 CR+" },
    { label: "PARKING", value: "₹7 L PER BAY" },
    { label: "EDC / IDC", value: "₹280 / SQ.FT." },
    { label: "POWER BACKUP", value: "INCLUDED" },
    { label: "IFMS", value: "₹150 / SQ.FT." },
    { label: "INDICATIVE TOTAL", value: "≈ ₹3.7 CR ALL-IN" },
  ],
};

export function costRows(p: Project): CostRow[] | null {
  return COSTS[p.slug] ?? null;
}

export function configMeta(p: Project, i: number) {
  const c = p.configs[i];
  const beds = parseInt(c.label) || 2;
  return {
    beds,
    baths: Math.min(beds + 1, 5),
    balconies: beds >= 4 ? 3 : 2,
    facing: ["EAST", "NORTH-EAST", "WEST", "NORTH"][c.seed % 4],
  };
}

export function launchYear(p: Project): number {
  const m = p.rera?.match(/(19|20)\d{2}/);
  return m ? parseInt(m[0]) : 2000;
}

function possessionYear(p: Project): number {
  const m = p.possession.match(/(20)\d{2}/);
  return m ? parseInt(m[0]) : 2035;
}

export function projectTimeline(p: Project): { label: string; note: string; state: "done" | "current" | "ahead" }[] {
  const phases = [
    { label: "ANNOUNCED & RERA FILED", note: p.rera ?? "REGISTRATION PENDING", y: launchYear(p) },
    { label: "STRUCTURE", note: "RAISED TO CURRENT LEVELS", y: launchYear(p) + 1 },
    { label: "FACADE & FINISHES", note: "EXTERNAL SKIN AND COMMON AREAS", y: possessionYear(p) - 1 },
    { label: "FIT-OUT & SNAGGING", note: "RESIDENCE HANDOVER PREPARATION", y: possessionYear(p) },
    { label: "POSSESSION", note: p.possession, y: possessionYear(p) },
  ];
  if (p.status === "READY TO MOVE")
    return phases.map((f) => ({ ...f, state: "done" as const }));
  if (p.status === "NEW LAUNCH")
    return phases.map((f, i) => ({ ...f, state: i === 0 ? ("current" as const) : ("ahead" as const) }));
  const seed = p.configs[0]?.seed ?? 0;
  const currentIdx = 1 + (seed % 3);
  return phases.map((f, i) => ({
    ...f,
    state: i < currentIdx ? "done" : i === currentIdx ? "current" : "ahead",
  }));
}

export function documentSet(p: Project) {
  return [
    { name: "BROCHURE", status: "ON REQUEST", action: "request" as const },
    { name: "PRICE LIST", status: "ON REQUEST", action: "request" as const },
    { name: "FLOOR PLANS", status: "AVAILABLE IN VIEWER", action: "viewer" as const },
    { name: "PAYMENT PLAN", status: p.paymentPlan.split("·")[0].trim().toUpperCase(), action: "request" as const },
    {
      name: "RERA CERTIFICATE",
      status: p.rera ? p.rera : "NOT AVAILABLE",
      action: p.rera ? ("rera" as const) : ("na" as const),
    },
  ];
}

export function faqsFor(p: Project): { q: string; a: string }[] {
  const dev = developerBySlug(p.developer);
  const mk = marketBySlug(p.market);
  return [
    { q: "What is the starting price?", a: `Residences at ${p.name} start at ₹${p.startingCr} CR, with an indicative base rate of ₹${new Intl.NumberFormat("en-IN").format(p.psf)} per square foot.` },
    { q: "Which configurations are available?", a: `${p.configs.map((c) => c.label).join(", ")} across ${p.units.toLowerCase()}.` },
    { q: "Where exactly is the project located?", a: `${p.sector}, within the ${mk?.name ?? ""} micro-market of Gurgaon.` },
    { q: "When is possession?", a: `${p.possession}. ${p.status === "READY TO MOVE" ? "Occupation certificates are in place." : "Dates follow the latest RERA filing and may be revised by the developer."}` },
    { q: "Who is the developer?", a: `${dev?.name}, established ${dev?.est}. ${dev?.delivered} projects delivered to date.` },
    { q: "Is RERA information available?", a: p.rera ? `Yes — ${p.rera}. Verify directly on haryanarera.gov.in before any transaction.` : "RERA registration details are not available yet for this project." },
  ];
}

export function nearbyMarkets(slug: string, n = 2): Market[] {
  const self = marketBySlug(slug);
  if (!self) return [];
  return [...markets]
    .filter((m) => m.slug !== slug)
    .sort((a, b) => Math.hypot(a.x - self.x, a.y - self.y) - Math.hypot(b.x - self.x, b.y - self.y))
    .slice(0, n);
}

export function alsoCompared(slug: string, n = 3): Project[] {
  const p = projects.find((x) => x.slug === slug);
  if (!p) return [];
  return projects
    .filter((x) => x.slug !== slug)
    .map((x) => ({
      x,
      d:
        Math.abs(x.startingCr - p.startingCr) * 2 +
        Math.abs(x.score.total - p.score.total) +
        (x.market === p.market ? -4 : 0) +
        (x.developer === p.developer ? -3 : 0),
    }))
    .sort((a, b) => a.d - b.d)
    .slice(0, n)
    .map((r) => r.x);
}

export const SORTS = [
  { v: "recommended", l: "RECOMMENDED" },
  { v: "newest", l: "NEWEST" },
  { v: "price-asc", l: "PRICE — LOW TO HIGH" },
  { v: "price-desc", l: "PRICE — HIGH TO LOW" },
  { v: "psf", l: "PRICE / SQ.FT." },
  { v: "possession", l: "POSSESSION" },
  { v: "popular", l: "MOST POPULAR" },
  { v: "rated", l: "BEST RATED" },
  { v: "investment", l: "INVESTMENT POTENTIAL" },
] as const;

export type SortKey = (typeof SORTS)[number]["v"];

export function sortProjects(list: Project[], key: string): Project[] {
  const arr = [...list];
  const inv = (p: Project) => p.score.parts.find((x) => x.k === "INVESTMENT")?.v ?? 0;
  switch (key) {
    case "price-asc":
      return arr.sort((a, b) => a.startingCr - b.startingCr);
    case "price-desc":
      return arr.sort((a, b) => b.startingCr - a.startingCr);
    case "psf":
      return arr.sort((a, b) => a.psf - b.psf);
    case "possession":
      return arr.sort((a, b) => {
        const ra = a.status === "READY TO MOVE";
        const rb = b.status === "READY TO MOVE";
        if (ra !== rb) return ra ? -1 : 1;
        return possessionYear(a) - possessionYear(b);
      });
    case "popular":
      return arr.sort(
        (a, b) => Number(POPULAR.includes(b.slug)) - Number(POPULAR.includes(a.slug)) || b.score.total - a.score.total
      );
    case "rated":
      return arr.sort((a, b) => b.score.total - a.score.total);
    case "investment":
      return arr.sort((a, b) => inv(b) - inv(a));
    case "newest":
      return arr.sort((a, b) => launchYear(b) - launchYear(a));
    default:
      return arr.sort(
        (a, b) =>
          Number(isEditorPick(b)) - Number(isEditorPick(a)) ||
          Number(POPULAR.includes(b.slug)) - Number(POPULAR.includes(a.slug)) ||
          b.score.total - a.score.total
      );
  }
}
