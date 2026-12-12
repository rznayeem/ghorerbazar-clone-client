import React, { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { getAllProductSlugs, getProductBySlug } from "@/lib/data/storefront";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { getSiteUrl } from "@/lib/api-url";
import { BRAND } from "@/lib/brand";
import ProductDetailClient from "@/components/pdp/ProductDetailClient";
import { ProductDetailSkeleton } from "@/components/storefront/StorefrontSkeletons";
import { Button } from "@/components/ui/button";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug || "");
  const { product } = await getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  const description =
    product.shortDesc ||
    `Order pure, lab-tested ${product.name} from ${BRAND.name} (${BRAND.bengaliName}) with fast Cash on Delivery across Bangladesh.`;

  return {
    title: product.name,
    description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} | ${BRAND.name}`,
      description,
      images: product.thumbnail ? [{ url: product.thumbnail }] : undefined,
    },
  };
}

async function CachedProductDetail({ slug }: { slug: string }) {
  "use cache";
  cacheLife("storefront");
  cacheTag(CACHE_TAGS.products, CACHE_TAGS.product(slug));

  const { product, related } = await getProductBySlug(slug);

  if (!product) {
    return (
      <div className="gb-container py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#1e1e1e]">Product Not Found</h1>
        <p className="text-sm text-[#5a5550]">
          This product may be out of season or temporarily unavailable.
        </p>
        <Button asChild variant="primary">
          <Link href="/shop">Return to Shop</Link>
        </Button>
      </div>
    );
  }

  const siteUrl = getSiteUrl();
  const reviews = product.reviews || [];
  const avgRating = reviews.length
    ? Number((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1))
    : 5;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.thumbnail?.startsWith("http")
      ? product.thumbnail
      : `${siteUrl}${product.thumbnail}`,
    description: product.shortDesc || BRAND.aboutText,
    sku: product.sku || String(product.id),
    brand: {
      "@type": "Brand",
      name: product.brand?.name || BRAND.name,
    },
    offers: {
      "@type": "Offer",
      url: `${siteUrl}/products/${product.slug}`,
      priceCurrency: "BDT",
      price: product.price,
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
    },
    ...(reviews.length > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: avgRating,
            reviewCount: reviews.length,
          },
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductDetailClient product={product} related={related} />
    </>
  );
}

async function ProductDetailContent({ params }: PageProps) {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug || "");
  return <CachedProductDetail slug={slug} />;
}

export default function ProductDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<ProductDetailSkeleton />}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
