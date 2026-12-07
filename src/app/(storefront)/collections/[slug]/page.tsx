"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import CatalogView from "@/components/storefront/CatalogView";
import { apiRequest } from "@/lib/api";
import type { Category } from "@/types/store";

export default function CollectionPage() {
  const params = useParams<{ slug: string }>();
  const slug = decodeURIComponent(params?.slug || "");
  const [catName, setCatName] = useState<string>(slug.replace(/-/g, " "));

  useEffect(() => {
    if (!slug) return;
    if (slug === "offer-zone") {
      setCatName("Offer Zone");
      return;
    }
    if (slug === "organic-certified") {
      setCatName("Organic Certified");
      return;
    }
    apiRequest<{ success: boolean; category: Category }>(`/api/categories/${encodeURIComponent(slug)}`)
      .then((res) => {
        if (res.category?.name) setCatName(res.category.name);
      })
      .catch(() => {});
  }, [slug]);

  return (
    <CatalogView
      title={catName.replace(/\b\w/g, (c) => c.toUpperCase())}
      subtitle={`Browse authentic ${catName} curated by GhorerBazar.`}
      initialCategory={slug}
      showFlashBanner={slug === "offer-zone"}
    />
  );
}
