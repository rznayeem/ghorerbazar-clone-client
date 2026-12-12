"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import type { BootstrapData } from "@/types/store";
import type { CmsPageRecord, HomeDataPayload } from "@/lib/data/storefront";
import StorefrontPageRenderer, {
  FALLBACK_HERO_MAIN,
  FALLBACK_HERO_SIDE,
  FALLBACK_MID_BANNER,
  type StorefrontCatalogSnapshot,
} from "@/components/page-builder/StorefrontPageRenderer";

interface CmsPageClientProps {
  page: CmsPageRecord;
  initialHome: HomeDataPayload;
  initialBootstrap: BootstrapData;
}

export default function CmsPageClient({
  page,
  initialHome,
  initialBootstrap,
}: CmsPageClientProps) {
  const { bootstrap: ctxBootstrap } = useStore();
  const bootstrap = ctxBootstrap ?? initialBootstrap;

  const hasVisualSections = Array.isArray(page.sections) && page.sections.length > 0;

  const catalogSnapshot: StorefrontCatalogSnapshot = useMemo(
    () => ({
      topSelling: initialHome.sections.topSelling,
      allNaturalHoney: initialHome.sections.allNaturalHoney,
      premiumDates: initialHome.sections.premiumDates,
      cookingEssentials: initialHome.sections.cookingEssentials,
      organicCertified: initialHome.sections.organicCertified,
      comboDeals: initialHome.sections.comboDeals,
      justForYou: initialHome.sections.justForYou,
      allProducts: initialHome.sections.allProducts,
      testimonials: initialHome.testimonials,
      featuredCategories: bootstrap.featuredCategories || [],
      brands: bootstrap.brands || [],
      heroMain: bootstrap.banners.heroMain?.length ? bootstrap.banners.heroMain : FALLBACK_HERO_MAIN,
      heroSide: bootstrap.banners.heroSide?.[0] || FALLBACK_HERO_SIDE,
      midBanner: bootstrap.banners.midFull?.[0] || FALLBACK_MID_BANNER,
      designFrames: initialHome.designFrames,
      designProducts: initialHome.designProducts,
    }),
    [bootstrap, initialHome]
  );

  if (hasVisualSections) {
    return (
      <div className="pb-10">
        <StorefrontPageRenderer sections={page.sections!} catalog={catalogSnapshot} />
      </div>
    );
  }

  return (
    <div className="gb-container py-8 max-w-4xl">
      <nav aria-label="Breadcrumb" className="text-xs text-[#78716c] flex items-center gap-1.5 mb-4">
        <Link href="/" className="hover:text-[var(--primary-color)]">
          Home
        </Link>
        <span>/</span>
        <span>{page.groupName}</span>
        <span>/</span>
        <span className="font-semibold text-[#1e1e1e]">{page.title}</span>
      </nav>

      <article className="bg-white border border-[#ede2d6] rounded-2xl p-6 sm:p-10 shadow-xs">
        <h1 className="gb-section-head text-2xl sm:text-3xl font-bold text-[#1e1e1e] mb-6">
          {page.title}
        </h1>
        <div
          className="gb-rich-html text-sm text-[#2a2725] leading-relaxed"
          dangerouslySetInnerHTML={{ __html: page.content }}
        />
      </article>
    </div>
  );
}
