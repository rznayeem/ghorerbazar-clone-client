import { cacheLife, cacheTag } from "next/cache";
import { getServerApiBaseUrl } from "@/lib/api-url";
import {
  CACHE_TAGS,
  STATIC_CMS_SLUGS,
  STATIC_COLLECTION_SLUGS,
  safeFetchJson,
} from "@/lib/cache-tags";
import {
  isLegacySubBrand,
  normalizeBootstrapBrandData,
  normalizeBrandRecord,
  replaceLegacyBrandText,
  sanitizeProduct,
  sanitizeTestimonial,
} from "@/lib/brand";
import {
  FALLBACK_BOOTSTRAP,
  FALLBACK_CATEGORIES,
  FALLBACK_FAQS,
  type FallbackFaqItem,
} from "@/data/fallback-storefront";
import type {
  BootstrapData,
  Brand,
  Category,
  HomepageSectionConfig,
  Product,
  Testimonial,
} from "@/types/store";
import type { DesignFrame, DesignProduct } from "@/lib/design";

export interface RecentPurchase {
  customerName: string;
  city: string;
  productName: string;
  productImage?: string | null;
  productSlug: string;
  createdAt: string;
}

export interface HomeDataPayload {
  offline: boolean;
  sections: {
    topSelling: Product[];
    allNaturalHoney: Product[];
    premiumDates: Product[];
    cookingEssentials: Product[];
    organicCertified: Product[];
    comboDeals: Product[];
    justForYou: Product[];
    allProducts: Product[];
    totalProductsCount: number;
  };
  testimonials: Testimonial[];
  recentPurchases: RecentPurchase[];
  designFrames: DesignFrame[];
  designProducts: DesignProduct[];
}

export interface CatalogQueryParams {
  category?: string;
  brand?: string;
  keyword?: string;
  flag?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  skip?: number;
  take?: number;
}

export interface CmsPageRecord {
  id: number;
  title: string;
  slug: string;
  groupName: string;
  content: string;
  sections?: HomepageSectionConfig[] | null;
  metaDesc?: string | null;
  updatedAt: string;
}

export interface CampaignPageRecord {
  id: number;
  title: string;
  slug: string;
  subtitle?: string | null;
  heroImage?: string | null;
  themeColor: string;
  blocks: { id: string; type: string; heading: string; items: unknown[] }[];
}

const API_ORIGIN = getServerApiBaseUrl();

/**
 * Cached global storefront bootstrap (settings, nav/footer categories, banners, popups, CMS links).
 * Normalized to Adi Swad single-brand identity on the server so SSR HTML has zero flash.
 */
export async function getBootstrapData(): Promise<BootstrapData> {
  "use cache";
  cacheLife("storefront");
  cacheTag(
    CACHE_TAGS.bootstrap,
    CACHE_TAGS.settings,
    CACHE_TAGS.categories,
    CACHE_TAGS.brands,
    CACHE_TAGS.banners,
    CACHE_TAGS.cms
  );

  const res = await safeFetchJson<{ success?: boolean } & BootstrapData>(
    `${API_ORIGIN}/api/storefront/bootstrap`
  );

  if (res?.settings) {
    return normalizeBootstrapBrandData(res);
  }

  return FALLBACK_BOOTSTRAP;
}

/**
 * Cached homepage sections + published studio design frames fetched in parallel.
 */
export async function getHomeData(): Promise<HomeDataPayload> {
  "use cache";
  cacheLife("storefront");
  cacheTag(CACHE_TAGS.home, CACHE_TAGS.products, CACHE_TAGS.designFrames);

  const [homeRes, framesRes] = await Promise.all([
    safeFetchJson<{
      success?: boolean;
      sections?: HomeDataPayload["sections"];
      testimonials?: Testimonial[];
      recentPurchases?: RecentPurchase[];
    }>(`${API_ORIGIN}/api/storefront/home`),
    safeFetchJson<{
      success?: boolean;
      frames?: DesignFrame[];
      products?: DesignProduct[];
    }>(`${API_ORIGIN}/api/design-frames/published`),
  ]);

  const designFrames = (framesRes?.frames || []).map((f) => ({
    ...f,
    elements: Array.isArray(f.elements) ? f.elements : [],
  }));
  const designProducts = framesRes?.products || [];

  if (!homeRes?.sections) {
    return {
      offline: true,
      sections: {
        topSelling: [],
        allNaturalHoney: [],
        premiumDates: [],
        cookingEssentials: [],
        organicCertified: [],
        comboDeals: [],
        justForYou: [],
        allProducts: [],
        totalProductsCount: 0,
      },
      testimonials: [],
      recentPurchases: [],
      designFrames,
      designProducts,
    };
  }

  const s = homeRes.sections;
  return {
    offline: false,
    sections: {
      topSelling: (s.topSelling || []).map(sanitizeProduct),
      allNaturalHoney: (s.allNaturalHoney || []).map(sanitizeProduct),
      premiumDates: (s.premiumDates || []).map(sanitizeProduct),
      cookingEssentials: (s.cookingEssentials || []).map(sanitizeProduct),
      organicCertified: (s.organicCertified || []).map(sanitizeProduct),
      comboDeals: (s.comboDeals || []).map(sanitizeProduct),
      justForYou: (s.justForYou || []).map(sanitizeProduct),
      allProducts: (s.allProducts || s.justForYou || []).map(sanitizeProduct),
      totalProductsCount: s.totalProductsCount || 0,
    },
    testimonials: (homeRes.testimonials || []).map(sanitizeTestimonial),
    recentPurchases: (homeRes.recentPurchases || []).map((rp) => ({
      ...rp,
      productName: replaceLegacyBrandText(rp.productName),
    })),
    designFrames,
    designProducts: designProducts.map((dp) => ({
      ...dp,
      name: replaceLegacyBrandText(dp.name),
    })),
  };
}

