import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/api-url";
import {
  getAllCmsSlugs,
  getAllCollectionSlugs,
  getAllProductSlugs,
} from "@/lib/data/storefront";

const SITE_URL = getSiteUrl();

const STATIC_ROUTES: {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}[] = [
  { path: "", priority: 1.0, changeFrequency: "daily" },
  { path: "/shop", priority: 0.9, changeFrequency: "daily" },
  { path: "/offered/product", priority: 0.85, changeFrequency: "daily" },
  { path: "/all-brands", priority: 0.8, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
  { path: "/track/order", priority: 0.5, changeFrequency: "monthly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = STATIC_ROUTES.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  try {
    const [collectionSlugs, cmsSlugs, productSlugs] = await Promise.all([
      getAllCollectionSlugs(),
      getAllCmsSlugs(),
      getAllProductSlugs(),
    ]);

    for (const slug of collectionSlugs) {
      entries.push({
        url: `${SITE_URL}/collections/${encodeURIComponent(slug)}`,
        changeFrequency: "weekly",
        priority: 0.85,
      });
    }

    for (const slug of productSlugs) {
      entries.push({
        url: `${SITE_URL}/products/${encodeURIComponent(slug)}`,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }

    for (const slug of cmsSlugs) {
      entries.push({
        url: `${SITE_URL}/page/${encodeURIComponent(slug)}`,
        changeFrequency: "monthly",
        priority: 0.4,
      });
    }
  } catch {
    // Graceful fallback to static routes if backend is cold
  }

  return entries;
}
