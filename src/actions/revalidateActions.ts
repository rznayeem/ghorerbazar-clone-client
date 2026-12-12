"use server";

import { revalidatePath, updateTag } from "next/cache";
import { CACHE_TAGS, inferTagsFromApiPath } from "@/lib/cache-tags";

/**
 * Immediately expires the specified Next.js 16 Cache Component tags using `updateTag()`
 * (read-your-own-writes consistency) and optionally revalidates explicit route paths.
 */
export async function revalidateTagsAction(
  tags: string[],
  paths: string[] = []
): Promise<{ revalidated: boolean; tags: string[] }> {
  const uniqueTags = Array.from(new Set(tags.filter(Boolean)));
  for (const tag of uniqueTags) {
    try {
      updateTag(tag);
    } catch {
      // Safe fallback outside request context
    }
  }
  for (const p of paths) {
    if (p) revalidatePath(p);
  }
  return { revalidated: true, tags: uniqueTags };
}

/**
 * Automatically called after admin or storefront mutations (e.g. saving a product,
 * updating store settings, publishing a banner, submitting a review) so the cached
 * SSR storefront updates immediately with zero stale content.
 */
export async function revalidateByApiPathAction(
  apiPath: string,
  extraTags: string[] = []
): Promise<{ revalidated: boolean; tags: string[] }> {
  const inferred = inferTagsFromApiPath(apiPath);
  const all = Array.from(new Set([...inferred, ...extraTags]));
  if (all.length === 0) {
    return { revalidated: false, tags: [] };
  }
  return revalidateTagsAction(all);
}

/**
 * Full storefront cache flush (triggered from Admin Settings or after major CMS imports).
 */
export async function revalidateAllStorefrontAction(): Promise<{ revalidated: boolean }> {
  const allTags = [
    CACHE_TAGS.bootstrap,
    CACHE_TAGS.settings,
    CACHE_TAGS.home,
    CACHE_TAGS.products,
    CACHE_TAGS.categories,
    CACHE_TAGS.brands,
    CACHE_TAGS.banners,
    CACHE_TAGS.cms,
    CACHE_TAGS.faqs,
    CACHE_TAGS.campaigns,
    CACHE_TAGS.designFrames,
    CACHE_TAGS.sitemap,
  ];
  await revalidateTagsAction(allTags, ["/", "/shop", "/offered/product", "/faq"]);
  return { revalidated: true };
}
