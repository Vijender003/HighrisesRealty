import { articles, articleBySlug } from "./articles";
import { developers, developerBySlug } from "./developers";
import { markets, marketBySlug } from "./markets";
import { projects, projectBySlug, projectsByMarket, projectsByDeveloper } from "./projects";

export * from "./types";
export { markets, marketBySlug };
export { developers, developerBySlug };
export { projects, projectBySlug, projectsByMarket, projectsByDeveloper };
export { articles, articleBySlug };

export type SearchResult = {
  group: "PROJECTS" | "LOCATIONS" | "DEVELOPERS" | "ARTICLES";
  title: string;
  sub: string;
  href: string;
};

function parseBudget(q: string): number | null {
  const m = q.match(/(\d+(?:\.\d+)?)\s*(cr|crore)/i);
  return m ? parseFloat(m[1]) : null;
}

const BUDGET_WORDS = /(under|below|less than|upto|up to)/i;

export function searchAll(raw: string): SearchResult[] {
  const q = raw.trim().toLowerCase();
  if (!q) return [];
  const tokens = q.split(/\s+/).filter((t) => t.length > 1);
  const budget = parseBudget(q);
  const isUnder = BUDGET_WORDS.test(q);
  const hits = (text: string) => {
    const t = text.toLowerCase();
    return tokens.every((tok) => t.includes(tok));
  };

  const out: SearchResult[] = [];

  for (const p of projects) {
    const dev = developers.find((d) => d.slug === p.developer);
    const mk = marketBySlug(p.market);
    const text = `${p.name} ${p.sector} ${p.status} ${dev?.name ?? ""} ${mk?.name ?? ""} ${p.configs
      .map((c) => c.label)
      .join(" ")}`;
    let ok = hits(text) || tokens.some((t) => p.name.toLowerCase().includes(t));
    if (ok && budget !== null && isUnder && p.startingCr > budget) ok = false;
    if (ok)
      out.push({
        group: "PROJECTS",
        title: p.name,
        sub: `${p.sector} · ${mk?.short ?? ""} · ₹${p.startingCr} CR+`,
        href: `/projects/${p.slug}`,
      });
  }

  for (const m of markets) {
    if (hits(`${m.name} ${m.short} sector`))
      out.push({
        group: "LOCATIONS",
        title: m.name,
        sub: `${m.stats.projects} PROJECTS · AVG ₹${new Intl.NumberFormat("en-IN").format(m.stats.psf)}/SQ.FT.`,
        href: `/locations/${m.slug}`,
      });
  }

  for (const d of developers) {
    if (hits(d.name))
      out.push({
        group: "DEVELOPERS",
        title: d.name,
        sub: `EST. ${d.est} · ${d.delivered} DELIVERED`,
        href: `/projects?dev=${d.slug}`,
      });
  }

  for (const a of articles) {
    if (hits(`${a.title} ${a.category}`))
      out.push({ group: "ARTICLES", title: a.title, sub: `${a.category} · ${a.read}`, href: `/insights/${a.slug}` });
  }

  return out.slice(0, 18);
}

export type FindAnswers = {
  budget: "1-2" | "2-4" | "4-7" | "7+" | null;
  priority: string | null;
  purpose: string | null;
  area: string | null;
};

const PRIORITY_TO_PART: Record<string, string> = {
  LOCATION: "LOCATION",
  LUXURY: "AMENITIES",
  SPACE: "DENSITY",
  INVESTMENT: "INVESTMENT",
  CONNECTIVITY: "CONNECTIVITY",
  COMMUNITY: "END USE",
};

const PURPOSE_TO_BESTFOR: Record<string, string[]> = {
  "END USE": ["END USE"],
  INVESTMENT: ["INVESTMENT"],
  RENTAL: ["RENTAL"],
  "SECOND HOME": ["LUXURY"],
};

export function findAddresses(a: FindAnswers) {
  const scored = projects
    .filter((p) => p.type === "RESIDENTIAL")
    .map((p) => {
      let s = p.score.total / 2;
      const reasons: string[] = [];
      if (a.budget) {
        const [lo, hi] =
          a.budget === "1-2"
            ? [0.9, 2]
            : a.budget === "2-4"
              ? [2.2, 4]
              : a.budget === "4-7"
                ? [4.5, 7]
                : [7.4, 30];
        if (p.startingCr >= lo - 0.6 && p.startingCr <= hi) {
          s += 22;
          reasons.push(`Within your ₹${(a.budget ?? "").replace("-", "–")} CR range`);
        } else if (p.startingCr < lo - 0.6) {
          s += 8;
          reasons.push("Below your stated budget — worth a look");
        }
      }
      if (a.priority) {
        const part = p.score.parts.find((x) => x.k === PRIORITY_TO_PART[a.priority!]);
        if (part) {
          s += (part.v - 70) * 0.45;
          reasons.push(`${part.k} strength — scored ${part.v}`);
        }
      }
      if (a.purpose) {
        const wants = PURPOSE_TO_BESTFOR[a.purpose] ?? [];
        if (p.read.bestFor.some((b) => wants.includes(b))) {
          s += 16;
          reasons.push(`Flagged BEST FOR ${wants.join(" & ")}`);
        }
      }
      if (a.area && a.area !== "none") {
        if (p.market === a.area) {
          s += 14;
          reasons.push("In your preferred micro-market");
        }
      }
      return { project: p, score: Math.round(s), reasons };
    })
    .sort((x, y) => y.score - x.score);

  return scored.filter((r) => r.score >= (scored[0]?.score ?? 0) - 26).slice(0, 8);
}
