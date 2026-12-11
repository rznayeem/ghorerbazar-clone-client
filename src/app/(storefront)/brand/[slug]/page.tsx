"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import CatalogView from "@/components/storefront/CatalogView";
import { apiRequest } from "@/lib/api";
import { normalizeBrandRecord } from "@/lib/brand";
import type { Brand } from "@/types/store";

export default function BrandPage() {
  const params = useParams<{ slug: string }>();
  const slug = decodeURIComponent(params?.slug || "");
  const [brand, setBrand] = useState<Brand | null>(null);

  useEffect(() => {
    if (!slug) return;
    apiRequest<{ success: boolean; brand: Brand }>(`/api/brands/${encodeURIComponent(slug)}`)
      .then((res) => setBrand(res.brand ? normalizeBrandRecord(res.brand) : null))
      .catch(() => {});
  }, [slug]);

  return (
    <CatalogView
      title={brand?.name || slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
      subtitle={brand?.description || `Authentic products from ${brand?.name || slug}.`}
      initialBrand={slug}
    />
  );
}
