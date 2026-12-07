"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import CatalogView from "@/components/storefront/CatalogView";

function ShopContent() {
  const sp = useSearchParams();
  const flag = sp.get("flag") || "";
  return (
    <CatalogView
      title="All Products"
      subtitle="Explore our full range of pure mustard oil, natural honey, gawa ghee, dates, organic spices & daily staples."
      initialFlag={flag}
    />
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="gb-container py-12 text-center text-sm text-gray-500">Loading shop...</div>}>
      <ShopContent />
    </Suspense>
  );
}
