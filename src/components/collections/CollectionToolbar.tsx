"use client";

import React from "react";
import {
  LayoutGrid,
  Grid3X3,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  type CollectionSortKey,
  useCollectionFilters,
} from "./CollectionFilterContext";

export default function CollectionToolbar() {
  const {
    sort,
    searchQuery,
    gridCols,
    resultMeta,
    activeFilterCount,
    activeChips,
    setSort,
    setSearchQuery,
    setGridCols,
    setMobileFilterOpen,
    resetFilters,
  } = useCollectionFilters();

  return (
    <div className="space-y-3 mb-5">
      {/* Main Persistent Sort & Filter Utility Bar */}
      <div className="bg-white border border-[#ede2d6] rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-2.5 flex-1 min-w-[200px]">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden shrink-0"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters</span>
            {activeFilterCount > 0 ? (
              <span className="ml-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[var(--primary-color)] px-1 text-[10px] font-extrabold text-white">
                {activeFilterCount}
              </span>
            ) : null}
          </Button>

          {/* Instant Zero-Latency In-Collection Search */}
          <div className="relative flex-1 max-w-xs">
            <Search className="w-3.5 h-3.5 text-[#8c8279] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Filter in ${resultMeta.collectionTitle}...`}
              aria-label="Filter within collection"
              className="w-full h-9 pl-8 pr-8 rounded-xl bg-[#fdf6ee] border border-[#e8ddd2] text-xs font-medium text-[#1e1e1e] placeholder:text-[#8c8279] focus:outline-none focus:bg-white focus:border-[var(--primary-color)] transition-all"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8c8279] hover:text-[#1e1e1e]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : null}
          </div>

          <span className="hidden xl:inline text-xs font-semibold text-[#78716c] whitespace-nowrap tabular-nums">
            Showing <strong className="text-[#1e1e1e]">{resultMeta.shown}</strong> of{" "}
            <strong className="text-[#1e1e1e]">{resultMeta.total}</strong>
          </span>
        </div>

        {/* Right: Sort Select + Grid Density Toggle */}
        <div className="flex items-center gap-2.5 ml-auto">
          <div className="flex items-center gap-1.5">
            <label
              htmlFor="collection-layout-sort"
              className="text-xs text-[#78716c] font-semibold hidden sm:inline"
            >
              Sort:
            </label>
            <select
              id="collection-layout-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as CollectionSortKey)}
              className="h-9 border border-[#e8ddd2] rounded-xl px-3 text-xs font-bold bg-white text-[#1e1e1e] focus:outline-none focus:border-[var(--primary-color)] cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="discount-desc">Biggest Discount</option>
              <option value="newest">Newest First</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>

          {/* Desktop 3-col / 4-col View Switcher */}
          <div
            role="group"
            aria-label="Grid columns"
            className="hidden xl:inline-flex items-center rounded-xl border border-[#e8ddd2] bg-[#fdf6ee] p-0.5"
          >
            <button
              type="button"
              onClick={() => setGridCols(3)}
              title="3 columns (Spacious)"
              aria-label="3 columns"
              className={cn(
                "p-1.5 rounded-lg transition-colors",
                gridCols === 3
                  ? "bg-white text-[#1e1e1e] shadow-xs"
                  : "text-[#8c8279] hover:text-[#1e1e1e]"
              )}
            >
              <Grid3X3 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setGridCols(4)}
              title="4 columns (Compact)"
              aria-label="4 columns"
              className={cn(
                "p-1.5 rounded-lg transition-colors",
                gridCols === 4
                  ? "bg-white text-[#1e1e1e] shadow-xs"
                  : "text-[#8c8279] hover:text-[#1e1e1e]"
              )}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Removable Active Filter Chips Strip */}
      {activeChips.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2">
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.onRemove}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fff4eb] border border-[#ffd9bd] text-[#b84e0a] text-xs font-bold hover:bg-[#ff9149] hover:text-white hover:border-transparent transition-colors"
            >
              <span>{chip.label}</span>
              <X className="w-3 h-3" />
            </button>
          ))}
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-bold text-[#78716c] hover:text-[#1e1e1e] underline underline-offset-2 px-1"
          >
            Clear all
          </button>
        </div>
      ) : null}
    </div>
  );
}
