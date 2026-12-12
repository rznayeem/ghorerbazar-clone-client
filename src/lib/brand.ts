import type {
  BootstrapData,
  HomepageSectionConfig,
  Product,
  StoreSettings,
  Testimonial,
} from "@/types/store";

export const BRAND = {
  name: "Adi Swad",
  bengaliName: "আদি স্বাদ",
  shortCode: "AS",
  domain: "adiswad.com",
  email: "contact@adiswad.com",
  tagline: "Pure Traditional Taste & Organic Food Across Bangladesh",
  bengaliTagline: "খাঁটি ঐতিহ্যের স্বাদ, নিরাপদ খাবার",
  aboutText:
    "Adi Swad (আদি স্বাদ) brings pure, village-sourced, lab-tested traditional food — raw honey, wood-pressed mustard oil, hand-churned ghee, dates, and authentic spices — directly from rural Bangladesh to your home kitchen.",
  copyright: "Copyright © 2026 Adi Swad (আদি স্বাদ). All rights reserved.",
  logos: {
    main: "/media/logos/adi-swad-logo.png",
    dark: "/media/logos/adi-swad-logo-dark.png",
    enLight: "/media/logos/adi-swad-logo.png",
    enDark: "/media/logos/adi-swad-logo-dark.png",
    bnLight: "/media/logos/adi-swad-logo.png",
    bnDark: "/media/logos/adi-swad-logo-dark.png",
    favicon: "/media/logos/adi-swad-favicon.png",
  },
  colors: {
    primary: "#ff9149",
    primaryHover: "#e6762e",
    primaryDeep: "#b84e0a",
    primaryTint: "#fff4eb",
    primaryBorder: "#ffd9bd",
    secondary: "#1e1e1e",
    secondaryHover: "#2d2b29",
    canvas: "#fdf6ee",
    title: "#1e1e1e",
    paragraph: "#2a2725",
    body: "#5a5550",
    border: "#e8ddd2",
    offWhite: "#f7efe6",
    success: "#34be82",
    alert: "#ff1818",
    warning: "#f8b400",
  },
} as const;

export const ADI_SWAD_PURITY_SECTION: HomepageSectionConfig = {
  id: "purity-promise",
  type: "TRUST_BAR",
  title: "Why Families Choose Adi Swad",
  subtitle: "One proud heritage brand — zero middlemen, zero preservatives, zero compromises.",
  bgColor: "#ffffff",
  borderRadius: 24,
  enabled: true,
  items: [
    {
      id: "as-p1",
      title: "100% Lab-Tested Purity",
      subtitle: "Every batch verified for zero added sugar, zero chemicals, and authentic nutrition.",
      icon: "shield",
    },
    {
      id: "as-p2",
      title: "Direct Village Harvest",
      subtitle: "Sourced directly from Sundarban honey collectors, Sirajganj dairy farmers & local growers.",
      icon: "leaf",
    },
    {
      id: "as-p3",
      title: "Traditional Craft Methods",
      subtitle: "Cold-pressed wooden ghani mustard oil and slow hand-churned pure desi cow ghee.",
      icon: "award",
    },
    {
      id: "as-p4",
      title: "Nationwide Fast Delivery",
      subtitle: "Doorstep Cash on Delivery across 64 districts backed by our 7-Day Happy Return.",
      icon: "truck",
    },
  ],
};

// Runtime safeguard regexes (scrubs any un-migrated third-party/legacy DB rows before rendering)
const LEGACY_BRAND_RE = /ghorer\s*bazar/gi;
const LEGACY_BENGALI_POSSESSIVE_RE = /ঘরের\s*বাজারের/g;
const LEGACY_BENGALI_RE = /ঘরের\s*বাজার/g;
const LEGACY_SUBBRAND_SLUG_RE = /honey\s*raj|shosti|sosti|khejuri|glarvest/i;

export function replaceLegacyBrandText(text?: string | null): string {
  if (!text) return "";
  return text
    .replace(/contact@ghorerbazar\.com/gi, BRAND.email)
    .replace(LEGACY_BRAND_RE, BRAND.name)
    .replace(LEGACY_BENGALI_POSSESSIVE_RE, `${BRAND.bengaliName}ের`)
    .replace(LEGACY_BENGALI_RE, BRAND.bengaliName)
    .replace(/shosti\s*food/gi, BRAND.name)
    .replace(/\bshosti\b|\bsosti\b/gi, BRAND.name)
    .replace(/স্বস্তি\s*ফুড|স্বস্তি/g, BRAND.bengaliName)
    .replace(/honey\s*raj/gi, BRAND.name)
    .replace(/হানিরাজ/g, BRAND.bengaliName)
    .replace(/\bkhejuri\b/gi, BRAND.name)
    .replace(/\bglarvest\b/gi, BRAND.name)
    .replace(/\bGB-(\d{4}-\d+)/g, "AS-$1");
}

