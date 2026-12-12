import React, { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { getCampaignBySlug } from "@/lib/data/storefront";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { BRAND } from "@/lib/brand";
import { slugToTitle } from "@/lib/formatters";
import CampaignClient from "@/components/campaign/CampaignClient";
import { CmsPageSkeleton } from "@/components/storefront/StorefrontSkeletons";
import { Button } from "@/components/ui/button";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  // Guaranteed static shell fallback for Next.js 16 Cache Components + on-demand ISR for all live campaign slugs
  return [{ slug: "special-offer" }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug || "");
  const { page } = await getCampaignBySlug(slug);

  return {
    title: page?.title || `${slugToTitle(slug)} — Direct Offer`,
    description: page?.subtitle || `Official direct offer from ${BRAND.name} (${BRAND.bengaliName}).`,
    alternates: { canonical: `/campaign/${slug}` },
  };
}

async function CachedCampaignPage({ slug }: { slug: string }) {
  "use cache";
  cacheLife("storefront");
  cacheTag(CACHE_TAGS.campaigns, CACHE_TAGS.campaign(slug));

  const { page, product } = await getCampaignBySlug(slug);

  if (!page) {
    return (
      <div className="gb-container py-20 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#1e1e1e]">
          Campaign Offer Not Found
        </h1>
        <Button asChild variant="primary">
          <Link href="/shop">Explore Storefront</Link>
        </Button>
      </div>
    );
  }

  return <CampaignClient page={page} product={product} />;
}

async function CampaignContent({ params }: PageProps) {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug || "");
  return <CachedCampaignPage slug={slug} />;
}

export default function CampaignLandingPage({ params }: PageProps) {
  return (
    <Suspense fallback={<CmsPageSkeleton />}>
      <CampaignContent params={params} />
    </Suspense>
  );
}
