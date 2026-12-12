/**
 * Single source of truth for Next.js 16 Cache Component tags across Adi Swad.
 * Used with `cacheTag()` inside `'use cache'` scopes and `updateTag()` / `revalidateTag()`
 * inside Server Actions & admin mutations.
 */
export const CACHE_TAGS = {
  bootstrap: "storefront-bootstrap",
  settings: "store-settings",
  home: "storefront-home",
  products: "products",
  product: (slug: string) => `product-${slug}`,
  categories: "categories",
  category: (slug: string) => `category-${slug}`,
  brands: "brands",
  brand: (slug: string) => `brand-${slug}`,
  banners: "banners",
  cms: "cms-pages",
  cmsPage: (slug: string) => `cms-page-${slug}`,
  faqs: "faqs",
  campaigns: "campaigns",
  campaign: (slug: string) => `campaign-${slug}`,
  designFrames: "design-frames",
  sitemap: "sitemap",
} as const;

/**
 * Guaranteed storefront collection slugs prerendered via `generateStaticParams()`
 * even if the backend API is temporarily unavailable during CI builds.
 */
export const STATIC_COLLECTION_SLUGS = [
  "all",
  "offer-zone",
  "organic-certified",
  "honey-2",
  "oil-ghee",
  "dates",
  "spices",
  "nuts-seeds",
  "beverage",
  "rice",
  "flours-lentils",
  "pickle",
  "organic-5",
  "functional-food",
  "cooking-essentials",
  "sundarban-honey",
  "black-seed-honey",
  "lichu-flower-honey",
  "organic-honey-2",
  "sidr-honey",
  "honeycomb",
  "sachet-box",
  "safawikalmi",
  "medjool",
  "sukkari",
  "ajwa",
  "mabroom",
  "whole-spices",
  "basic-spices",
  "mixed-spices",
  "nuts-2",
  "seeds",
  "tea-2",
  "coffee",
  "flours-2",
  "lentils",
] as const;

/**
 * Guaranteed CMS slugs prerendered via `generateStaticParams()`.
 */
export const STATIC_CMS_SLUGS = [
  "about-us",
  "privacy-policy",
  "terms-conditions-2",
  "happy-return",
  "shipping-policy",
] as const;

/**
 * DRY timeout-safe JSON fetch helper for backend API calls inside cached/server actions.
 */
export async function safeFetchJson<T>(
  url: string,
  init?: RequestInit,
  timeoutMs = 6000
): Promise<T | null> {
  try {
    const res = await fetch(url, {
      ...init,
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

/**
 * Automatically maps any mutated backend API route to the exact storefront cache tags
 * that must expire immediately (Next.js 16 read-your-own-writes via `updateTag`).
 */
export function inferTagsFromApiPath(path: string): string[] {
  const clean = path.split("?")[0] || "";
  const tags = new Set<string>();

  if (clean.includes("/products") || clean.includes("/inventory") || clean.includes("/batches")) {
    tags.add(CACHE_TAGS.products);
    tags.add(CACHE_TAGS.home);
    tags.add(CACHE_TAGS.sitemap);
  }
  if (clean.includes("/categories")) {
    tags.add(CACHE_TAGS.categories);
    tags.add(CACHE_TAGS.bootstrap);
    tags.add(CACHE_TAGS.products);
    tags.add(CACHE_TAGS.sitemap);
  }
  if (clean.includes("/brands")) {
    tags.add(CACHE_TAGS.brands);
    tags.add(CACHE_TAGS.bootstrap);
    tags.add(CACHE_TAGS.products);
  }
  if (clean.includes("/banners") || clean.includes("/popups")) {
    tags.add(CACHE_TAGS.banners);
    tags.add(CACHE_TAGS.bootstrap);
    tags.add(CACHE_TAGS.home);
  }
  if (clean.includes("/settings") || clean.includes("/theme") || clean.includes("/homepage")) {
    tags.add(CACHE_TAGS.settings);
    tags.add(CACHE_TAGS.bootstrap);
    tags.add(CACHE_TAGS.home);
  }
  if (clean.includes("/cms/pages") || clean.includes("/cms-pages")) {
    tags.add(CACHE_TAGS.cms);
    tags.add(CACHE_TAGS.bootstrap);
    tags.add(CACHE_TAGS.sitemap);
  }
  if (clean.includes("/faqs")) {
    tags.add(CACHE_TAGS.faqs);
  }
  if (clean.includes("/testimonials")) {
    tags.add(CACHE_TAGS.home);
  }
  if (clean.includes("/landing-pages") || clean.includes("/campaigns")) {
    tags.add(CACHE_TAGS.campaigns);
  }
  if (clean.includes("/design-frames")) {
    tags.add(CACHE_TAGS.designFrames);
    tags.add(CACHE_TAGS.home);
  }
  if (clean.includes("/reviews")) {
    tags.add(CACHE_TAGS.products);
  }

  return Array.from(tags);
}
