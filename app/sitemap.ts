import type { MetadataRoute } from "next";
import { projects, markets, articles } from "@/lib";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://thegurgaon.in";
  return [
    "",
    "/projects",
    "/locations",
    "/compare",
    "/find",
    "/insights",
    "/saved",
    "/about",
    ...projects.map((p) => `/projects/${p.slug}`),
    ...markets.map((m) => `/locations/${m.slug}`),
    ...articles.map((a) => `/insights/${a.slug}`),
  ].map((path) => ({ url: `${base}${path}`, lastModified: new Date() }));
}
