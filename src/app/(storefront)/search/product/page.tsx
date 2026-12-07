"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import CatalogView from "@/components/storefront/CatalogView";

function SearchResultsContent() {
  const sp = useSearchParams();
  // Exact GhorerBazar ?keyword= query param (with ?q= fallback)
  const q = sp.get("keyword") || sp.get("q") || "";
  return (
    <CatalogView
      title={q ? `Search Results: "${q}"` : "Search Products"}
      subtitle={q ? `Showing matching products across GhorerBazar for "${q}"` : "Type a keyword to search our catalog."}
      initialSearch={q}
    />
  );
}

export default function SearchProductPage() {
  return (
    <Suspense fallback={<div className="gb-container py-12 text-center text-sm text-gray-500">Searching...</div>}>
      <SearchResultsContent />
    </Suspense>
  );
}
