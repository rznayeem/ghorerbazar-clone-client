import React, { Suspense } from "react";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { getBrands, getCategories, getProductsCatalog } from "@/lib/data/storefront";
import { CACHE_TAGS } from "@/lib/cache-tags";
import ShopPageClient from "@/components/catalog/ShopPageClient";
import { CatalogPageSkeleton } from "@/components/storefront/StorefrontSkeletons";

export const metadata: Metadata = {
  title: "All Products — Organic Pantry & Traditional Food",
  description:
    "Browse Adi Swad's full collection of raw Sundarban & Kalojira honey, wood-pressed mustard oil, pure desi cow ghee, dates, and authentic spices.",
  alternates: { canonical: "/shop" },
};

async function CachedShopCatalog() {
  "use cache";
  cacheLife("storefront");
  cacheTag(CACHE_TAGS.products, CACHE_TAGS.categories, CACHE_TAGS.brands);

  const [catalog, categories, brands] = await Promise.all([
    getProductsCatalog({ take: 20 }),
    getCategories(),
    getBrands(),
  ]);

  return (
    <Suspense fallback={<CatalogPageSkeleton />}>
      <ShopPageClient
        initialProducts={catalog.products}
        initialTotal={catalog.total}
        initialCategories={categories}
        initialBrands={brands}
      />
    </Suspense>
  );
}

export default function ShopPage() {
  return <CachedShopCatalog />;
}
