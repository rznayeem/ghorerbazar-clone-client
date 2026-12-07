"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { apiRequest } from "@/lib/api";
import { useStore } from "@/context/StoreContext";
import type { HomepageSectionConfig, Product, Testimonial } from "@/types/store";
import StorefrontPageRenderer, {
  FALLBACK_HERO_MAIN,
  FALLBACK_HERO_SIDE,
  FALLBACK_MID_BANNER,
  type StorefrontCatalogSnapshot,
} from "@/components/page-builder/StorefrontPageRenderer";

interface CmsPageData {
  id: number;
  title: string;
  slug: string;
  groupName: string;
  content: string;
  sections?: HomepageSectionConfig[] | null;
  metaDesc?: string | null;
  updatedAt: string;
}

interface HomeMiniResponse {
  sections: {
    topSelling: Product[];
    allNaturalHoney: Product[];
    premiumDates: Product[];
    cookingEssentials: Product[];
    organicCertified: Product[];
    comboDeals: Product[];
    justForYou: Product[];
    allProducts?: Product[];
  };
  testimonials: Testimonial[];
}

export default function DynamicCmsPage() {
  const params = useParams<{ slug: string }>();
  const slug = decodeURIComponent(params?.slug || "");
  const { bootstrap } = useStore();

  const [page, setPage] = useState<CmsPageData | null>(null);
  const [home, setHome] = useState<HomeMiniResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    Promise.all([
      apiRequest<{ success: boolean; page: CmsPageData }>(`/api/cms/pages/${encodeURIComponent(slug)}`),
      apiRequest<HomeMiniResponse>("/api/storefront/home").catch(() => null),
    ])
      .then(([res, h]) => {
        setPage(res.page);
        if (h) setHome(h);
      })
      .catch(() => setPage(null))
      .finally(() => setLoading(false));
  }, [slug]);

  const hasVisualSections = Array.isArray(page?.sections) && page!.sections!.length > 0;

  const catalogSnapshot: StorefrontCatalogSnapshot = useMemo(
    () => ({
      topSelling: home?.sections.topSelling || [],
      allNaturalHoney: home?.sections.allNaturalHoney || [],
      premiumDates: home?.sections.premiumDates || [],
      cookingEssentials: home?.sections.cookingEssentials || [],
      organicCertified: home?.sections.organicCertified || [],
      comboDeals: home?.sections.comboDeals || [],
      justForYou: home?.sections.justForYou || [],
      allProducts: home?.sections.allProducts || home?.sections.justForYou || [],
      testimonials: home?.testimonials || [],
      featuredCategories: bootstrap?.featuredCategories || [],
      brands: bootstrap?.brands || [],
      heroMain: bootstrap?.banners.heroMain?.length ? bootstrap.banners.heroMain : FALLBACK_HERO_MAIN,
      heroSide: bootstrap?.banners.heroSide?.[0] || FALLBACK_HERO_SIDE,
      midBanner: bootstrap?.banners.midFull?.[0] || FALLBACK_MID_BANNER,
    }),
    [bootstrap, home]
  );

  if (loading) {
    return <div className="gb-container py-12 text-center text-sm text-gray-500">Loading page...</div>;
  }

  if (!page) {
    return (
      <div className="gb-container py-16 text-center space-y-3">
        <h1 className="text-2xl font-extrabold text-[#222831]">Page Not Found</h1>
        <Link
          href="/"
          className="inline-block px-5 py-2.5 rounded-lg text-white text-sm font-bold"
          style={{ backgroundColor: "var(--primary-color)" }}
        >
          Back to Home
        </Link>
      </div>
    );
  }

  // If this page was created or customized in the Visual Page Builder, render its 1:1 visual sections!
  if (hasVisualSections) {
    return (
      <div className="pb-10">
        <StorefrontPageRenderer sections={page.sections!} catalog={catalogSnapshot} />
      </div>
    );
  }

  // Standard CMS policy document fallback
  return (
    <div className="gb-container py-8 max-w-4xl">
      <div className="text-xs text-gray-500 flex items-center gap-1.5 mb-4">
        <Link href="/" className="hover:text-[var(--primary-color)]">
          Home
        </Link>
        <span>/</span>
        <span>{page.groupName}</span>
        <span>/</span>
        <span className="font-semibold text-[#222831]">{page.title}</span>
      </div>

      <article className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-xs">
        <h1 className="gb-section-head text-2xl sm:text-3xl font-extrabold text-[#222831] mb-6">{page.title}</h1>
        <div
          className="gb-rich-html text-sm text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: page.content }}
        />
      </article>
    </div>
  );
}
