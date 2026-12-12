"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { PackageSearch, RotateCcw } from "lucide-react";
import type { Product } from "@/types/store";
import { apiRequest } from "@/lib/api";
import { sanitizeProduct } from "@/lib/brand";
import { calculateDiscountPercent } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import ProductCard from "@/components/storefront/ProductCard";
import CountdownTimer from "@/components/storefront/CountdownTimer";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DEFAULT_MAX_PRICE,
  type CollectionFlagKey,
  useCollectionFilters,
} from "./CollectionFilterContext";
import CollectionPagination from "./CollectionPagination";

export interface CollectionSubcategoryLink {
  id: number;
  name: string;
  slug: string;
}

interface CollectionGridClientProps {
  slug: string;
  title: string;
  subtitle: string;
  showFlashBanner?: boolean;
  subcategories?: CollectionSubcategoryLink[];
  initialProducts: Product[];
  initialTotal: number;
}

function matchesFlag(product: Product, flag: CollectionFlagKey): boolean {
  switch (flag) {
    case "best-selling":
      return Boolean(product.isBestSelling || product.isTopSelling);
    case "offered":
      return Boolean(product.isOffered || (product.regularPrice && product.regularPrice > product.price));
    case "flash-sale":
      return Boolean(product.isFlashSale);
    case "organic":
      return Boolean(product.isOrganicCertified);
    case "new-arrival":
      return Boolean(product.isNewArrival);
    case "combo":
      return Boolean(product.isCombo);
    default:
      return true;
  }
}

