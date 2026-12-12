import React, { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import {
  getAllCmsSlugs,
  getBootstrapData,
  getCmsPageBySlug,
  getHomeData,
} from "@/lib/data/storefront";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { BRAND } from "@/lib/brand";
import { slugToTitle } from "@/lib/formatters";
import CmsPageClient from "@/components/cms/CmsPageClient";
import { CmsPageSkeleton } from "@/components/storefront/StorefrontSkeletons";
import { Button } from "@/components/ui/button";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getAllCmsSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug || "");
  const page = await getCmsPageBySlug(slug);

  return {
    title: page?.title || slugToTitle(slug),
    description: page?.metaDesc || BRAND.aboutText,
    alternates: { canonical: `/page/${slug}` },
  };
}

async function CachedCmsPage({ slug }: { slug: string }) {
  "use cache";
  cacheLife("staticContent");
  cacheTag(CACHE_TAGS.cms, CACHE_TAGS.cmsPage(slug), CACHE_TAGS.bootstrap);

  const [page, bootstrap, home] = await Promise.all([
    getCmsPageBySlug(slug),
    getBootstrapData(),
    getHomeData(),
  ]);

  if (!page) {
    return (
      <div className="gb-container py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#1e1e1e]">Page Not Found</h1>
        <p className="text-sm text-[#5a5550]">
          The requested page could not be found on {BRAND.name}.
        </p>
        <Button asChild variant="primary">
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    );
  }

  return <CmsPageClient page={page} initialHome={home} initialBootstrap={bootstrap} />;
}

async function CmsContent({ params }: PageProps) {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug || "");
  return <CachedCmsPage slug={slug} />;
}

export default function DynamicCmsPage({ params }: PageProps) {
  return (
    <Suspense fallback={<CmsPageSkeleton />}>
      <CmsContent params={params} />
    </Suspense>
  );
}
