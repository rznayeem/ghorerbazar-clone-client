"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import CatalogView from "@/components/storefront/CatalogView";
import type { Brand, Category } from "@/types/store";

interface SearchPageClientProps {
  initialCategories: Category[];
  initialBrands: Brand[];
}

export default function SearchPageClient({
  initialCategories,
  initialBrands,
}: SearchPageClientProps) {
  const sp = useSearchParams();
  const q = sp.get("keyword") || sp.get("q") || "";

  return (
    <CatalogView
      title={q ? `Search Results: "${q}"` : "Search Products"}
      subtitle={
        q
          ? `Showing matching products across Adi Swad for "${q}"`
          : "Type a keyword to search our organic food catalog."
      }
      initialSearch={q}
      initialCategories={initialCategories}
      initialBrands={initialBrands}
    />
  );
}
