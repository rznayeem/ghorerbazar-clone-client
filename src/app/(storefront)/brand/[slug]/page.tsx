import React, { Suspense } from "react";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import {
  getBrandBySlug,
  getBrands,
  getCategories,
  getProductsCatalog,
} from "@/lib/data/storefront";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { BRAND } from "@/lib/brand";
import { slugToTitle } from "@/lib/formatters";
import CatalogView from "@/components/storefront/CatalogView";
import { CatalogPageSkeleton } from "@/components/storefront/StorefrontSkeletons";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const brands = await getBrands();
  const slugs = new Set<string>(["adi-swad"]);
  for (const b of brands) {
    if (b.slug) slugs.add(b.slug);
  }
  return Array.from(slugs).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug || "");
  const brand = await getBrandBySlug(slug);
  const title = brand?.name || slugToTitle(slug);

  return {
    title,
    description: brand?.description || `Authentic organic products curated by ${BRAND.name}.`,
    alternates: { canonical: `/brand/${slug}` },
  };
}

async function CachedBrandCatalog({ slug }: { slug: string }) {
  "use cache";
  cacheLife("storefront");
  cacheTag(CACHE_TAGS.products, CACHE_TAGS.brands, CACHE_TAGS.brand(slug));

  const [brand, catalog, categories, brands] = await Promise.all([
    getBrandBySlug(slug),
    getProductsCatalog({ brand: slug, take: 20 }),
    getCategories(),
    getBrands(),
  ]);

  const title = brand?.name || slugToTitle(slug);

  return (
    <CatalogView
      title={title}
      subtitle={brand?.description || `Authentic pure traditional food from ${BRAND.name}.`}
      initialBrand={slug}
      initialProducts={catalog.products}
      initialTotal={catalog.total}
      initialCategories={categories}
      initialBrands={brands}
    />
  );
}

async function BrandContent({ params }: PageProps) {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug || "");
  return <CachedBrandCatalog slug={slug} />;
}

export default function BrandPage({ params }: PageProps) {
  return (
    <Suspense fallback={<CatalogPageSkeleton />}>
      <BrandContent params={params} />
    </Suspense>
  );
}
