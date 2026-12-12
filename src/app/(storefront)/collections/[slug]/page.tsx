import React, { Suspense } from "react";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import {
  getAllCollectionSlugs,
  getBrands,
  getCategories,
  getCategoryBySlug,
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

function resolveSpecialCategoryTitle(slug: string): string | null {
  if (slug === "offer-zone") return "Offer Zone";
  if (slug === "organic-certified") return "Organic Certified";
  return null;
}

export async function generateStaticParams() {
  const slugs = await getAllCollectionSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug || "");
  const specialTitle = resolveSpecialCategoryTitle(slug);
  const category = specialTitle ? null : await getCategoryBySlug(slug);
  const title = specialTitle || category?.name || slugToTitle(slug);

  return {
    title,
    description: `Shop 100% pure, lab-tested ${title} curated directly by ${BRAND.name} (${BRAND.bengaliName}) with nationwide Cash on Delivery across Bangladesh.`,
    alternates: { canonical: `/collections/${slug}` },
  };
}

async function CachedCollectionCatalog({ slug }: { slug: string }) {
  "use cache";
  cacheLife("storefront");
  cacheTag(CACHE_TAGS.products, CACHE_TAGS.categories, CACHE_TAGS.category(slug));

  const specialTitle = resolveSpecialCategoryTitle(slug);
  const [category, catalog, categories, brands] = await Promise.all([
    specialTitle ? Promise.resolve(null) : getCategoryBySlug(slug),
    getProductsCatalog({ category: slug, take: 20 }),
    getCategories(),
    getBrands(),
  ]);

  const title = specialTitle || category?.name || slugToTitle(slug);

  return (
    <CatalogView
      title={title}
      subtitle={`Browse authentic ${title} curated directly by ${BRAND.name}.`}
      initialCategory={slug}
      showFlashBanner={slug === "offer-zone"}
      initialProducts={catalog.products}
      initialTotal={catalog.total}
      initialCategories={categories}
      initialBrands={brands}
    />
  );
}

async function CollectionContent({ params }: PageProps) {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug || "");
  return <CachedCollectionCatalog slug={slug} />;
}

export default function CollectionPage({ params }: PageProps) {
  return (
    <Suspense fallback={<CatalogPageSkeleton />}>
      <CollectionContent params={params} />
    </Suspense>
  );
}
