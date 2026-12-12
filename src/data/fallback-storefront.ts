import type { Banner, BootstrapData, Category, StoreSettings } from "@/types/store";
import { ADI_SWAD_PURITY_SECTION, BRAND } from "@/lib/brand";

/**
 * Single source of truth for Adi Swad storefront fallbacks when the API is cold/offline.
 * Shared across SSR cached actions, StoreProvider, and Page Builder previews (DRY).
 */
export const FALLBACK_SETTINGS: StoreSettings = {
  storeName: BRAND.name,
  tagline: BRAND.tagline,
  aboutText: BRAND.aboutText,
  address: "Rampura, Dhaka, Bangladesh",
  hotline: "+8809642922922",
  whatsapp: "8801321208940",
  email: BRAND.email,
  copyright: BRAND.copyright,
  logoUrl: BRAND.logos.enLight,
  faviconUrl: BRAND.logos.favicon,
  paymentBannerUrl: "/media/logos/faysy1756641916.png",
  facebookUrl: "https://www.facebook.com/adiswadbd",
  instagramUrl: "https://www.instagram.com/adiswad.bd",
  twitterUrl: "https://x.com",
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.adiswad.official",
  appStoreUrl: "https://apps.apple.com/app/adi-swad",
  primaryColor: BRAND.colors.primary,
  secondaryColor: BRAND.colors.secondary,
  canvasColor: BRAND.colors.canvas,
  titleColor: BRAND.colors.title,
  successColor: BRAND.colors.success,
  alertColor: BRAND.colors.alert,
  warningColor: BRAND.colors.warning,
  headerStyle: "style-7",
  cardStyle: "style-6",
  footerStyle: "style-1",
  homepageSections: [
    { id: "hero", type: "HERO", title: "Hero Banner Slider", enabled: true },
    { id: "categories", type: "CATEGORIES", title: "Shop by Category", enabled: true },
    {
      id: "top-selling",
      type: "TOP_SELLING",
      title: "Signature Bestsellers",
      enabled: true,
      viewAllHref: "/shop?flag=best-selling",
      limit: 4,
    },
    ADI_SWAD_PURITY_SECTION,
    {
      id: "all-natural-honey",
      type: "PRODUCT_SLIDER",
      title: "Pure Natural Honey",
      enabled: true,
      sectionKey: "all-natural-honey",
      viewAllHref: "/collections/honey-2",
      limit: 10,
    },
    {
      id: "premium-dates",
      type: "PRODUCT_SLIDER",
      title: "Premium Dates",
      enabled: true,
      sectionKey: "premium-dates",
      viewAllHref: "/collections/dates",
      limit: 10,
    },
    { id: "mid-banner", type: "MID_BANNER", title: "Adi Swad Heritage Manifesto", enabled: true },
    {
      id: "cooking-essentials",
      type: "PRODUCT_SLIDER",
      title: "Pure Oils, Ghee & Spices",
      enabled: true,
      sectionKey: "cooking-essentials",
      viewAllHref: "/collections/cooking-essentials",
      limit: 10,
    },
    {
      id: "organic-certified",
      type: "PRODUCT_SLIDER",
      title: "Organic Pantry",
      enabled: true,
      sectionKey: "organic-certified",
      viewAllHref: "/collections/organic-certified",
      limit: 10,
    },
    {
      id: "combo-deals",
      type: "COMBO_DEALS",
      title: "Family Kitchen Bundles",
      enabled: true,
      viewAllHref: "/shop?flag=combo",
      limit: 6,
    },
    {
      id: "just-for-you",
      type: "JUST_FOR_YOU",
      title: "Handpicked For Your Kitchen",
      enabled: true,
      viewAllHref: "/shop",
      limit: 10,
    },
    { id: "testimonials", type: "TESTIMONIALS", title: "Loved by Bangladeshi Families", enabled: true },
  ],
  insideDhakaShipping: 60,
  outsideDhakaShipping: 120,
  freeDeliveryThreshold: 2000,
  promoAlertEnabled: true,
  promoAlertTitle: "Free Delivery Offer!",
  promoAlertText: "Order ৳2,000 or more to unlock FREE delivery nationwide.",
  sideCartAutoOpen: true,
  showFlashSaleBtn: true,
  showRecentPurchaseToast: true,
  ageVerificationEnabled: false,
  ageVerificationTitle: "Age Confirmation Required",
  ageVerificationText: "Please confirm you are 18 years or older to continue browsing this storefront.",
  signupPopupEnabled: false,
  signupPopupTitle: "Welcome Gift: 10% OFF!",
  signupPopupText: "Enjoy 10% off your first order at Adi Swad.",
  signupCouponCode: "WELCOME10",
  codEnabled: true,
  bkashEnabled: true,
  nagadEnabled: true,
  sslcommerzEnabled: true,
  gtmId: "GTM-MZ35XKQV",
  ga4Id: "G-G0RFFMB1LS",
  metaPixelId: "2813877952276876",
  capiEnabled: true,
  reveChatAccountId: "10157502",
  reveChatEnabled: false,
  customCss: "",
};

