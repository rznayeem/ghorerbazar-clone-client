import React, { Suspense } from "react";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { getBrands, getCategories } from "@/lib/data/storefront";
import { CACHE_TAGS } from "@/lib/cache-tags";
import SearchPageClient from "@/components/catalog/SearchPageClient";
import { CatalogPageSkeleton } from "@/components/storefront/StorefrontSkeletons";

export const metadata: Metadata = {
  title: "Search Products",
  description: "Search pure honey, mustard oil, desi ghee, dates & spices across Adi Swad.",
  robots: { index: false, follow: true },
};

async function CachedSearchShell() {
  "use cache";
  cacheLife("catalog");
  cacheTag(CACHE_TAGS.categories, CACHE_TAGS.brands);

  const [categories, brands] = await Promise.all([getCategories(), getBrands()]);

  return (
    <Suspense fallback={<CatalogPageSkeleton />}>
      <SearchPageClient initialCategories={categories} initialBrands={brands} />
    </Suspense>
  );
}

export default function SearchProductPage() {
  return <CachedSearchShell />;
}
