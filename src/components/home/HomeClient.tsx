"use client";

import React, { useMemo, useState } from "react";
import { useStore } from "@/context/StoreContext";
import { apiRequest } from "@/lib/api";
import type { BootstrapData, HomepageSectionConfig, Product } from "@/types/store";
import type { HomeDataPayload } from "@/lib/data/storefront";
import StorefrontPageRenderer, {
  FALLBACK_HERO_MAIN,
  FALLBACK_HERO_SIDE,
  FALLBACK_MID_BANNER,
  type StorefrontCatalogSnapshot,
} from "@/components/page-builder/StorefrontPageRenderer";
import { DEFAULT_HOMEPAGE_VISUAL_SECTIONS } from "@/components/page-builder/blockCatalog";
import RecentPurchaseToast from "./RecentPurchaseToast";

interface HomeClientProps {
  initialHome: HomeDataPayload;
  initialBootstrap: BootstrapData;
}

export default function HomeClient({ initialHome, initialBootstrap }: HomeClientProps) {
  const { bootstrap: ctxBootstrap, settings: ctxSettings } = useStore();
  const bootstrap = ctxBootstrap ?? initialBootstrap;
  const settings = ctxSettings ?? initialBootstrap.settings;

  const [justForYou, setJustForYou] = useState<Product[]>(initialHome.sections.justForYou);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(
    initialHome.sections.justForYou.length < initialHome.sections.totalProductsCount
  );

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
      topSelling: initialHome.sections.topSelling,
      allNaturalHoney: initialHome.sections.allNaturalHoney,
      premiumDates: initialHome.sections.premiumDates,
      cookingEssentials: initialHome.sections.cookingEssentials,
      organicCertified: initialHome.sections.organicCertified,
      comboDeals: initialHome.sections.comboDeals,
      justForYou,
      allProducts: initialHome.sections.allProducts.length ? initialHome.sections.allProducts : justForYou,
      testimonials: initialHome.testimonials,
      featuredCategories: bootstrap.featuredCategories || [],
      brands: bootstrap.brands || [],
      heroMain: bootstrap.banners.heroMain?.length ? bootstrap.banners.heroMain : FALLBACK_HERO_MAIN,
      heroSide: bootstrap.banners.heroSide?.[0] || FALLBACK_HERO_SIDE,
      midBanner: bootstrap.banners.midFull?.[0] || FALLBACK_MID_BANNER,
      designFrames: initialHome.designFrames,
      designProducts: initialHome.designProducts,
    }),
    [bootstrap, initialHome, justForYou]
  );

  return (
    <div className="pb-10">
      <StorefrontPageRenderer
        sections={sectionOrder}
        catalog={catalogSnapshot}
        hasMoreJustForYou={hasMore}
        loadingMoreJustForYou={loadingMore}
        onLoadMoreJustForYou={handleLoadMore}
      />

      <RecentPurchaseToast
        enabled={Boolean(settings.showRecentPurchaseToast)}
        purchases={initialHome.recentPurchases}
      />
    </div>
  );
}
