import type { MetadataRoute } from "next";
import { PRODUCTS } from "../lib/boutique";

const BASE = "https://www.ecompress.ml";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/realisations`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/boutique`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...PRODUCTS.map((p) => ({ url: `${BASE}/boutique/${p.id}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
