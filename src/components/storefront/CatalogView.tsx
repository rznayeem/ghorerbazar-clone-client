"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Filter, SlidersHorizontal, X } from "lucide-react";
import type { Brand, Category, Product } from "@/types/store";
import { apiRequest, formatTaka } from "@/lib/api";
import ProductCard from "./ProductCard";
import CountdownTimer from "./CountdownTimer";

interface CatalogViewProps {
  title: string;
  subtitle?: string;
  initialCategory?: string;
  initialBrand?: string;
  initialSearch?: string;
  initialFlag?: string;
  showFlashBanner?: boolean;
}

export default function CatalogView({
  title,
  subtitle,
  initialCategory = "",
  initialBrand = "",
  initialSearch = "",
  initialFlag = "",
  showFlashBanner = false,
}: CatalogViewProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);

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

  useEffect(() => {
    setCategory(initialCategory);
    setBrand(initialBrand);
    setSearch(initialSearch);
    setFlag(initialFlag);
    setPage(0);
  }, [initialCategory, initialBrand, initialSearch, initialFlag]);

  useEffect(() => {
    Promise.all([
      apiRequest<{ success: boolean; categories: Category[] }>("/api/categories"),
      apiRequest<{ success: boolean; brands: Brand[] }>("/api/brands"),
    ])
      .then(([cRes, bRes]) => {
        setCategories(cRes.categories || []);
        setBrands(bRes.brands || []);
      })
      .catch(() => {});
  }, []);

  const fetchCatalog = useCallback(async () => {
    setLoading(true);
    try {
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

      const res = await apiRequest<{ success: boolean; products: Product[]; total: number }>(
        `/api/products?${qs.toString()}`
      );
      setProducts(res.products || []);
      setTotal(res.total || 0);
    } catch {
      setProducts([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [category, brand, search, flag, minPrice, maxPrice, sort, page]);

  useEffect(() => {
    fetchCatalog();
  }, [fetchCatalog]);

  const topCategories = categories.filter((c) => !c.parentId);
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

  const FilterPanel = (
    <div className="space-y-6">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Quick Collections</h3>
        <div className="flex flex-wrap gap-1.5">
          {[
            { key: "", label: "All" },
            { key: "best-selling", label: "Best Selling" },
            { key: "offered", label: "Offers" },
            { key: "flash-sale", label: "Flash Sale" },
            { key: "organic", label: "Organic" },
            { key: "new-arrival", label: "New Arrivals" },
            { key: "combo", label: "Combo" },
          ].map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => {
                setFlag(f.key);
                setPage(0);
              }}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors ${
                flag === f.key
                  ? "text-white border-transparent"
                  : "bg-white text-gray-700 border-gray-200 hover:border-[var(--primary-color)]"
              }`}
              style={flag === f.key ? { backgroundColor: "var(--primary-color)" } : undefined}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Slider (mirrors noUiSlider priceSlider in main.js) */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">Price Range</h3>
          <span className="text-xs font-bold text-[var(--primary-color)]">
            {formatTaka(minPrice)} – {maxPrice >= 5000 ? "৳5,000+" : formatTaka(maxPrice)}
          </span>
        </div>
        <div className="space-y-2">
          <input
            type="range"
            min={0}
            max={4500}
            step={100}
            value={minPrice}
            onChange={(e) => {
              const v = Number(e.target.value);
              setMinPrice(Math.min(v, maxPrice - 100));
              setPage(0);
            }}
            className="w-full accent-[#f48721]"
          />
          <input
            type="range"
            min={200}
            max={5000}
            step={100}
            value={maxPrice}
            onChange={(e) => {
              const v = Number(e.target.value);
              setMaxPrice(Math.max(v, minPrice + 100));
              setPage(0);
            }}
            className="w-full accent-[#041f1e]"
          />
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2.5">Categories</h3>
        <div className="space-y-1 max-h-64 overflow-y-auto pr-1">
          <button
            type="button"
            onClick={() => {
              setCategory("");
              setPage(0);
            }}
            className={`w-full text-left px-2.5 py-1.5 rounded text-xs font-semibold ${
              !category ? "bg-[#FFF2EA] text-[var(--primary-color)]" : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            All Categories
          </button>
          {topCategories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setCategory(c.slug);
                setPage(0);
              }}
              className={`w-full text-left px-2.5 py-1.5 rounded text-xs font-semibold flex justify-between ${
                category === c.slug ? "bg-[#FFF2EA] text-[var(--primary-color)]" : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <span className="truncate">{c.name}</span>
              {c._count?.products ? <span className="text-gray-400">({c._count.products})</span> : null}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2.5">Brands</h3>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => {
              setBrand("");
              setPage(0);
            }}
            className={`w-full text-left px-2.5 py-1.5 rounded text-xs font-semibold ${
              !brand ? "bg-[#FFF2EA] text-[var(--primary-color)]" : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            All Brands
          </button>
          {brands.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => {
                setBrand(b.slug);
                setPage(0);
              }}
              className={`w-full text-left px-2.5 py-1.5 rounded text-xs font-semibold flex justify-between ${
                brand === b.slug ? "bg-[#FFF2EA] text-[var(--primary-color)]" : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <span>{b.name}</span>
              {b._count?.products ? <span className="text-gray-400">({b._count.products})</span> : null}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={clearFilters}
        className="w-full py-2 text-xs font-bold border border-gray-300 rounded-lg hover:bg-gray-100"
      >
        Reset Filters
      </button>
    </div>
  );

  return (
    <div className="gb-container py-6">
      <div className="text-xs text-gray-500 flex items-center gap-1.5 mb-4">
        <Link href="/" className="hover:text-[var(--primary-color)]">Home</Link>
        <span>/</span>
        <span className="font-semibold text-[#222831]">{title}</span>
      </div>

      {showFlashBanner ? (
        <div className="mb-6 rounded-2xl bg-gradient-to-r from-[#041f1e] via-[#0c3937] to-[#f48721] text-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
          <div>
            <span className="inline-block bg-[#ff3f33] text-white text-[11px] font-extrabold uppercase px-2.5 py-0.5 rounded-full mb-2">
              Limited Time Offers
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold">{title}</h1>
            <p className="text-xs sm:text-sm text-gray-200 mt-1">
              {subtitle || "Save big on authentic mustard oil, Sundarban honey, dates & daily groceries."}
            </p>
          </div>
          <CountdownTimer />
        </div>
      ) : (
        <div className="gb-section-bar flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h1 className="gb-section-head text-2xl font-extrabold text-[#222831]">{title}</h1>
            {subtitle ? <p className="text-xs text-gray-500 mt-2 mb-2">{subtitle}</p> : null}
          </div>
          <div className="text-xs text-gray-500 font-semibold pb-2">
            Showing {products.length} of {total} products
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
        <aside className="hidden lg:block bg-white border border-gray-200 rounded-xl p-5 h-fit sticky top-32">
          <div className="flex items-center gap-2 font-bold text-sm text-[#222831] pb-3 mb-4 border-b">
            <Filter className="w-4 h-4 text-[var(--primary-color)]" />
            <span>Filter Products</span>
          </div>
          {FilterPanel}
        </aside>

        <div>
          <div className="bg-white border border-gray-200 rounded-xl p-3 mb-5 flex items-center justify-between gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filters
            </button>
            <span className="hidden lg:inline text-xs font-semibold text-gray-600">
              {total} {total === 1 ? "Product" : "Products"} Found
            </span>
            <div className="flex items-center gap-2 ml-auto">
              <label className="text-xs text-gray-500 font-semibold">Sort by:</label>
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value);
                  setPage(0);
                }}
                className="border border-gray-300 rounded-lg px-2.5 py-1.5 text-xs font-semibold bg-white"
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
                <div key={i} className="bg-white border rounded-lg p-3 h-72 animate-pulse" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
              <p className="font-bold text-gray-800 text-base">No products matched your selection</p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 px-5 py-2 rounded-lg text-white text-xs font-bold"
                style={{ backgroundColor: "var(--primary-color)" }}
              >
                Clear All Filters
              </button>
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
                  <button
                    type="button"
                    disabled={page === 0}
                    onClick={() => setPage((p) => Math.max(0, p - 1))}
                    className="px-3.5 py-2 rounded-lg border bg-white text-xs font-bold disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <span className="text-xs font-semibold text-gray-600 px-2">
                    Page {page + 1} of {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page + 1 >= totalPages}
                    onClick={() => setPage((p) => p + 1)}
                    className="px-3.5 py-2 rounded-lg border bg-white text-xs font-bold disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              ) : null}
            </>
          )}
        </div>
      </div>

      {mobileFilterOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileFilterOpen(false)} />
          <div className="relative bg-white w-[300px] max-w-[85vw] h-full p-5 overflow-y-auto z-10">
            <div className="flex items-center justify-between pb-3 mb-4 border-b">
              <span className="font-bold text-sm">Filter Products</span>
              <button type="button" onClick={() => setMobileFilterOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            {FilterPanel}
          </div>
        </div>
      ) : null}
    </div>
  );
}
