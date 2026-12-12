"use client";

import React from "react";
import type { Brand, Category } from "@/types/store";
import { formatTaka } from "@/lib/formatters";
import { Button } from "@/components/ui/button";

const QUICK_FLAGS = [
  { key: "", label: "All" },
  { key: "best-selling", label: "Best Selling" },
  { key: "offered", label: "Offers" },
  { key: "flash-sale", label: "Flash Sale" },
  { key: "organic", label: "Organic" },
  { key: "new-arrival", label: "New Arrivals" },
  { key: "combo", label: "Combo" },
] as const;

interface CatalogFiltersProps {
  categories: Category[];
  brands: Brand[];
  category: string;
  brand: string;
  flag: string;
  minPrice: number;
  maxPrice: number;
  onCategoryChange: (slug: string) => void;
  onBrandChange: (slug: string) => void;
  onFlagChange: (flag: string) => void;
  onMinPriceChange: (price: number) => void;
  onMaxPriceChange: (price: number) => void;
  onReset: () => void;
}

export default function CatalogFilters({
  categories,
  brands,
  category,
  brand,
  flag,
  minPrice,
  maxPrice,
  onCategoryChange,
  onBrandChange,
  onFlagChange,
  onMinPriceChange,
  onMaxPriceChange,
  onReset,
}: CatalogFiltersProps) {
  const topCategories = categories.filter((c) => !c.parentId);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#78716c] mb-3">
          Quick Collections
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_FLAGS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => onFlagChange(f.key)}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors ${
                flag === f.key
                  ? "text-white border-transparent shadow-xs"
                  : "bg-white text-[#5a5550] border-[#e8ddd2] hover:border-[var(--primary-color)] hover:text-[#b84e0a]"
              }`}
              style={flag === f.key ? { backgroundColor: "var(--primary-color)" } : undefined}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#78716c]">Price Range</h3>
          <span className="text-xs font-bold text-[#b84e0a]">
            {formatTaka(minPrice)} – {maxPrice >= 5000 ? "৳5,000+" : formatTaka(maxPrice)}
          </span>
        </div>
        <div className="space-y-2">
          <input
            type="range"
            aria-label="Minimum price"
            min={0}
            max={4500}
            step={100}
            value={minPrice}
            onChange={(e) => onMinPriceChange(Math.min(Number(e.target.value), maxPrice - 100))}
            className="w-full accent-[#ff9149]"
          />
          <input
            type="range"
            aria-label="Maximum price"
            min={200}
            max={5000}
            step={100}
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(Math.max(Number(e.target.value), minPrice + 100))}
            className="w-full accent-[#1e1e1e]"
          />
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#78716c] mb-2.5">
          Categories
        </h3>
        <div className="space-y-1 max-h-64 overflow-y-auto pr-1">
          <button
            type="button"
            onClick={() => onCategoryChange("")}
            className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              !category ? "bg-[#fff4eb] text-[#b84e0a]" : "text-[#5a5550] hover:bg-[#fdf6ee]"
            }`}
          >
            All Categories
          </button>
          {topCategories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onCategoryChange(c.slug)}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold flex justify-between transition-colors ${
                category === c.slug
                  ? "bg-[#fff4eb] text-[#b84e0a]"
                  : "text-[#5a5550] hover:bg-[#fdf6ee]"
              }`}
            >
              <span className="truncate">{c.name}</span>
              {c._count?.products ? <span className="text-[#8c8279]">({c._count.products})</span> : null}
            </button>
          ))}
        </div>
      </div>

      {brands.length > 1 ? (
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#78716c] mb-2.5">
            Brands
          </h3>
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => onBrandChange("")}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                !brand ? "bg-[#fff4eb] text-[#b84e0a]" : "text-[#5a5550] hover:bg-[#fdf6ee]"
              }`}
            >
              All Brands
            </button>
            {brands.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => onBrandChange(b.slug)}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold flex justify-between transition-colors ${
                  brand === b.slug
                    ? "bg-[#fff4eb] text-[#b84e0a]"
                    : "text-[#5a5550] hover:bg-[#fdf6ee]"
                }`}
              >
                <span>{b.name}</span>
                {b._count?.products ? <span className="text-[#8c8279]">({b._count.products})</span> : null}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <Button type="button" variant="outline" size="sm" onClick={onReset} className="w-full">
        Reset Filters
      </Button>
    </div>
  );
}