export function sanitizeLegacyUrl(url?: string | null): string {
  if (!url) return "/collections/all";
  const lower = url.trim().toLowerCase();
  if (lower.includes("/brand/honeyraj")) return "/collections/honey-2";
  if (lower.includes("/brand/shosti")) return "/collections/cooking-essentials";
  if (lower.includes("/brand/khejuri")) return "/collections/dates";
  if (lower.includes("/brand/glarvest")) return "/collections/organic-certified";
  if (lower.includes("/brand/ghorer")) return "/collections/all";
  return url;
}

export function isLegacySubBrand(b: { name?: string | null; slug?: string | null }): boolean {
  const s = (b.slug || "").toLowerCase();
  const n = (b.name || "").toLowerCase();
  return LEGACY_SUBBRAND_SLUG_RE.test(s) || LEGACY_SUBBRAND_SLUG_RE.test(n);
}

export function normalizeBrandRecord<
  T extends { name: string; slug: string; logo?: string | null; description?: string | null }
>(b: T): T {
  const s = (b.slug || "").toLowerCase();
  if (
    LEGACY_BRAND_RE.test(b.name) ||
    s === "ghorerbazar" ||
    s === "ghorer-bazar" ||
    isLegacySubBrand(b)
  ) {
    return {
      ...b,
      name: BRAND.name,
      slug: "adi-swad",
      logo: BRAND.logos.main,
      description:
        replaceLegacyBrandText(b.description) ||
        "Pure, authentic traditional food crafted directly under the Adi Swad (আদি স্বাদ) brand.",
    };
  }
  return b;
}

/**
 * Deeply sanitizes any Product returned by the API so legacy names, descriptions,
 * sub-brand specs, reviews, or combo components never leak into the storefront UI.
 */
export function sanitizeProduct(product: Product): Product {
  return {
    ...product,
    name: replaceLegacyBrandText(product.name),
    shortDesc: product.shortDesc ? replaceLegacyBrandText(product.shortDesc) : product.shortDesc,
    description: product.description
      ? replaceLegacyBrandText(product.description)
      : product.description,
    brand: product.brand ? normalizeBrandRecord(product.brand) : product.brand,
    specs: Array.isArray(product.specs)
      ? product.specs.map((row) => ({
          label: replaceLegacyBrandText(row.label),
          value:
            row.label.toLowerCase() === "brand"
              ? BRAND.name
              : replaceLegacyBrandText(row.value),
        }))
      : product.specs,
    reviews: Array.isArray(product.reviews)
      ? product.reviews.map((rev) => ({
          ...rev,
          comment: replaceLegacyBrandText(rev.comment),
        }))
      : product.reviews,
    comboComponents: Array.isArray(product.comboComponents)
      ? product.comboComponents.map((cc) => ({
          ...cc,
          componentProduct: {
            ...cc.componentProduct,
            name: replaceLegacyBrandText(cc.componentProduct.name),
          },
        }))
      : product.comboComponents,
  };
}

export function sanitizeTestimonial(t: Testimonial): Testimonial {
  return {
    ...t,
    quote: replaceLegacyBrandText(t.quote),
    authorName: replaceLegacyBrandText(t.authorName),
    designation: replaceLegacyBrandText(t.designation),
  };
}

export function isDefaultBrandLogo(logoUrl?: string | null): boolean {
  if (!logoUrl) return true;
  const normalized = logoUrl.trim().toLowerCase();
  return (
    normalized === "/media/logos/qjakf1768887846.png" ||
    normalized === "/media/logos/adi-swad-logo.png" ||
    normalized === "/media/logos/adi-swad-logo-dark.png" ||
    normalized === "/media/logos/adi-swad-logo-en.png" ||
    normalized === "/media/logos/adi-swad-logo-en-dark.png" ||
    normalized === "/media/logos/adi-swad-logo-bn.png" ||
    normalized === "/media/logos/adi-swad-logo-bn-dark.png"
  );
}

export function getFooterLogoUrl(logoUrl?: string | null, isDarkFooter = false): string {
  if (isDefaultBrandLogo(logoUrl)) {
    return isDarkFooter ? BRAND.logos.dark : BRAND.logos.main;
  }
  return logoUrl || (isDarkFooter ? BRAND.logos.dark : BRAND.logos.main);
}

