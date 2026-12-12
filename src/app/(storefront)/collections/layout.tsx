import React from "react";
import { cacheLife, cacheTag } from "next/cache";
import { getCategories } from "@/lib/data/storefront";
import { CACHE_TAGS } from "@/lib/cache-tags";
import CollectionLayoutShell from "@/components/collections/CollectionLayoutShell";

/**
 * Persistent Collection Layout (Next.js 16 Cache Component).
 * Keeps the Filter Sidebar and Sort Toolbar mounted across `/collections/[slug]`
 * route transitions so only the right-side product grid swaps instantaneously.
 */
export default async function CollectionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  "use cache";
  cacheLife("catalog");
  cacheTag(CACHE_TAGS.categories);

  const categories = await getCategories();

  return <CollectionLayoutShell categories={categories}>{children}</CollectionLayoutShell>;
}
