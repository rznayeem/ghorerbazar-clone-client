"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { Brand } from "@/types/store";
import { apiRequest, resolveImageUrl } from "@/lib/api";

export default function AllBrandsPage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest<{ success: boolean; brands: Brand[] }>("/api/brands")
      .then((res) => setBrands(res.brands || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="gb-container py-8">
      <div className="text-xs text-gray-500 flex items-center gap-1.5 mb-4">
        <Link href="/" className="hover:text-[var(--primary-color)]">Home</Link>
        <span>/</span>
        <span className="font-semibold text-[#222831]">All Brands</span>
      </div>
      <h1 className="gb-section-head text-2xl font-extrabold text-[#222831] mb-8">Our Trusted Brands</h1>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-44 bg-white border rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {brands.map((b) => (
            <Link
              key={b.id}
              href={`/brand/${b.slug}`}
              className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center gap-3 hover:border-[var(--primary-color)] hover:shadow-md transition-all"
            >
              <img
                src={resolveImageUrl(b.logo)}
                alt={b.name}
                className="h-16 w-auto object-contain"
              />
              <div>
                <div className="font-bold text-sm text-[#222831]">{b.name}</div>
                {b._count?.products !== undefined ? (
                  <div className="text-xs text-gray-500 mt-0.5">{b._count.products} Products</div>
                ) : null}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
