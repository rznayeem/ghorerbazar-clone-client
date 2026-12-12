"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Flame, Leaf, RotateCcw, Sparkles, Tag } from "lucide-react";
import type { Category } from "@/types/store";
import { formatTaka } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  DEFAULT_MAX_PRICE,
  QUICK_FLAG_OPTIONS,
  useCollectionFilters,
} from "./CollectionFilterContext";

const PRICE_PRESETS = [
  { label: "Under ৳500", min: 0, max: 500 },
  { label: "৳500 – ৳1,500", min: 500, max: 1500 },
  { label: "৳1,500 – ৳3,000", min: 1500, max: 3000 },
  { label: "৳3,000+", min: 3000, max: DEFAULT_MAX_PRICE },
] as const;

interface CollectionSidebarProps {
  categories: Category[];
  onNavigate?: () => void;
}

export default function CollectionSidebar({ categories, onNavigate }: CollectionSidebarProps) {
  const pathname = usePathname();
  const {
    flag,
    minPrice,
    maxPrice,
    inStockOnly,
    onSaleOnly,
    activeFilterCount,
    setFlag,
    setPriceRange,
    setInStockOnly,
    setOnSaleOnly,
    resetFilters,
  } = useCollectionFilters();

  const activeSlug = pathname.startsWith("/collections/")
    ? decodeURIComponent(pathname.replace("/collections/", "").split("/")[0] || "all")
    : "all";

  const topCategories = categories.filter(
    (c) => !c.parentId && c.slug !== "offer-zone" && c.slug !== "organic-certified"
  );

  // Track user-toggled parent expansions; automatically open active parent branch
  const [expandedMap, setExpandedMap] = useState<Record<number, boolean>>({});

  const isParentExpanded = (cat: Category) => {
    if (expandedMap[cat.id] !== undefined) return expandedMap[cat.id];
    if (cat.slug === activeSlug) return true;
    return Boolean(cat.children?.some((sub) => sub.slug === activeSlug));
  };

  return (
    <div className="space-y-5">
      {/* 1. Persistent Instant-Prefetch Categories Navigation */}
      <div>
        <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#78716c] mb-2.5">
          Collections
        </h3>
        <nav aria-label="Collection categories" className="space-y-1">
          <Link
            href="/collections/all"
            prefetch
            onClick={onNavigate}
            className={cn(
              "flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all",
              activeSlug === "all"
                ? "bg-[#1e1e1e] text-white shadow-xs"
                : "text-[#2a2725] hover:bg-[#fdf6ee] hover:text-[#b84e0a]"
            )}
          >
            <span className="inline-flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#ff9149]" />
              All Products
            </span>
          </Link>

          <Link
            href="/collections/offer-zone"
            prefetch
            onClick={onNavigate}
            className={cn(
              "flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all",
              activeSlug === "offer-zone"
                ? "bg-[#fff4eb] text-[#b84e0a] ring-1 ring-[#ffd9bd]"
                : "text-[#b84e0a] hover:bg-[#fff4eb]"
            )}
          >
            <span className="inline-flex items-center gap-2">
              <Flame className="w-3.5 h-3.5 text-[#ff9149] fill-current" />
              Offer Zone &amp; Deals
            </span>
          </Link>

          <Link
            href="/collections/organic-certified"
            prefetch
            onClick={onNavigate}
            className={cn(
              "flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all",
              activeSlug === "organic-certified"
                ? "bg-emerald-50 text-[#168755] ring-1 ring-emerald-200"
                : "text-[#168755] hover:bg-emerald-50/70"
            )}
          >
            <span className="inline-flex items-center gap-2">
              <Leaf className="w-3.5 h-3.5" />
              Organic Certified
            </span>
          </Link>

          <div className="pt-1.5 space-y-0.5 max-h-[300px] overflow-y-auto pr-1">
            {topCategories.map((cat) => {
              const hasChildren = Boolean(cat.children && cat.children.length > 0);
              const isActive = activeSlug === cat.slug;
              const isOpen = hasChildren && isParentExpanded(cat);

              return (
                <div key={cat.id}>
                  <div className="flex items-center gap-1">
                    <Link
                      href={`/collections/${cat.slug}`}
                      prefetch
                      onClick={onNavigate}
                      className={cn(
                        "flex-1 min-w-0 flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-semibold transition-all",
                        isActive
                          ? "bg-[#fff4eb] text-[#b84e0a] font-extrabold ring-1 ring-[#ffd9bd]"
                          : "text-[#5a5550] hover:bg-[#fdf6ee] hover:text-[#1e1e1e]"
                      )}
                    >
                      <span className="truncate">{cat.name}</span>
                      {cat._count?.products ? (
                        <span
                          className={cn(
                            "text-[10.5px] font-bold ml-1.5 shrink-0",
                            isActive ? "text-[#b84e0a]" : "text-[#8c8279]"
                          )}
                        >
                          {cat._count.products}
                        </span>
                      ) : null}
                    </Link>
                    {hasChildren ? (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedMap((prev) => ({ ...prev, [cat.id]: !isOpen }))
                        }
                        aria-label={`Toggle ${cat.name} subcategories`}
                        className="p-1.5 rounded-lg text-[#8c8279] hover:text-[#1e1e1e] hover:bg-[#fdf6ee]"
                      >
                        <ChevronDown
                          className={cn("w-3.5 h-3.5 transition-transform", isOpen && "rotate-180")}
                        />
                      </button>
                    ) : null}
                  </div>

                  {hasChildren && isOpen ? (
                    <div className="ml-3 pl-2.5 border-l border-[#ede2d6] mt-0.5 mb-1.5 space-y-0.5">
                      {cat.children!.map((sub) => {
                        const subActive = activeSlug === sub.slug;
                        return (
                          <Link
                            key={sub.id}
                            href={`/collections/${sub.slug}`}
                            prefetch
                            onClick={onNavigate}
                            className={cn(
                              "block px-2.5 py-1.5 rounded-lg text-[11.5px] transition-colors truncate",
                              subActive
                                ? "bg-[#fff4eb] text-[#b84e0a] font-bold"
                                : "text-[#5a5550] hover:bg-[#fdf6ee] hover:text-[#1e1e1e]"
                            )}
                          >
                            {sub.name}
                          </Link>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </nav>
      </div>

      <Separator />

      {/* 2. Quick Attribute Flags */}
      <div>
        <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#78716c] mb-2.5">
          Highlight Tags
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_FLAG_OPTIONS.map((f) => {
            const active = flag === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setFlag(f.key)}
                className={cn(
                  "px-2.5 py-1 rounded-full text-[11.5px] font-bold border transition-all",
                  active
                    ? "bg-[var(--primary-color)] text-white border-transparent shadow-xs"
                    : "bg-white text-[#5a5550] border-[#e8ddd2] hover:border-[var(--primary-color)] hover:text-[#b84e0a]"
                )}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <Separator />

      {/* 3. Price Range Presets + Precision Dual Sliders */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#78716c]">
            Price Range
          </h3>
          <span className="text-xs font-extrabold text-[#b84e0a] tabular-nums">
            {formatTaka(minPrice)} –{" "}
            {maxPrice >= DEFAULT_MAX_PRICE ? "৳5,000+" : formatTaka(maxPrice)}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-1.5 mb-3">
          {PRICE_PRESETS.map((preset) => {
            const active = minPrice === preset.min && maxPrice === preset.max;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() =>
                  active
                    ? setPriceRange(0, DEFAULT_MAX_PRICE)
                    : setPriceRange(preset.min, preset.max)
                }
                className={cn(
                  "px-2 py-1.5 rounded-lg border text-[11px] font-semibold transition-colors text-center",
                  active
                    ? "border-[var(--primary-color)] bg-[#fff4eb] text-[#b84e0a] font-bold"
                    : "border-[#ede2d6] bg-[#fdf6ee]/60 text-[#5a5550] hover:border-[#ff9149]"
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-2">
          <input
            type="range"
            aria-label="Minimum price"
            min={0}
            max={DEFAULT_MAX_PRICE - 200}
            step={100}
            value={minPrice}
            onChange={(e) => setPriceRange(Math.min(Number(e.target.value), maxPrice - 100), maxPrice)}
            className="w-full accent-[#ff9149] cursor-pointer"
          />
          <input
            type="range"
            aria-label="Maximum price"
            min={200}
            max={DEFAULT_MAX_PRICE}
            step={100}
            value={maxPrice}
            onChange={(e) => setPriceRange(minPrice, Math.max(Number(e.target.value), minPrice + 100))}
            className="w-full accent-[#1e1e1e] cursor-pointer"
          />
        </div>
      </div>

      <Separator />

      {/* 4. Availability & Deals Switches */}
      <div className="space-y-2.5">
        <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#78716c]">
          Availability &amp; Savings
        </h3>
        <label className="flex items-center justify-between gap-2 cursor-pointer text-xs font-semibold text-[#2a2725]">
          <span>In Stock Only</span>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="w-4 h-4 rounded accent-[#ff9149] cursor-pointer"
          />
        </label>
        <label className="flex items-center justify-between gap-2 cursor-pointer text-xs font-semibold text-[#2a2725]">
          <span className="inline-flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-[#ff9149]" /> On Sale / Discounted
          </span>
          <input
            type="checkbox"
            checked={onSaleOnly}
            onChange={(e) => setOnSaleOnly(e.target.checked)}
            className="w-4 h-4 rounded accent-[#ff9149] cursor-pointer"
          />
        </label>
      </div>

      {activeFilterCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={resetFilters}
          className="w-full"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Filters ({activeFilterCount})
        </Button>
      ) : null}
    </div>
  );
}
