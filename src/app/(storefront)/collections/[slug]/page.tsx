import React, { Suspense } from "react";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import {
  getAllCollectionSlugs,
  getCategoryBySlug,
  getProductsCatalog,
} from "@/lib/data/storefront";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { getSiteUrl } from "@/lib/api-url";
import { BRAND } from "@/lib/brand";
import { slugToTitle } from "@/lib/formatters";
import CollectionGridClient from "@/components/collections/CollectionGridClient";
import { CollectionGridSkeleton } from "@/components/storefront/StorefrontSkeletons";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const SPECIAL_COLLECTIONS: Record<string, { title: string; subtitle: string; flash?: boolean }> = {
  all: {
    title: "All Adi Swad Products",
    subtitle:
      "Explore our complete range of wood-pressed mustard oil, raw natural honey, pure cow ghee, dates, organic spices & family bundles.",
  },
  "offer-zone": {
    title: "Offer Zone & Flash Deals",
    subtitle:
      "Exclusive limited-time savings on Adi Swad signature best-sellers, family kitchen combos & seasonal harvests.",
    flash: true,
  },
  "organic-certified": {
    title: "Organic Certified Pantry",
    subtitle:
      "Lab-tested, chemical-free certified organic superfoods, raw honeys, cold-pressed oils & pure staples.",
  },
};

export async function generateStaticParams() {
  const slugs = await getAllCollectionSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug || "all");
  const special = SPECIAL_COLLECTIONS[slug];
  const category = special ? null : await getCategoryBySlug(slug);
  const title = special?.title || category?.name || slugToTitle(slug);
  const description =
    special?.subtitle ||
    `Shop 100% pure, lab-tested ${title} curated directly by ${BRAND.name} (${BRAND.bengaliName}) with nationwide Cash on Delivery across Bangladesh.`;

  return {
    title,
    description,
    alternates: { canonical: `/collections/${slug}` },
    openGraph: {
      title: `${title} | ${BRAND.name}`,
      description,
    },
  };
}

async function CachedCollectionData({ slug }: { slug: string }) {
  "use cache";
  cacheLife("storefront");
  cacheTag(CACHE_TAGS.products, CACHE_TAGS.categories, CACHE_TAGS.category(slug));

  const special = SPECIAL_COLLECTIONS[slug];
  const [category, catalog] = await Promise.all([
    special ? Promise.resolve(null) : getCategoryBySlug(slug),
    getProductsCatalog({
      category: slug === "all" ? undefined : slug,
      take: 60,
    }),
  ]);

  const title = special?.title || category?.name || slugToTitle(slug);
  const subtitle =
    special?.subtitle ||
    `Browse authentic, lab-tested ${title} curated directly by ${BRAND.name} (${BRAND.bengaliName}).`;

  const subcategories = (category?.children || []).map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
  }));

  const siteUrl = getSiteUrl();
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description: subtitle,
    url: `${siteUrl}/collections/${slug}`,
    numberOfItems: catalog.total,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <CollectionGridClient
        slug={slug}
        title={title}
        subtitle={subtitle}
        showFlashBanner={Boolean(special?.flash)}
        subcategories={subcategories}
        initialProducts={catalog.products}
        initialTotal={catalog.total}
      />
    </>
  );
}

async function CollectionRouteContent({ params }: PageProps) {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug || "all");
  return <CachedCollectionData slug={slug} />;
}

export default function CollectionSlugPage({ params }: PageProps) {
  return (
    <Suspense fallback={<CollectionGridSkeleton />}>
      <CollectionRouteContent params={params} />
    </Suspense>
  );
}