/**
 * Cached storefront product catalog query (shared across /shop, /collections/[slug], /offered/product, /brand/[slug]).
 */
export async function getProductsCatalog(query: CatalogQueryParams = {}): Promise<{
  products: Product[];
  total: number;
}> {
  "use cache";
  cacheLife("storefront");
  cacheTag(CACHE_TAGS.products);
  if (query.category) cacheTag(CACHE_TAGS.category(query.category));
  if (query.brand) cacheTag(CACHE_TAGS.brand(query.brand));

  const qs = new URLSearchParams();
  if (query.category && query.category !== "all") qs.set("category", query.category);
  if (query.brand) qs.set("brand", query.brand);
  if (query.keyword) qs.set("keyword", query.keyword);
  if (query.flag) qs.set("flag", query.flag);
  if (query.minPrice && query.minPrice > 0) qs.set("minPrice", String(query.minPrice));
  if (query.maxPrice && query.maxPrice < 5000) qs.set("maxPrice", String(query.maxPrice));
  qs.set("sort", query.sort || "featured");
  qs.set("skip", String(query.skip ?? 0));
  qs.set("take", String(query.take ?? 20));

  const res = await safeFetchJson<{
    success?: boolean;
    products?: Product[];
    total?: number;
  }>(`${API_ORIGIN}/api/products?${qs.toString()}`);

  const products = (res?.products || []).map(sanitizeProduct);
  return {
    products,
    total: res?.total ?? products.length,
  };
}

/**
 * Returns all active product slugs for `generateStaticParams()` and `sitemap.ts`.
 */
export async function getAllProductSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("catalog");
  cacheTag(CACHE_TAGS.products, CACHE_TAGS.sitemap);

  const home = await getHomeData();
  const slugSet = new Set<string>();
  for (const p of home.sections.allProducts) {
    if (p.slug) slugSet.add(p.slug);
  }
  if (slugSet.size === 0) {
    const fallbackRes = await safeFetchJson<{ products?: Product[] }>(
      `${API_ORIGIN}/api/products?take=60`
    );
    for (const p of fallbackRes?.products || []) {
      if (p.slug) slugSet.add(p.slug);
    }
  }
  if (slugSet.size === 0) {
    // Guaranteed non-empty fallback so Next.js 16 `cacheComponents` build passes even when backend is offline
    slugSet.add("sundarban-natural-honey");
  }
  return Array.from(slugSet);
}

/**
 * Cached single product detail + related products for `/products/[slug]`.
 */
export async function getProductBySlug(slug: string): Promise<{
  product: Product | null;
  related: Product[];
}> {
  "use cache";
  cacheLife("storefront");
  cacheTag(CACHE_TAGS.products, CACHE_TAGS.product(slug));

  const res = await safeFetchJson<{
    success?: boolean;
    product?: Product;
    related?: Product[];
  }>(`${API_ORIGIN}/api/products/${encodeURIComponent(slug)}`);

  if (!res?.product) {
    return { product: null, related: [] };
  }

  return {
    product: sanitizeProduct(res.product),
    related: (res.related || []).map(sanitizeProduct),
  };
}

/**
 * Cached active category tree.
 */
export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("catalog");
  cacheTag(CACHE_TAGS.categories);

  const res = await safeFetchJson<{ success?: boolean; categories?: Category[] }>(
    `${API_ORIGIN}/api/categories`
  );
  if (res?.categories && res.categories.length > 0) {
    return res.categories;
  }
  return FALLBACK_CATEGORIES;
}

/**
 * Guaranteed non-empty collection slug set for `generateStaticParams()`.
 */
export async function getAllCollectionSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("catalog");
  cacheTag(CACHE_TAGS.categories, CACHE_TAGS.sitemap);

  const categories = await getCategories();
  const slugs = new Set<string>(STATIC_COLLECTION_SLUGS);
  for (const c of categories) {
    if (c.slug) slugs.add(c.slug);
    for (const child of c.children || []) {
      if (child.slug) slugs.add(child.slug);
    }
  }
  return Array.from(slugs);
}

/**
 * Cached single category lookup by slug.
 */
export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  "use cache";
  cacheLife("catalog");
  cacheTag(CACHE_TAGS.categories, CACHE_TAGS.category(slug));

  if (slug === "all" || slug === "offer-zone" || slug === "organic-certified") {
    return null;
  }
  const res = await safeFetchJson<{ success?: boolean; category?: Category }>(
    `${API_ORIGIN}/api/categories/${encodeURIComponent(slug)}`
  );
  return res?.category ?? null;
}