export default function CollectionGridClient({
  slug,
  title,
  subtitle,
  showFlashBanner = false,
  subcategories = [],
  initialProducts,
  initialTotal,
}: CollectionGridClientProps) {
  const {
    flag,
    sort,
    minPrice,
    maxPrice,
    inStockOnly,
    onSaleOnly,
    searchQuery,
    page,
    pageSize,
    gridCols,
    activeFilterCount,
    setPage,
    setPageSize,
    setResultMeta,
    resetFilters,
  } = useCollectionFilters();

  // When the entire collection fits in our statically cached SSR payload (<= 60 SKUs),
  // filtering, sorting & pagination execute synchronously in memory at 0ms latency!
  const isCompleteInMemory = initialTotal <= initialProducts.length;

  // Enterprise server-query fallback when a huge collection exceeds initial SSR payload
  const [serverProducts, setServerProducts] = useState<Product[]>(initialProducts);
  const [serverTotal, setServerTotal] = useState<number>(initialTotal);
  const [serverLoading, setServerLoading] = useState(false);
  const firstServerRunRef = useRef(true);

  useEffect(() => {
    setServerProducts(initialProducts);
    setServerTotal(initialTotal);
    firstServerRunRef.current = true;
  }, [slug, initialProducts, initialTotal]);

  useEffect(() => {
    if (isCompleteInMemory) return;

    const isDefaultQuery =
      !flag &&
      sort === "featured" &&
      minPrice === 0 &&
      maxPrice >= DEFAULT_MAX_PRICE &&
      !searchQuery.trim() &&
      page === 1;

    if (firstServerRunRef.current && isDefaultQuery) {
      firstServerRunRef.current = false;
      return;
    }
    firstServerRunRef.current = false;

    const controller = new AbortController();
    const timer = setTimeout(() => {
      setServerLoading(true);
      const qs = new URLSearchParams();
      if (slug && slug !== "all") qs.set("category", slug);
      if (flag) qs.set("flag", flag);
      if (searchQuery.trim()) qs.set("keyword", searchQuery.trim());
      if (minPrice > 0) qs.set("minPrice", String(minPrice));
      if (maxPrice < DEFAULT_MAX_PRICE) qs.set("maxPrice", String(maxPrice));
      qs.set("sort", sort === "discount-desc" ? "featured" : sort);
      qs.set("skip", String((page - 1) * pageSize));
      qs.set("take", String(pageSize));

      apiRequest<{ success: boolean; products: Product[]; total: number }>(
        `/api/products?${qs.toString()}`,
        { signal: controller.signal }
      )
        .then((res) => {
          setServerProducts((res.products || []).map(sanitizeProduct));
          setServerTotal(res.total || 0);
        })
        .catch((err) => {
          if ((err as Error)?.name === "AbortError") return;
          setServerProducts([]);
          setServerTotal(0);
        })
        .finally(() => {
          if (!controller.signal.aborted) setServerLoading(false);
        });
    }, 140);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [isCompleteInMemory, slug, flag, sort, minPrice, maxPrice, searchQuery, page, pageSize]);

  // Synchronous 0ms filtering, sorting & pagination for statically cached collections
  const clientComputed = useMemo(() => {
    const source = isCompleteInMemory ? initialProducts : serverProducts;
    const q = searchQuery.trim().toLowerCase();

    let list = source.filter((p) => {
      if (isCompleteInMemory) {
        if (!matchesFlag(p, flag)) return false;
        if (minPrice > 0 && p.price < minPrice) return false;
        if (maxPrice < DEFAULT_MAX_PRICE && p.price > maxPrice) return false;
        if (q) {
          const hay = `${p.name} ${p.shortDesc || ""} ${p.category?.name || ""}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
      }
      if (inStockOnly && p.stock <= 0) return false;
      if (onSaleOnly && !(p.regularPrice && p.regularPrice > p.price)) return false;
      return true;
    });

    if (isCompleteInMemory || sort === "discount-desc") {
      list = [...list];
      switch (sort) {
        case "price-asc":
          list.sort((a, b) => a.price - b.price);
          break;
        case "price-desc":
          list.sort((a, b) => b.price - a.price);
          break;
        case "discount-desc":
          list.sort(
            (a, b) =>
              calculateDiscountPercent(b.price, b.regularPrice) -
              calculateDiscountPercent(a.price, a.regularPrice)
          );
          break;
        case "newest":
          list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival) || b.id - a.id);
          break;
        case "name-asc":
          list.sort((a, b) => a.name.localeCompare(b.name));
          break;
        default:
          list.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || a.id - b.id);
      }
    }

    const totalFiltered = isCompleteInMemory ? list.length : serverTotal;
    const totalPages = Math.max(1, Math.ceil(totalFiltered / pageSize));
    const safePage = Math.min(page, totalPages);
    const paged = isCompleteInMemory
      ? list.slice((safePage - 1) * pageSize, safePage * pageSize)
      : list;

    return {
      items: paged,
      total: totalFiltered,
      totalPages,
      safePage,
    };
  }, [
    isCompleteInMemory,
    initialProducts,
    serverProducts,
    serverTotal,
    flag,
    minPrice,
    maxPrice,
    searchQuery,
    inStockOnly,
    onSaleOnly,
    sort,
    page,
    pageSize,
  ]);

  // Sync active collection title & live counts up to the persistent Layout Toolbar & Breadcrumb
  useEffect(() => {
    setResultMeta({
      shown: clientComputed.items.length,
      total: clientComputed.total,
      collectionTitle: title,
      slug,
    });
  }, [clientComputed.items.length, clientComputed.total, title, slug, setResultMeta]);

  const gridClassName = cn(
    "grid grid-cols-2 md:grid-cols-3 gap-4",
    gridCols === 4 ? "xl:grid-cols-4" : "xl:grid-cols-3"
  );

  return (
    <div className="space-y-5">
      {/* Collection Header Banner (swaps smoothly per collection while sidebar & toolbar persist) */}
      {showFlashBanner ? (
        <div className="rounded-2xl bg-gradient-to-r from-[#1e1e1e] via-[#2d2621] to-[#b84e0a] text-white p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
          <div>
            <span className="inline-block bg-[#ff9149] text-[#1e1e1e] text-[10.5px] font-extrabold uppercase px-2.5 py-0.5 rounded-full mb-2">
              Limited Time Offers
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">{title}</h1>
            <p className="text-xs sm:text-sm text-[#e7e1da] mt-1">{subtitle}</p>
          </div>
          <CountdownTimer />
        </div>
      ) : (
        <div className="bg-white border border-[#ede2d6] rounded-2xl p-5 shadow-xs space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h1 className="gb-section-head text-2xl sm:text-[26px] font-bold text-[#1e1e1e]">
                {title}
              </h1>
              <p className="text-xs sm:text-sm text-[#5a5550] mt-1.5">{subtitle}</p>
            </div>
            <span className="text-xs font-bold text-[#b84e0a] bg-[#fff4eb] border border-[#ffd9bd] px-3 py-1 rounded-full tabular-nums">
              {clientComputed.total} {clientComputed.total === 1 ? "Product" : "Products"}
            </span>
          </div>

          {/* Instant Prefetched Subcategory Quick-Jump Pills */}
          {subcategories.length > 0 ? (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {subcategories.map((sub) => (
                <Link
                  key={sub.id}
                  href={`/collections/${sub.slug}`}
                  prefetch
                  className="px-3 py-1 rounded-full text-xs font-bold bg-[#fdf6ee] border border-[#e8ddd2] text-[#2a2725] hover:border-[var(--primary-color)] hover:bg-[#fff4eb] hover:text-[#b84e0a] transition-colors"
                >
                  {sub.name}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      )}

      {/* Product Grid or Enterprise Fallback Skeleton */}
      {serverLoading ? (
        <div className={gridClassName}>
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-72 rounded-2xl" />
          ))}
        </div>
      ) : clientComputed.items.length === 0 ? (
        <div className="bg-white border border-[#ede2d6] rounded-2xl p-12 text-center space-y-3 shadow-xs">
          <PackageSearch className="w-11 h-11 text-[#ff9149] mx-auto opacity-85" />
          <h2 className="font-display text-lg font-bold text-[#1e1e1e]">
            No matching products found
          </h2>
          <p className="text-xs text-[#5a5550] max-w-md mx-auto">
            {activeFilterCount > 0
              ? "Try broadening your price range or removing one of the active filters."
              : "This collection currently has no available items. Explore our full organic pantry."}
          </p>
          <div className="flex items-center justify-center gap-2.5 pt-2">
            {activeFilterCount > 0 ? (
              <Button type="button" variant="primary" size="sm" onClick={resetFilters}>
                <RotateCcw className="w-3.5 h-3.5" /> Clear All Filters
              </Button>
            ) : null}
            <Button asChild variant="outline" size="sm">
              <Link href="/collections/all" prefetch>
                Browse All Products
              </Link>
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className={gridClassName}>
            {clientComputed.items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <CollectionPagination
            page={clientComputed.safePage}
            totalPages={clientComputed.totalPages}
            totalItems={clientComputed.total}
            pageSize={pageSize}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
          />
        </>
      )}
    </div>
  );
}
