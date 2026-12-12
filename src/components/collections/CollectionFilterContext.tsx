"use client";

import React, {
  Suspense,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { formatTaka } from "@/lib/formatters";

export type CollectionSortKey =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "discount-desc"
  | "newest"
  | "name-asc";

export type CollectionFlagKey =
  | ""
  | "best-selling"
  | "offered"
  | "flash-sale"
  | "organic"
  | "new-arrival"
  | "combo";

export interface ActiveFilterChip {
  key: string;
  label: string;
  onRemove: () => void;
}

export interface CollectionResultMeta {
  shown: number;
  total: number;
  collectionTitle: string;
  slug: string;
}

export const DEFAULT_MAX_PRICE = 5000;

export const QUICK_FLAG_OPTIONS: { key: CollectionFlagKey; label: string }[] = [
  { key: "", label: "All" },
  { key: "best-selling", label: "Best Selling" },
  { key: "offered", label: "Offers" },
  { key: "flash-sale", label: "Flash Sale" },
  { key: "organic", label: "Organic" },
  { key: "new-arrival", label: "New Arrivals" },
  { key: "combo", label: "Combo Packs" },
];

interface CollectionFilterContextValue {
  flag: CollectionFlagKey;
  sort: CollectionSortKey;
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  onSaleOnly: boolean;
  searchQuery: string;
  page: number;
  pageSize: 12 | 16 | 24;
  gridCols: 3 | 4;
  mobileFilterOpen: boolean;
  resultMeta: CollectionResultMeta;
  activeFilterCount: number;
  activeChips: ActiveFilterChip[];
  setFlag: (v: CollectionFlagKey) => void;
  setSort: (v: CollectionSortKey) => void;
  setPriceRange: (min: number, max: number) => void;
  setInStockOnly: (v: boolean) => void;
  setOnSaleOnly: (v: boolean) => void;
  setSearchQuery: (v: string) => void;
  setPage: (p: number) => void;
  setPageSize: (size: 12 | 16 | 24) => void;
  setGridCols: (cols: 3 | 4) => void;
  setMobileFilterOpen: (open: boolean) => void;
  setResultMeta: (meta: CollectionResultMeta) => void;
  resetFilters: () => void;
}

const CollectionFilterContext = createContext<CollectionFilterContextValue | null>(null);

function parseNumberParam(raw: string | null, fallback: number, min: number, max: number): number {
  if (!raw) return fallback;
  const n = Number(raw);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

/**
 * Isolated `<Suspense>`-wrapped URL hydrator so reading `useSearchParams()`
 * NEVER suspends the statically prerendered Collection Sidebar, Toolbar, or Product Grid.
 */
function CollectionUrlHydrator({
  onHydrate,
}: {
  onHydrate: (params: {
    flag: CollectionFlagKey;
    sort: CollectionSortKey;
    minPrice: number;
    maxPrice: number;
    inStockOnly: boolean;
    onSaleOnly: boolean;
    searchQuery: string;
    page: number;
  }) => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastSyncKeyRef = useRef<string>("");

  useEffect(() => {
    const syncKey = `${pathname}?${searchParams.toString()}`;
    if (lastSyncKeyRef.current === syncKey) return;
    lastSyncKeyRef.current = syncKey;

    onHydrate({
      flag: (searchParams.get("flag") as CollectionFlagKey) || "",
      sort: (searchParams.get("sort") as CollectionSortKey) || "featured",
      minPrice: parseNumberParam(searchParams.get("min"), 0, 0, DEFAULT_MAX_PRICE - 100),
      maxPrice: parseNumberParam(searchParams.get("max"), DEFAULT_MAX_PRICE, 100, DEFAULT_MAX_PRICE),
      inStockOnly: searchParams.get("inStock") === "1",
      onSaleOnly: searchParams.get("sale") === "1",
      searchQuery: searchParams.get("q") || "",
      page: parseNumberParam(searchParams.get("page"), 1, 1, 999),
    });
  }, [pathname, searchParams, onHydrate]);

  return null;
}

export function CollectionFilterProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prevPathRef = useRef(pathname);
  const urlReadyRef = useRef(false);

  const [flag, setFlagState] = useState<CollectionFlagKey>("");
  const [sort, setSortState] = useState<CollectionSortKey>("featured");
  const [minPrice, setMinPriceState] = useState<number>(0);
  const [maxPrice, setMaxPriceState] = useState<number>(DEFAULT_MAX_PRICE);
  const [inStockOnly, setInStockOnlyState] = useState<boolean>(false);
  const [onSaleOnly, setOnSaleOnlyState] = useState<boolean>(false);
  const [searchQuery, setSearchQueryState] = useState<string>("");
  const [page, setPageState] = useState<number>(1);
  const [pageSize, setPageSizeState] = useState<12 | 16 | 24>(16);
  const [gridCols, setGridCols] = useState<3 | 4>(4);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [resultMeta, setResultMeta] = useState<CollectionResultMeta>({
    shown: 0,
    total: 0,
    collectionTitle: "Collections",
    slug: "all",
  });

  const handleUrlHydrate = useCallback(
    (next: {
      flag: CollectionFlagKey;
      sort: CollectionSortKey;
      minPrice: number;
      maxPrice: number;
      inStockOnly: boolean;
      onSaleOnly: boolean;
      searchQuery: string;
      page: number;
    }) => {
      setFlagState(next.flag);
      setSortState(next.sort);
      setMinPriceState(next.minPrice);
      setMaxPriceState(next.maxPrice);
      setInStockOnlyState(next.inStockOnly);
      setOnSaleOnlyState(next.onSaleOnly);
      setSearchQueryState(next.searchQuery);
      setPageState(next.page);
      urlReadyRef.current = true;
    },
    []
  );

  // Reset pagination & inline search cleanly when switching between collection routes
  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      setPageState(1);
      setSearchQueryState("");
    }
  }, [pathname]);

  // Shallow-sync active filter state to URL query params (zero RSC refetch, shareable links)
  useEffect(() => {
    if (typeof window === "undefined" || !urlReadyRef.current) return;
    const params = new URLSearchParams();
    if (flag) params.set("flag", flag);
    if (sort !== "featured") params.set("sort", sort);
    if (minPrice > 0) params.set("min", String(minPrice));
    if (maxPrice < DEFAULT_MAX_PRICE) params.set("max", String(maxPrice));
    if (inStockOnly) params.set("inStock", "1");
    if (onSaleOnly) params.set("sale", "1");
    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    if (page > 1) params.set("page", String(page));

    const qs = params.toString();
    const nextUrl = qs ? `${pathname}?${qs}` : pathname;
    const currentUrl = `${window.location.pathname}${window.location.search}`;
    if (nextUrl !== currentUrl) {
      window.history.replaceState(window.history.state, "", nextUrl);
    }
  }, [pathname, flag, sort, minPrice, maxPrice, inStockOnly, onSaleOnly, searchQuery, page]);

  const setFlag = useCallback((v: CollectionFlagKey) => {
    setFlagState(v);
    setPageState(1);
  }, []);

  const setSort = useCallback((v: CollectionSortKey) => {
    setSortState(v);
    setPageState(1);
  }, []);

  const setPriceRange = useCallback((min: number, max: number) => {
    setMinPriceState(min);
    setMaxPriceState(max);
    setPageState(1);
  }, []);

  const setInStockOnly = useCallback((v: boolean) => {
    setInStockOnlyState(v);
    setPageState(1);
  }, []);

  const setOnSaleOnly = useCallback((v: boolean) => {
    setOnSaleOnlyState(v);
    setPageState(1);
  }, []);

  const setSearchQuery = useCallback((v: string) => {
    setSearchQueryState(v);
    setPageState(1);
  }, []);

  const setPage = useCallback((p: number) => {
    setPageState(Math.max(1, p));
  }, []);

  const setPageSize = useCallback((size: 12 | 16 | 24) => {
    setPageSizeState(size);
    setPageState(1);
  }, []);

  const resetFilters = useCallback(() => {
    setFlagState("");
    setSortState("featured");
    setMinPriceState(0);
    setMaxPriceState(DEFAULT_MAX_PRICE);
    setInStockOnlyState(false);
    setOnSaleOnlyState(false);
    setSearchQueryState("");
    setPageState(1);
  }, []);

  const activeChips = useMemo<ActiveFilterChip[]>(() => {
    const chips: ActiveFilterChip[] = [];
    if (flag) {
      const label = QUICK_FLAG_OPTIONS.find((f) => f.key === flag)?.label || flag;
      chips.push({ key: "flag", label, onRemove: () => setFlag("") });
    }
    if (minPrice > 0 || maxPrice < DEFAULT_MAX_PRICE) {
      const maxText = maxPrice >= DEFAULT_MAX_PRICE ? "৳5,000+" : formatTaka(maxPrice);
      chips.push({
        key: "price",
        label: `Price: ${formatTaka(minPrice)} – ${maxText}`,
        onRemove: () => setPriceRange(0, DEFAULT_MAX_PRICE),
      });
    }
    if (inStockOnly) {
      chips.push({ key: "inStock", label: "In Stock Only", onRemove: () => setInStockOnly(false) });
    }
    if (onSaleOnly) {
      chips.push({ key: "onSale", label: "On Sale", onRemove: () => setOnSaleOnly(false) });
    }
    if (searchQuery.trim()) {
      chips.push({
        key: "search",
        label: `Search: "${searchQuery.trim()}"`,
        onRemove: () => setSearchQuery(""),
      });
    }
    return chips;
  }, [
    flag,
    minPrice,
    maxPrice,
    inStockOnly,
    onSaleOnly,
    searchQuery,
    setFlag,
    setPriceRange,
    setInStockOnly,
    setOnSaleOnly,
    setSearchQuery,
  ]);

  const value = useMemo<CollectionFilterContextValue>(
    () => ({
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
      mobileFilterOpen,
      resultMeta,
      activeFilterCount: activeChips.length,
      activeChips,
      setFlag,
      setSort,
      setPriceRange,
      setInStockOnly,
      setOnSaleOnly,
      setSearchQuery,
      setPage,
      setPageSize,
      setGridCols,
      setMobileFilterOpen,
      setResultMeta,
      resetFilters,
    }),
    [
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
      mobileFilterOpen,
      resultMeta,
      activeChips,
      setFlag,
      setSort,
      setPriceRange,
      setInStockOnly,
      setOnSaleOnly,
      setSearchQuery,
      setPage,
      setPageSize,
      resetFilters,
    ]
  );

  return (
    <CollectionFilterContext.Provider value={value}>
      <Suspense fallback={null}>
        <CollectionUrlHydrator onHydrate={handleUrlHydrate} />
      </Suspense>
      {children}
    </CollectionFilterContext.Provider>
  );
}

export function useCollectionFilters() {
  const ctx = useContext(CollectionFilterContext);
  if (!ctx) {
    throw new Error("useCollectionFilters must be used inside CollectionFilterProvider");
  }
  return ctx;
}
