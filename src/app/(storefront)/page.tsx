import React from "react";
import { cacheLife, cacheTag } from "next/cache";
import { getBootstrapData, getHomeData } from "@/lib/data/storefront";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { getSiteUrl } from "@/lib/api-url";
import { BRAND } from "@/lib/brand";
import HomeClient from "@/components/home/HomeClient";

export default async function HomePage() {
  "use cache";
  cacheLife("storefront");
  cacheTag(
    CACHE_TAGS.home,
    CACHE_TAGS.bootstrap,
    CACHE_TAGS.products,
    CACHE_TAGS.categories,
    CACHE_TAGS.banners,
    CACHE_TAGS.designFrames
  );

  const [bootstrap, home] = await Promise.all([getBootstrapData(), getHomeData()]);

  const siteUrl = getSiteUrl();
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: `${BRAND.name} (${BRAND.bengaliName})`,
    url: siteUrl,
    logo: `${siteUrl}${BRAND.logos.main}`,
    description: BRAND.aboutText,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: bootstrap.settings.hotline,
      contactType: "customer service",
      areaServed: "BD",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <HomeClient initialHome={home} initialBootstrap={bootstrap} />
    </>
  );
}
