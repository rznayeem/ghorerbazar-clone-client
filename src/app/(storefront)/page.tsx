"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { apiRequest } from "@/lib/api";
import type { HomepageSectionConfig, Product, Testimonial } from "@/types/store";
import SafeImage from "@/components/storefront/SafeImage";
import StorefrontPageRenderer, {
  FALLBACK_HERO_MAIN,
  FALLBACK_HERO_SIDE,
  FALLBACK_MID_BANNER,
  type StorefrontCatalogSnapshot,
} from "@/components/page-builder/StorefrontPageRenderer";
import { DEFAULT_HOMEPAGE_VISUAL_SECTIONS } from "@/components/page-builder/blockCatalog";
import type { DesignFrame, DesignProduct } from "@/lib/design";

interface RecentPurchase {
  customerName: string;
  city: string;
  productName: string;
  productImage?: string | null;
  productSlug: string;
  createdAt: string;
}

interface HomeResponse {
  success: boolean;
  sections: {
    topSelling: Product[];
    allNaturalHoney: Product[];
    premiumDates: Product[];
    cookingEssentials: Product[];
    organicCertified: Product[];
    comboDeals: Product[];
    justForYou: Product[];
    allProducts?: Product[];
    totalProductsCount: number;
  };
  testimonials: Testimonial[];
  recentPurchases: RecentPurchase[];
}

export default function HomePage() {
  const { bootstrap, settings } = useStore();
  const [home, setHome] = useState<HomeResponse | null>(null);
  const [designFrames, setDesignFrames] = useState<DesignFrame[]>([]);
  const [designProducts, setDesignProducts] = useState<DesignProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);

  const [justForYou, setJustForYou] = useState<Product[]>([]);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const [proofIdx, setProofIdx] = useState(0);
  const [proofVisible, setProofVisible] = useState(false);
  const [proofDismissed, setProofDismissed] = useState(false);

  useEffect(() => {
    Promise.all([
      apiRequest<HomeResponse>("/api/storefront/home"),
      apiRequest<{ success: boolean; frames: DesignFrame[]; products: DesignProduct[] }>("/api/design-frames/published").catch(
        () => ({ frames: [], products: [] })
      ),
    ])
      .then(([data, df]) => {
        setHome(data);
        setDesignFrames((df.frames || []).map((f) => ({ ...f, elements: Array.isArray(f.elements) ? f.elements : [] })));
        setDesignProducts(df.products || []);
        setJustForYou(data.sections.justForYou || []);
        setHasMore((data.sections.justForYou?.length || 0) < (data.sections.totalProductsCount || 0));
        setOffline(false);
      })
      .catch(() => setOffline(true))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!settings.showRecentPurchaseToast || proofDismissed || !home?.recentPurchases?.length) return;
    const showTimer = setTimeout(() => setProofVisible(true), 6000);
    const cycle = setInterval(() => {
      setProofVisible(false);
      setTimeout(() => {
        setProofIdx((i) => (i + 1) % home.recentPurchases.length);
        setProofVisible(true);
      }, 2500);
    }, 14000);
    return () => {
      clearTimeout(showTimer);
      clearInterval(cycle);
    };
  }, [settings.showRecentPurchaseToast, proofDismissed, home?.recentPurchases]);

  const handleLoadMore = async () => {
    setLoadingMore(true);
    try {
      const res = await apiRequest<{ success: boolean; products: Product[]; total: number }>(
        `/api/products?skip=${justForYou.length}&take=10`
      );
      const existingIds = new Set(justForYou.map((p) => p.id));
      const appended = (res.products || []).filter((p) => !existingIds.has(p.id));
      const next = [...justForYou, ...appended];
      setJustForYou(next);
      setHasMore(next.length < res.total && appended.length > 0);
    } catch {
      setHasMore(false);
    } finally {
      setLoadingMore(false);
    }
  };

  const sectionOrder: HomepageSectionConfig[] = settings.homepageSections?.length
    ? settings.homepageSections
    : DEFAULT_HOMEPAGE_VISUAL_SECTIONS;

  const catalogSnapshot: StorefrontCatalogSnapshot = useMemo(
    () => ({
      topSelling: home?.sections.topSelling || [],
      allNaturalHoney: home?.sections.allNaturalHoney || [],
      premiumDates: home?.sections.premiumDates || [],
      cookingEssentials: home?.sections.cookingEssentials || [],
      organicCertified: home?.sections.organicCertified || [],
      comboDeals: home?.sections.comboDeals || [],
      justForYou,
      allProducts: home?.sections.allProducts || justForYou,
      testimonials: home?.testimonials || [],
      featuredCategories: bootstrap?.featuredCategories || [],
      brands: bootstrap?.brands || [],
      heroMain: bootstrap?.banners.heroMain?.length ? bootstrap.banners.heroMain : FALLBACK_HERO_MAIN,
      heroSide: bootstrap?.banners.heroSide?.[0] || FALLBACK_HERO_SIDE,
      midBanner: bootstrap?.banners.midFull?.[0] || FALLBACK_MID_BANNER,
      designFrames,
      designProducts,
    }),
    [bootstrap, designFrames, designProducts, home, justForYou]
  );

  const currentProof = home?.recentPurchases?.[proofIdx];

  return (
    <div className="pb-10">
      {offline ? (
        <div className="gb-container pt-4">
          <div className="rounded-lg bg-amber-50 border border-amber-300 px-4 py-3 text-xs sm:text-sm text-amber-900">
            <strong>Backend Connection Notice:</strong> Make sure PostgreSQL &amp; Express API (`http://localhost:4000`) are running to load live products.
          </div>
        </div>
      ) : null}

      {loading && !home ? (
        <div className="gb-container py-6 space-y-6">
          <div className="h-[320px] rounded-2xl bg-white border animate-pulse" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-56 rounded-xl bg-white border animate-pulse" />
            ))}
          </div>
        </div>
      ) : (
        <StorefrontPageRenderer
          sections={sectionOrder}
          catalog={catalogSnapshot}
          hasMoreJustForYou={hasMore}
          loadingMoreJustForYou={loadingMore}
          onLoadMoreJustForYou={handleLoadMore}
        />
      )}

      {/* Recent Purchase Social Proof Toast */}
      {proofVisible && currentProof && !proofDismissed ? (
        <div className="fixed bottom-20 lg:bottom-5 left-4 z-40 max-w-[320px] bg-white border border-gray-200 rounded-xl shadow-xl p-3 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4">
          <Link href={`/products/${currentProof.productSlug}`} className="w-12 h-12 rounded-lg overflow-hidden border shrink-0">
            <SafeImage src={currentProof.productImage} alt={currentProof.productName} className="w-full h-full object-cover" />
          </Link>
          <div className="min-w-0 flex-1 text-xs">
            <div className="flex items-center gap-1 text-[#168755] font-bold text-[10px]">
              <CheckCircle2 className="w-3 h-3" /> Verified Order
            </div>
            <p className="text-gray-800 font-semibold truncate">
              {currentProof.customerName} ({currentProof.city})
            </p>
            <Link href={`/products/${currentProof.productSlug}`} className="text-[var(--primary-color)] font-medium truncate block hover:underline">
              bought {currentProof.productName}
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setProofDismissed(true)}
            aria-label="Dismiss notification"
            className="text-gray-400 hover:text-gray-600 self-start"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