export const FALLBACK_HERO_BANNERS: Banner[] = [
  {
    id: 1,
    slot: "HERO_MAIN",
    title: "Adi Swad — Pure Traditional Organic Food",
    desktopImage: "/media/banners/adi-swad-hero-main-1000x400.jpg",
    mobileImage: "/media/banners/adi-swad-hero-main-500x279.jpg",
    linkUrl: "/shop",
    altText: "Adi Swad Pure Organic Pantry Collection",
    sortOrder: 1,
    isActive: true,
  },
  {
    id: 2,
    slot: "HERO_MAIN",
    title: "Adi Swad — Raw Natural Sundarban & Kalojira Honey",
    desktopImage: "/media/banners/adi-swad-hero-honey-1000x400.png",
    mobileImage: "/media/banners/adi-swad-hero-honey-500x280.png",
    linkUrl: "/collections/honey-2",
    altText: "Adi Swad Raw Botanical Honey",
    sortOrder: 2,
    isActive: true,
  },
  {
    id: 3,
    slot: "HERO_MAIN",
    title: "Adi Swad — Wood-Pressed Mustard Oil & Hand-Churned Desi Ghee",
    desktopImage: "/media/banners/adi-swad-hero-organic-1000x400.png",
    mobileImage: "/media/banners/adi-swad-hero-organic-500x280.png",
    linkUrl: "/collections/cooking-essentials",
    altText: "Adi Swad Ghani Mustard Oil & Desi Cow Ghee",
    sortOrder: 3,
    isActive: true,
  },
];

export const FALLBACK_SIDE_BANNER: Banner = {
  id: 10,
  slot: "HERO_SIDE",
  title: "Adi Swad Family Kitchen Hamper",
  desktopImage: "/media/banners/adi-swad-side-promo-500x410.jpg",
  linkUrl: "/shop?flag=combo",
  altText: "Adi Swad Family Organic Kitchen Bundle",
  sortOrder: 1,
  isActive: true,
};

export const FALLBACK_MID_FULL_BANNER: Banner = {
  id: 20,
  slot: "MID_FULL",
  title: "Adi Swad — Pure Heritage Food, Direct from Our Villages",
  desktopImage: "/media/banners/adi-swad-mid-showcase.jpg",
  linkUrl: "/all-brands",
  altText: "Adi Swad Heritage Kitchen Manifesto",
  sortOrder: 1,
  isActive: true,
};

export const FALLBACK_CATEGORIES: Category[] = [
  {
    id: 1,
    name: "Offer Zone",
    slug: "offer-zone",
    isFeatured: true,
    showInNav: true,
    showInFooter: true,
    sortOrder: 1,
    isActive: true,
  },
  {
    id: 2,
    name: "Pure Honey",
    slug: "honey-2",
    isFeatured: true,
    showInNav: true,
    showInFooter: true,
    sortOrder: 2,
    isActive: true,
  },
  {
    id: 3,
    name: "Mustard Oil & Ghee",
    slug: "cooking-essentials",
    isFeatured: true,
    showInNav: true,
    showInFooter: true,
    sortOrder: 3,
    isActive: true,
  },
  {
    id: 4,
    name: "Premium Dates",
    slug: "dates",
    isFeatured: true,
    showInNav: true,
    showInFooter: true,
    sortOrder: 4,
    isActive: true,
  },
  {
    id: 5,
    name: "Organic Pantry",
    slug: "organic-certified",
    isFeatured: true,
    showInNav: true,
    showInFooter: true,
    sortOrder: 5,
    isActive: true,
  },
  {
    id: 6,
    name: "Nuts & Seeds",
    slug: "nuts-2",
    isFeatured: true,
    showInNav: true,
    showInFooter: true,
    sortOrder: 6,
    isActive: true,
  },
];

export const FALLBACK_BOOTSTRAP: BootstrapData = {
  settings: FALLBACK_SETTINGS,
  navCategories: FALLBACK_CATEGORIES,
  featuredCategories: FALLBACK_CATEGORIES,
  footerCategories: FALLBACK_CATEGORIES,
  brands: [],
  banners: {
    heroMain: FALLBACK_HERO_BANNERS,
    heroSide: [FALLBACK_SIDE_BANNER],
    midFull: [FALLBACK_MID_FULL_BANNER],
  },
  popups: [],
  cmsPages: [
    { title: "About Adi Swad", slug: "about-us", groupName: "Company" },
    { title: "Privacy Policy", slug: "privacy-policy", groupName: "Policies" },
    { title: "Terms & Conditions", slug: "terms-conditions-2", groupName: "Policies" },
    { title: "7-Day Happy Return", slug: "happy-return", groupName: "Policies" },
  ],
};

export interface FallbackFaqItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export const FALLBACK_FAQS: FallbackFaqItem[] = [
  {
    id: 1,
    category: "Purity & Quality",
    question: "Are Adi Swad honey, mustard oil, and cow ghee 100% pure and lab-tested?",
    answer:
      "Yes. Every batch at Adi Swad is sourced directly from verified village producers — Sundarban honey collectors, Sirajganj dairy farmers, and traditional wooden ghani mills — and lab-tested for zero added sugar, zero preservatives, and authentic nutritional integrity.",
  },
  {
    id: 2,
    category: "Delivery",
    question: "How fast do you deliver inside and outside Dhaka?",
    answer:
      "Orders inside Dhaka are delivered within 24–48 hours (৳60). Nationwide Cash on Delivery across all 64 districts takes 2–4 working days (৳120). Orders of ৳2,000 or more qualify for FREE delivery nationwide.",
  },
  {
    id: 3,
    category: "Returns",
    question: "What is Adi Swad's 7-Day Happy Return policy?",
    answer:
      "If any product arrives damaged, leaked, or does not meet our purity promise, contact our hotline or WhatsApp within 7 days of delivery for an immediate replacement or full refund.",
  },
  {
    id: 4,
    category: "Payment",
    question: "What payment methods do you accept?",
    answer:
      "We accept Cash on Delivery (COD) nationwide as well as instant digital payments via bKash, Nagad, and SSLCommerz.",
  },
];
