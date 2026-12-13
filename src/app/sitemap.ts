import type { MetadataRoute } from "next";
import { getBaseUrl } from "@/lib/config";

export const dynamic = "force-dynamic";

const PAGES: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/joyas-leche-materna-adn", priority: 0.9, changeFrequency: "monthly" },
  { path: "/joyas-cenizas", priority: 0.8, changeFrequency: "monthly" },
  { path: "/preguntas-frecuentes", priority: 0.7, changeFrequency: "monthly" },
  { path: "/envios-y-entregas", priority: 0.6, changeFrequency: "monthly" },
  { path: "/mi-historia", priority: 0.5, changeFrequency: "monthly" },
  { path: "/contacto", priority: 0.6, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getBaseUrl();
  const now = new Date();
  return PAGES.map((page) => ({
    url: `${base}${page.path === "/" ? "" : page.path}`,
    lastModified: now,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