export function normalizeBrandSettings(incoming: StoreSettings): StoreSettings {
  const eqAny = (a?: string | null, candidates: string[] = []) => {
    const val = (a || "").trim().toLowerCase();
    return candidates.some((c) => c.toLowerCase() === val);
  };

  // Replace any legacy multi-sub-brand BRANDS strip with Adi Swad's Purity Promise
  const normalizedSections = Array.isArray(incoming.homepageSections)
    ? incoming.homepageSections.map((sec) => {
        if (sec.type === "BRANDS") {
          return ADI_SWAD_PURITY_SECTION;
        }
        return {
          ...sec,
          title: replaceLegacyBrandText(sec.title),
          subtitle: sec.subtitle ? replaceLegacyBrandText(sec.subtitle) : sec.subtitle,
          viewAllHref: sec.viewAllHref ? sanitizeLegacyUrl(sec.viewAllHref) : sec.viewAllHref,
        };
      })
    : incoming.homepageSections;

  return {
    ...incoming,
    storeName: LEGACY_BRAND_RE.test(incoming.storeName || "")
      ? BRAND.name
      : incoming.storeName || BRAND.name,
    tagline: incoming.tagline ? replaceLegacyBrandText(incoming.tagline) : BRAND.tagline,
    aboutText: incoming.aboutText ? replaceLegacyBrandText(incoming.aboutText) : BRAND.aboutText,
    email: /ghorerbazar\.com/i.test(incoming.email || "")
      ? BRAND.email
      : incoming.email || BRAND.email,
    copyright: LEGACY_BRAND_RE.test(incoming.copyright || "")
      ? BRAND.copyright
      : incoming.copyright || BRAND.copyright,
    signupPopupText: incoming.signupPopupText
      ? replaceLegacyBrandText(incoming.signupPopupText)
      : `Enjoy 10% off your first order at ${BRAND.name}.`,
    facebookUrl: /ghorerbazar/i.test(incoming.facebookUrl || "")
      ? "https://www.facebook.com/adiswadbd"
      : incoming.facebookUrl,
    instagramUrl: /ghorerbazar/i.test(incoming.instagramUrl || "")
      ? "https://www.instagram.com/adiswad.bd"
      : incoming.instagramUrl,
    playStoreUrl: /ghorerbazar/i.test(incoming.playStoreUrl || "")
      ? "https://play.google.com/store/apps/details?id=com.adiswad.official"
      : incoming.playStoreUrl,
    appStoreUrl: /ghorer-bazar/i.test(incoming.appStoreUrl || "")
      ? "https://apps.apple.com/app/adi-swad"
      : incoming.appStoreUrl,
    logoUrl: isDefaultBrandLogo(incoming.logoUrl)
      ? BRAND.logos.main
      : incoming.logoUrl || BRAND.logos.main,
    faviconUrl: eqAny(incoming.faviconUrl, [
      "/media/logos/MjzG16661781331601.png",
      "/media/logos/adi-swad-favicon.png",
    ])
      ? BRAND.logos.favicon
      : incoming.faviconUrl || BRAND.logos.favicon,
    primaryColor: eqAny(incoming.primaryColor, ["#f48721", "#fc7108"])
      ? BRAND.colors.primary
      : incoming.primaryColor || BRAND.colors.primary,
    secondaryColor: eqAny(incoming.secondaryColor, ["#041f1e", "#141210"])
      ? BRAND.colors.secondary
      : incoming.secondaryColor || BRAND.colors.secondary,
    canvasColor: eqAny(incoming.canvasColor, ["#fbf9f5", "#fffcf9"])
      ? BRAND.colors.canvas
      : incoming.canvasColor || BRAND.colors.canvas,
    titleColor: eqAny(incoming.titleColor, ["#222831", "#141210"])
      ? BRAND.colors.title
      : incoming.titleColor || BRAND.colors.title,
    footerStyle:
      !incoming.footerStyle || incoming.footerStyle === "style-3"
        ? "style-1"
        : incoming.footerStyle,
    homepageSections: normalizedSections,
  };
}

export function normalizeBootstrapBrandData<T extends BootstrapData>(data: T): T {
  // Adi Swad is a single heritage brand — filter out any legacy sub-brands completely
  const cleanedBrands = (data.brands || [])
    .filter((b) => !isLegacySubBrand(b))
    .map((b) => normalizeBrandRecord(b));

  const scrubBanner = <B extends { title: string; altText?: string | null; linkUrl?: string | null }>(
    bn: B
  ): B => ({
    ...bn,
    title: replaceLegacyBrandText(bn.title),
    altText: bn.altText ? replaceLegacyBrandText(bn.altText) : bn.altText,
    linkUrl: bn.linkUrl ? sanitizeLegacyUrl(bn.linkUrl) : bn.linkUrl,
  });

  return {
    ...data,
    settings: normalizeBrandSettings(data.settings),
    brands: cleanedBrands,
    cmsPages: (data.cmsPages || []).map((p) => ({
      ...p,
      title: replaceLegacyBrandText(p.title),
    })),
    popups: (data.popups || []).map((p) => ({
      ...p,
      name: replaceLegacyBrandText(p.name),
      link: p.link ? sanitizeLegacyUrl(p.link) : p.link,
    })),
    banners: data.banners
      ? {
          heroMain: (data.banners.heroMain || []).map(scrubBanner),
          heroSide: (data.banners.heroSide || []).map(scrubBanner),
          midFull: (data.banners.midFull || []).map(scrubBanner),
        }
      : data.banners,
  };
}