/**
 * Cached active brands filtered to single-brand Adi Swad standard (no legacy sub-brands).
 */
export async function getBrands(): Promise<Brand[]> {
  "use cache";
  cacheLife("catalog");
  cacheTag(CACHE_TAGS.brands);

  const res = await safeFetchJson<{ success?: boolean; brands?: Brand[] }>(
    `${API_ORIGIN}/api/brands`
  );
  return (res?.brands || [])
    .filter((b) => !isLegacySubBrand(b))
    .map((b) => normalizeBrandRecord(b));
}

export async function getBrandBySlug(slug: string): Promise<Brand | null> {
  "use cache";
  cacheLife("catalog");
  cacheTag(CACHE_TAGS.brands, CACHE_TAGS.brand(slug));

  const res = await safeFetchJson<{ success?: boolean; brand?: Brand }>(
    `${API_ORIGIN}/api/brands/${encodeURIComponent(slug)}`
  );
  return res?.brand ? normalizeBrandRecord(res.brand) : null;
}

/**
 * Cached CMS pages list & slugs for static prerendering and sitemap.
 */
export async function getCmsPages(): Promise<CmsPageRecord[]> {
  "use cache";
  cacheLife("staticContent");
  cacheTag(CACHE_TAGS.cms, CACHE_TAGS.sitemap);

  const res = await safeFetchJson<{ success?: boolean; pages?: CmsPageRecord[] }>(
    `${API_ORIGIN}/api/cms/pages`
  );
  return (res?.pages || []).map((p) => ({
    ...p,
    title: replaceLegacyBrandText(p.title),
    content: replaceLegacyBrandText(p.content),
  }));
}

export async function getAllCmsSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("staticContent");
  cacheTag(CACHE_TAGS.cms, CACHE_TAGS.sitemap);

  const pages = await getCmsPages();
  const slugs = new Set<string>(STATIC_CMS_SLUGS);
  for (const p of pages) {
    if (p.slug) slugs.add(p.slug);
  }
  return Array.from(slugs);
}

export async function getCmsPageBySlug(slug: string): Promise<CmsPageRecord | null> {
  "use cache";
  cacheLife("staticContent");
  cacheTag(CACHE_TAGS.cms, CACHE_TAGS.cmsPage(slug));

  const res = await safeFetchJson<{ success?: boolean; page?: CmsPageRecord }>(
    `${API_ORIGIN}/api/cms/pages/${encodeURIComponent(slug)}`
  );
  if (!res?.page) return null;

  return {
    ...res.page,
    title: replaceLegacyBrandText(res.page.title),
    content: replaceLegacyBrandText(res.page.content),
    metaDesc: res.page.metaDesc ? replaceLegacyBrandText(res.page.metaDesc) : res.page.metaDesc,
  };
}

/**
 * Cached storefront FAQs with instant offline fallback.
 */
export async function getFaqs(): Promise<FallbackFaqItem[]> {
  "use cache";
  cacheLife("staticContent");
  cacheTag(CACHE_TAGS.faqs);

  const res = await safeFetchJson<{ success?: boolean; faqs?: FallbackFaqItem[] }>(
    `${API_ORIGIN}/api/cms/faqs`
  );
  if (res?.faqs && res.faqs.length > 0) {
    return res.faqs.map((f) => ({
      ...f,
      question: replaceLegacyBrandText(f.question),
      answer: replaceLegacyBrandText(f.answer),
    }));
  }
  return FALLBACK_FAQS;
}

/**
 * Cached Campaign Landing Page by slug.
 */
export async function getCampaignBySlug(slug: string): Promise<{
  page: CampaignPageRecord | null;
  product: Product | null;
}> {
  "use cache";
  cacheLife("storefront");
  cacheTag(CACHE_TAGS.campaigns, CACHE_TAGS.campaign(slug));

  const res = await safeFetchJson<{
    success?: boolean;
    page?: CampaignPageRecord;
    product?: Product | null;
  }>(`${API_ORIGIN}/api/campaigns/${encodeURIComponent(slug)}`);

  if (!res?.page) {
    return { page: null, product: null };
  }

  return {
    page: {
      ...res.page,
      title: replaceLegacyBrandText(res.page.title),
      subtitle: res.page.subtitle ? replaceLegacyBrandText(res.page.subtitle) : res.page.subtitle,
      blocks: (res.page.blocks || []).map((blk) => ({
        ...blk,
        heading: replaceLegacyBrandText(blk.heading),
        items: Array.isArray(blk.items)
          ? blk.items.map((item) => {
              if (typeof item === "string") return replaceLegacyBrandText(item);
              if (item && typeof item === "object") {
                const obj = item as Record<string, unknown>;
                return Object.fromEntries(
                  Object.entries(obj).map(([k, v]) => [
                    k,
                    typeof v === "string" ? replaceLegacyBrandText(v) : v,
                  ])
                );
              }
              return item;
            })
          : [],
      })),
    },
    product: res.product ? sanitizeProduct(res.product) : null,
  };
}
