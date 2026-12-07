"use client";

import React from "react";
import CatalogView from "@/components/storefront/CatalogView";

export default function OfferedProductsPage() {
  return (
    <CatalogView
      title="Flash Sale & Offered Items"
      subtitle="Exclusive discounts on GhorerBazar best-sellers, combo packs & seasonal specials."
      initialCategory="offer-zone"
      showFlashBanner
    />
  );
}
