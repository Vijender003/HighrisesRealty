import { projects } from "./projects";
import type { Project } from "./types";

export function applyFilters(
  list: Project[],
  sp: URLSearchParams
): Project[] {
  let out = [...list];
  const q = sp.get("q")?.toLowerCase();
  if (q)
    out = out.filter((p) =>
      `${p.name} ${p.sector} ${p.status}`.toLowerCase().includes(q.replace(/\s*crore?\b/, ""))
    );
  if (q === "luxury") out = [...out].sort((a, b) => b.startingCr - a.startingCr);
  if (q === "investment")
    out = [...out].sort(
      (a, b) =>
        (b.score.parts.find((x) => x.k === "INVESTMENT")?.v ?? 0) -
        (a.score.parts.find((x) => x.k === "INVESTMENT")?.v ?? 0)
    );
  const status = sp.get("status");
  if (status) out = out.filter((p) => p.status === status);
  const dev = sp.get("dev");
  if (dev) out = out.filter((p) => p.developer === dev);
  const market = sp.get("market");
  if (market) out = out.filter((p) => p.market === market);
  const config = sp.get("config");
  if (config) out = out.filter((p) => p.configs.some((c) => c.label.startsWith(config.split(" ")[0])));
  const budget = sp.get("budget");
  if (budget) {
    const ranges: Record<string, [number, number]> = {
      "1-2": [0, 2],
      "2-4": [2, 4],
      "4-7": [4, 7],
      "7+": [7, Infinity],
    };
    const [lo, hi] = ranges[budget] ?? [0, Infinity];
    out = out.filter((p) => p.startingCr >= lo - 0.5 && p.startingCr <= hi);
  }
  return out;
}
