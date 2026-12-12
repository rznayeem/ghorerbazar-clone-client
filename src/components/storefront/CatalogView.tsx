"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Filter, SlidersHorizontal } from "lucide-react";
import type { Brand, Category, Product } from "@/types/store";
import { apiRequest } from "@/lib/api";
import { sanitizeProduct } from "@/lib/brand";
import ProductCard from "./ProductCard";
import CountdownTimer from "./CountdownTimer";
import CatalogFilters from "@/components/catalog/CatalogFilters";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";

interface CatalogViewProps {
  title: string;
  subtitle?: string;
  initialCategory?: string;
  initialBrand?: string;
  initialSearch?: string;
  initialFlag?: string;
  showFlashBanner?: boolean;
  initialProducts?: Product[];
  initialTotal?: number;
  initialCategories?: Category[];
  initialBrands?: Brand[];
}

export default function CatalogView({
  title,
  subtitle,
  initialCategory = "",
  initialBrand = "",
  initialSearch = "",
  initialFlag = "",
  showFlashBanner = false,
  initialProducts,
  initialTotal,
  initialCategories,
  initialBrands,
}: CatalogViewProps) {
  const hasServerProducts = initialProducts !== undefined;
  const hasServerMeta = initialCategories !== undefined;

  const [products, setProducts] = useState<Product[]>(initialProducts ?? []);
  const [total, setTotal] = useState<number>(initialTotal ?? initialProducts?.length ?? 0);
  const [loading, setLoading] = useState(!hasServerProducts);
  const [categories, setCategories] = useState<Category[]>(initialCategories ?? []);
  const [brands, setBrands] = useState<Brand[]>(initialBrands ?? []);

  const [category, setCategory] = useState(initialCategory);
  const [brand, setBrand] = useState(initialBrand);
  const [search, setSearch] = useState(initialSearch);
  const [flag, setFlag] = useState(initialFlag);
  const [sort, setSort] = useState("featured");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(5000);
  const [page, setPage] = useState(0);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const pageSize = 20;
  // Skip the first client fetch when Server Component already supplied hydrated products
  const skipNextFetchRef = useRef<boolean>(hasServerProducts);

  useEffect(() => {
    setCategory(initialCategory);
    setBrand(initialBrand);
    setSearch(initialSearch);
    setFlag(initialFlag);
    setPage(0);
  }, [initialCategory, initialBrand, initialSearch, initialFlag]);

  useEffect(() => {
    if (hasServerMeta) return;
    Promise.all([
      apiRequest<{ success: boolean; categories: Category[] }>("/api/categories"),
      apiRequest<{ success: boolean; brands: Brand[] }>("/api/brands"),
    ])
      .then(([cRes, bRes]) => {
        setCategories(cRes.categories || []);
        setBrands(bRes.brands || []);
      })
      .catch(() => {});
  }, [hasServerMeta]);

  useEffect(() => {
    if (skipNextFetchRef.current) {
      skipNextFetchRef.current = false;
      return;
    }

    const controller = new AbortController();
    setLoading(true);

    const qs = new URLSearchParams();
    if (category) qs.set("category", category);
    if (brand) qs.set("brand", brand);
    if (search) qs.set("keyword", search);
    if (flag) qs.set("flag", flag);
    if (minPrice > 0) qs.set("minPrice", String(minPrice));
    if (maxPrice < 5000) qs.set("maxPrice", String(maxPrice));
    qs.set("sort", sort);
    qs.set("skip", String(page * pageSize));
    qs.set("take", String(pageSize));

    apiRequest<{ success: boolean; products: Product[]; total: number }>(
      `/api/products?${qs.toString()}`,
      { signal: controller.signal }
    )
      .then((res) => {
        setProducts((res.products || []).map(sanitizeProduct));
        setTotal(res.total || 0);
      })
      .catch((err) => {
        if ((err as Error)?.name === "AbortError") return;
        setProducts([]);
        setTotal(0);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [category, brand, search, flag, minPrice, maxPrice, sort, page]);

  const totalPages = Math.ceil(total / pageSize);

  const clearFilters = () => {
    setCategory(initialCategory);
    setBrand(initialBrand);
    setFlag(initialFlag);
    setMinPrice(0);
    setMaxPrice(5000);
    setSort("featured");
    setPage(0);
  };

  const filterPanel = (
    <CatalogFilters
      categories={categories}
      brands={brands}
      category={category}
      brand={brand}
      flag={flag}
      minPrice={minPrice}
      maxPrice={maxPrice}
      onCategoryChange={(slug) => {
        setCategory(slug);
        setPage(0);
      }}
      onBrandChange={(slug) => {
        setBrand(slug);
        setPage(0);
      }}
      onFlagChange={(nextFlag) => {
        setFlag(nextFlag);
        setPage(0);
      }}
      onMinPriceChange={(v) => {
        setMinPrice(v);
        setPage(0);
      }}
      onMaxPriceChange={(v) => {
        setMaxPrice(v);
        setPage(0);
      }}
      onReset={clearFilters}
    />
  );

  return (
    <div className="gb-container py-6">
      <nav aria-label="Breadcrumb" className="text-xs text-[#78716c] flex items-center gap-1.5 mb-4">
        <Link href="/" className="hover:text-[var(--primary-color)]">
          Home
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#1e1e1e]">{title}</span>
      </nav>

      {showFlashBanner ? (
        <div className="mb-6 rounded-2xl bg-gradient-to-r from-[#1e1e1e] via-[#2d2621] to-[#b84e0a] text-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
          <div>
            <span className="inline-block bg-[#ff9149] text-[#1e1e1e] text-[11px] font-extrabold uppercase px-2.5 py-0.5 rounded-full mb-2">
              Limited Time Offers
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">{title}</h1>
            <p className="text-xs sm:text-sm text-[#e7e1da] mt-1">
              {subtitle || "Save big on authentic mustard oil, Sundarban honey, dates & organic staples."}
            </p>
          </div>
          <CountdownTimer />
        </div>
      ) : (
        <div className="gb-section-bar flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h1 className="gb-section-head text-2xl font-bold text-[#1e1e1e]">{title}</h1>
            {subtitle ? <p className="text-xs text-[#5a5550] mt-2 mb-2">{subtitle}</p> : null}
          </div>
          <div className="text-xs text-[#78716c] font-semibold pb-2">
            Showing {products.length} of {total} products
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
        <aside className="hidden lg:block bg-white border border-[#ede2d6] rounded-2xl p-5 h-fit sticky top-32 shadow-xs">
          <div className="flex items-center gap-2 font-bold text-sm text-[#1e1e1e] pb-3 mb-4 border-b border-[#f3ece4]">
            <Filter className="w-4 h-4 text-[var(--primary-color)]" />
            <span>Filter Products</span>
          </div>
          {filterPanel}
        </aside>

        <div>
          <div className="bg-white border border-[#ede2d6] rounded-2xl p-3 mb-5 flex items-center justify-between gap-3 flex-wrap shadow-xs">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filters
            </Button>
            <span className="hidden lg:inline text-xs font-semibold text-[#5a5550]">
              {total} {total === 1 ? "Product" : "Products"} Found
            </span>
            <div className="flex items-center gap-2 ml-auto">
              <label htmlFor="catalog-sort" className="text-xs text-[#78716c] font-semibold">
                Sort by:
              </label>
              <select
                id="catalog-sort"
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value);
                  setPage(0);
                }}
                className="border border-[#e8ddd2] rounded-xl px-2.5 py-1.5 text-xs font-semibold bg-white text-[#1e1e1e] focus:outline-none focus:border-[var(--primary-color)]"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="h-72 rounded-2xl" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white border border-[#ede2d6] rounded-2xl p-12 text-center space-y-3">
              <p className="font-bold text-[#1e1e1e] text-base">
                No products matched your selection
              </p>
              <Button type="button" variant="primary" size="sm" onClick={clearFilters}>
                Clear All Filters
              </Button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {products.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
              {totalPages > 1 ? (
                <div className="mt-8 flex items-center justify-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={page === 0}
                    onClick={() => setPage((p) => Math.max(0, p - 1))}
                  >
                    Previous
                  </Button>
                  <span className="text-xs font-semibold text-[#5a5550] px-2">
                    Page {page + 1} of {totalPages}
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={page + 1 >= totalPages}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    Next
                  </Button>
                </div>
              ) : null}
            </>
          )}
        </div>
      </div>

      {/* Accessible Mobile Filter Sheet */}
      <Sheet open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
        <SheetContent side="left" className="p-0 lg:hidden">
          <div className="px-5 py-4 bg-[#1e1e1e] text-white flex items-center justify-between">
            <SheetTitle className="text-sm font-bold text-white flex items-center gap-2">
              <Filter className="w-4 h-4 text-[#ff9149]" /> Filter Products
            </SheetTitle>
          </div>
          <div className="flex-1 overflow-y-auto p-5">{filterPanel}</div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
