"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import CatalogView from "@/components/storefront/CatalogView";
import type { Brand, Category, Product } from "@/types/store";

interface ShopPageClientProps {
  initialProducts: Product[];
  initialTotal: number;
  initialCategories: Category[];
  initialBrands: Brand[];
}

export default function ShopPageClient({
  initialProducts,
  initialTotal,
  initialCategories,
  initialBrands,
}: ShopPageClientProps) {
  const sp = useSearchParams();
  const flag = sp.get("flag") || "";

  return (
    <CatalogView
      title="All Products"
      subtitle="Explore our full range of wood-pressed mustard oil, raw natural honey, pure cow ghee, dates, organic spices & daily staples."
      initialFlag={flag}
      initialProducts={flag ? undefined : initialProducts}
      initialTotal={flag ? undefined : initialTotal}
      initialCategories={initialCategories}
      initialBrands={initialBrands}
    />
  );
}
