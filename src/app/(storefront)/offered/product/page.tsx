import React from "react";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { getBrands, getCategories, getProductsCatalog } from "@/lib/data/storefront";
import { CACHE_TAGS } from "@/lib/cache-tags";
import CatalogView from "@/components/storefront/CatalogView";

export const metadata: Metadata = {
  title: "Flash Sale & Offered Items",
  description:
    "Exclusive discounts on Adi Swad signature best-sellers, family kitchen combo packs & seasonal specials.",
  alternates: { canonical: "/offered/product" },
};

export default async function OfferedProductsPage() {
  "use cache";
  cacheLife("storefront");
  cacheTag(CACHE_TAGS.products, CACHE_TAGS.category("offer-zone"), CACHE_TAGS.categories);

  const [catalog, categories, brands] = await Promise.all([
    getProductsCatalog({ category: "offer-zone", take: 20 }),
    getCategories(),
    getBrands(),
  ]);

  return (
    <CatalogView
      title="Flash Sale & Offered Items"
      subtitle="Exclusive discounts on Adi Swad best-sellers, combo packs & seasonal specials."
      initialCategory="offer-zone"
      showFlashBanner
      initialProducts={catalog.products}
      initialTotal={catalog.total}
      initialCategories={categories}
      initialBrands={brands}
    />
  );
}
