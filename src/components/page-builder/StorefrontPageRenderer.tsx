"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  Award,
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Eye,
  EyeOff,
  Leaf,
  MapPin,
  MessageCircle,
  Package,
  Pencil,
  Phone,
  Plus,
  RotateCcw,
  Send,
  ShieldCheck,
  Star,
  Trash2,
  Truck,
  Type,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatTaka, resolveImageUrl, uploadAdminImage } from "@/lib/api";
import type {
  Banner,
  Brand,
  Category,
  HeroSlideConfig,
  HomepageSectionConfig,
  Product,
  StoreSettings,
  Testimonial,
} from "@/types/store";
import ProductCard from "@/components/storefront/ProductCard";
import TopSellingCard from "@/components/storefront/TopSellingCard";
import SafeImage from "@/components/storefront/SafeImage";
import { ResponsiveDesignFrame } from "@/components/design/DesignFrameRenderer";
import type { DesignFrame, DesignProduct } from "@/lib/design";
import FloatingFormatToolbar from "./FloatingFormatToolbar";
import InlineFreeformCanvas from "./InlineFreeformCanvas";
import CustomColumnsSection from "./CustomColumnsSection";

export interface StorefrontCatalogSnapshot {
  topSelling: Product[];
  allNaturalHoney: Product[];
  premiumDates: Product[];
  cookingEssentials: Product[];
  organicCertified: Product[];
  comboDeals: Product[];
  justForYou: Product[];
  allProducts: Product[];
  testimonials: Testimonial[];
  featuredCategories: Category[];
  brands: Brand[];
  heroMain: Banner[];
  heroSide: Banner;
  midBanner: Banner;
  designFrames?: DesignFrame[];
  designProducts?: DesignProduct[];
}

export const FALLBACK_HERO_MAIN: Banner[] = [
  {
    id: 1,
    slot: "HERO_MAIN",
    title: "Adi Swad Pure Heritage Organic Food",
    desktopImage: "/media/banners/adi-swad-hero-main-1000x400.jpg",
    mobileImage: "/media/banners/adi-swad-hero-main-500x279.jpg",
    linkUrl: "/shop",
    altText: "Adi Swad Heritage Pantry Hero",
    sortOrder: 1,
    isActive: true,
  },
  {
    id: 2,
    slot: "HERO_MAIN",
    title: "Adi Swad Raw Sundarban & Black Seed Honey",
    desktopImage: "/media/banners/adi-swad-hero-honey-1000x400.png",
    mobileImage: "/media/banners/adi-swad-hero-honey-500x280.png",
    linkUrl: "/collections/honey-2",
    altText: "Adi Swad Natural Raw Honey Hero",
    sortOrder: 2,
    isActive: true,
  },
  {
    id: 3,
    slot: "HERO_MAIN",
    title: "Adi Swad Cold-Pressed Mustard Oil & Pure Gawa Ghee",
    desktopImage: "/media/banners/adi-swad-hero-organic-1000x400.png",
    mobileImage: "/media/banners/adi-swad-hero-organic-500x280.png",
    linkUrl: "/collections/cooking-essentials",
    altText: "Adi Swad Mustard Oil and Desi Ghee Hero",
    sortOrder: 3,
    isActive: true,
  },
];

export const FALLBACK_HERO_SIDE: Banner = {
  id: 4,
  slot: "HERO_SIDE",
  title: "Adi Swad Family Kitchen Combo",
  desktopImage: "/media/banners/adi-swad-side-promo-500x410.jpg",
  linkUrl: "/shop?flag=combo",
  altText: "Adi Swad Family Kitchen Combo Basket",
  sortOrder: 1,
  isActive: true,
};

export const FALLBACK_MID_BANNER: Banner = {
  id: 5,
  slot: "MID_FULL",
  title: "Adi Swad Pure Village Taste",
  desktopImage: "/media/banners/adi-swad-mid-showcase.jpg",
  linkUrl: "/all-brands",
  altText: "Adi Swad Heritage Purity Banner",
  sortOrder: 1,
  isActive: true,
};

const ELEVATION: Record<NonNullable<HomepageSectionConfig["shadow"]>, string> = {
  none: "",
  sm: "shadow-xs",
  md: "shadow-md",
  lg: "shadow-xl",
};

const RICH_TAG_RE = /<(b|strong|i|em|u|s|strike|span|font|a|mark|br)\b/i;

/**
 * Rich InlineText:
 * - Click anywhere on text to type directly on the page
 * - Highlight words to format Bold / Italic / Underline / Color / Highlight / Link via FloatingFormatToolbar
 * - Renders formatted HTML identically on the live customer storefront!
 */
function InlineText({
  value,
  editable,
  onChange,
  as: Tag = "span",
  className = "",
  style,
  placeholder = "Click to type...",
}: {
  value?: string;
  editable?: boolean;
  onChange?: (next: string) => void;
  as?: "span" | "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  style?: React.CSSProperties;
  placeholder?: string;
}) {
  const str = value ?? "";
  const isRich = RICH_TAG_RE.test(str);

  if (!editable || !onChange) {
    if (isRich) {
      return <Tag className={className} style={style} dangerouslySetInnerHTML={{ __html: str }} />;
    }
    return (
      <Tag className={className} style={style}>
        {str}
      </Tag>
    );
  }

  return (
    <Tag
      contentEditable
      suppressContentEditableWarning
      onClick={(e) => e.stopPropagation()}
      onBlur={(e) => {
        const html = e.currentTarget.innerHTML.trim();
        const next = RICH_TAG_RE.test(html) ? html : e.currentTarget.innerText.trim();
        if (next !== str) onChange(next);
      }}
      dangerouslySetInnerHTML={{ __html: str || placeholder }}
      className={`${className} outline-none rounded px-0.5 -mx-0.5 hover:ring-1 hover:ring-[#ff9149]/70 focus:ring-2 focus:ring-[#ff9149] focus:bg-white/10 cursor-text transition`}
      style={style}
    />
  );
}

/** Smart Link wrapper: navigates on live storefront, prevents navigation inside visual editor. */
function SmartLink({
  href,
  editable,
  className = "",
  style,
  children,
}: {
  href?: string;
  editable?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  if (editable || !href) {
    return (
      <span
        onClick={(e) => {
          if (editable) e.preventDefault();
        }}
        className={className}
        style={style}
      >
        {children}
      </span>
    );
  }
  return (
    <Link href={href} className={className} style={style}>
      {children}
    </Link>
  );
}

/** Hover overlay button to replace any photo directly on the page in editor mode. */
function ImageUploadOverlay({
  editable,
  folder = "banners",
  label = "Change Photo",
  compact = false,
  onUploaded,
}: {
  editable?: boolean;
  folder?: string;
  label?: string;
  compact?: boolean;
  onUploaded?: (url: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  if (!editable || !onUploaded) return null;
  return (
    <label
      onClick={(e) => e.stopPropagation()}
      className={`absolute ${compact ? "bottom-1.5 right-1.5 px-2 py-1 text-[10px]" : "bottom-2.5 right-2.5 px-2.5 py-1.5 text-[11px]"} z-20 rounded-lg bg-black/80 hover:bg-[#ff9149] text-white font-extrabold inline-flex items-center gap-1 cursor-pointer shadow-lg opacity-0 group-hover/img:opacity-100 transition`}
    >
      <Camera className={compact ? "w-3 h-3" : "w-3.5 h-3.5"} />
      {busy ? "Uploading..." : label}
      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          setBusy(true);
          try {
            const url = await uploadAdminImage(file, folder);
            onUploaded(url);
          } finally {
            setBusy(false);
          }
        }}
      />
    </label>
  );
}

/** Live Countdown Pill for PROMO_BANNER */
function CountdownBadge({ endsAt }: { endsAt?: string }) {
  const [left, setLeft] = useState("");
  useEffect(() => {
    if (!endsAt) return;
    const tick = () => {
      const diff = new Date(endsAt).getTime() - Date.now();
      if (!Number.isFinite(diff) || diff <= 0) {
        setLeft("Offer Ending Soon");
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      setLeft(`${d}d : ${String(h).padStart(2, "0")}h : ${String(m).padStart(2, "0")}m`);
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, [endsAt]);

  if (!endsAt || !left) return null;
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/30 text-white text-xs font-mono font-extrabold">
      <Clock className="w-3.5 h-3.5 text-[#f8b400]" /> {left}
    </span>
  );
}

/** Horizontal Product Carousel shared by Storefront & Visual Editor */
function ProductCarouselBlock({
  sec,
  products,
  editable,
  selectedProductId,
  onSelectProduct,
  onSelectSection,
  onUpdate,
}: {
  sec: HomepageSectionConfig;
  products: Product[];
  editable?: boolean;
  selectedProductId?: number | null;
  onSelectProduct?: (p: Product) => void;
  onSelectSection?: () => void;
  onUpdate?: (patch: Partial<HomepageSectionConfig>) => void;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  if (!products.length && !editable) return null;

  return (
    <div>
      <div className="gb-section-bar flex items-end justify-between gap-3">
        <div>
          <InlineText
            as="h2"
            value={sec.title}
            editable={editable}
            onChange={(v) => onUpdate?.({ title: v })}
            style={sec.headingSize ? { fontSize: `${sec.headingSize}px` } : undefined}
            className="gb-section-head text-[18px] sm:text-[20px] font-bold text-[var(--title-color)]"
          />
          {sec.subtitle ? (
            <InlineText
              as="p"
              value={sec.subtitle}
              editable={editable}
              onChange={(v) => onUpdate?.({ subtitle: v })}
              style={sec.subtitleSize ? { fontSize: `${sec.subtitleSize}px` } : undefined}
              className="text-xs text-gray-500 mt-1 pb-1"
            />
          ) : null}
        </div>
        <div className="flex items-center gap-2 pb-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              scrollerRef.current?.scrollBy({ left: -280, behavior: "smooth" });
            }}
            className="hidden sm:flex w-7 h-7 rounded-full border border-gray-300 bg-white items-center justify-center hover:border-[var(--primary-color)]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              scrollerRef.current?.scrollBy({ left: 280, behavior: "smooth" });
            }}
            className="hidden sm:flex w-7 h-7 rounded-full border border-gray-300 bg-white items-center justify-center hover:border-[var(--primary-color)]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <SmartLink
            href={sec.viewAllHref || "/shop"}
            editable={editable}
            className="text-xs sm:text-sm font-semibold text-[var(--primary-color)] hover:underline ml-1 whitespace-nowrap"
          >
            <InlineText
              value={sec.viewAllText || "View all items →"}
              editable={editable}
              onChange={(v) => onUpdate?.({ viewAllText: v })}
            />
          </SmartLink>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="p-8 rounded-xl border border-dashed text-center text-xs text-gray-500 bg-white">
          No products matched this filter yet — choose a Category, Badge, or Handpick Products in the right sidebar.
        </div>
      ) : (
        <div ref={scrollerRef} className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth no-scrollbar">
          {products.map((p) => (
            <div key={p.id} className="w-[172px] sm:w-[225px] lg:w-[244px] shrink-0 snap-start">
              <ProductCard
                product={p}
                buttonTextOverride={sec.cardButtonText}
                editorInteractive={editable}
                isEditorSelected={selectedProductId === p.id}
                onEditorSelect={(prod) => {
                  onSelectSection?.();
                  onSelectProduct?.(prod);
                }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function StorefrontPageRenderer({
  sections,
  catalog,
  settingsOverride,
  editable = false,
  previewOnly = false,
  viewportMode = "desktop",
  selectedSectionId = null,
  selectedElementId = null,
  selectedProductId = null,
  selectedCategoryId = null,
  selectedBrandId = null,
  selectedTestimonialId = null,
  selectedWidgetRef = null,
  onSelectSection,
  onSelectElement,
  onSelectProduct,
  onSelectCategory,
  onSelectBrand,
  onSelectTestimonial,
  onSelectWidget,
  onQuickUpdateCategory,
  onQuickUpdateBrand,
  onQuickUpdateTestimonial,
  onQuickUpdateProduct,
  onUpdateSection,
  onMoveSection,
  onDuplicateSection,
  onDeleteSection,
  onOpenAddModal,
  hasMoreJustForYou = false,
  loadingMoreJustForYou = false,
  onLoadMoreJustForYou,
}: {
  sections: HomepageSectionConfig[];
  catalog: StorefrontCatalogSnapshot;
  settingsOverride?: StoreSettings;
  editable?: boolean;
  previewOnly?: boolean;
  viewportMode?: "desktop" | "tablet" | "mobile";
  selectedSectionId?: string | null;
  selectedElementId?: string | null;
  selectedProductId?: number | null;
  selectedCategoryId?: number | null;
  selectedBrandId?: number | null;
  selectedTestimonialId?: number | null;
  selectedWidgetRef?: { colId: string; widgetId: string } | null;
  onSelectSection?: (id: string) => void;
  onSelectElement?: (id: string | null) => void;
  onSelectProduct?: (p: Product | null) => void;
  onSelectCategory?: (c: Category | null) => void;
  onSelectBrand?: (b: Brand | null) => void;
  onSelectTestimonial?: (t: Testimonial | null) => void;
  onSelectWidget?: (ref: { colId: string; widgetId: string } | null) => void;
  onQuickUpdateCategory?: (id: number, patch: Partial<Category>) => void;
  onQuickUpdateBrand?: (id: number, patch: Partial<Brand>) => void;
  onQuickUpdateTestimonial?: (id: number, patch: Partial<Testimonial>) => void;
  onQuickUpdateProduct?: (id: number, patch: Partial<Product>) => void;
  onUpdateSection?: (id: string, patch: Partial<HomepageSectionConfig>) => void;
  onMoveSection?: (idx: number, dir: -1 | 1) => void;
  onDuplicateSection?: (idx: number) => void;
  onDeleteSection?: (idx: number) => void;
  onOpenAddModal?: (insertAtIndex: number) => void;
  hasMoreJustForYou?: boolean;
  loadingMoreJustForYou?: boolean;
  onLoadMoreJustForYou?: () => void;
}) {
  const { settings: ctxSettings, addToCart, showToast } = useStore();
  const settings = settingsOverride || ctxSettings;

  const [heroIndex, setHeroIndex] = useState(0);
  const [openFaqKey, setOpenFaqKey] = useState<string | null>(null);
  const [newsletterValue, setNewsletterValue] = useState("");
  const catScrollerRef = useRef<HTMLDivElement>(null);

  const isEditorInteractive = editable && !previewOnly;

  const resolveFilteredProducts = (sec: HomepageSectionConfig, fallbackPool?: Product[]): Product[] => {
    const lim = sec.limit || 10;
    const pool = catalog.allProducts.length ? catalog.allProducts : fallbackPool || catalog.justForYou;
    // Preserve exact handpicked order when productIds are specified!
    if (sec.productIds && sec.productIds.length > 0) {
      const pMap = new Map(pool.map((p) => [p.id, p]));
      return sec.productIds
        .map((id) => pMap.get(id))
        .filter((p): p is Product => Boolean(p))
        .slice(0, lim);
    }
    if (sec.categorySlug) {
      return pool
        .filter((p) => p.category?.slug === sec.categorySlug || p.subcategory?.slug === sec.categorySlug)
        .slice(0, lim);
    }
    if (sec.brandSlug) {
      return pool.filter((p) => p.brand?.slug === sec.brandSlug).slice(0, lim);
    }
    if (sec.flag) {
      if (sec.flag === "flash-sale") return pool.filter((p) => p.isFlashSale).slice(0, lim);
      if (sec.flag === "best-selling") return pool.filter((p) => p.isBestSelling).slice(0, lim);
      if (sec.flag === "new-arrival") return pool.filter((p) => p.isNewArrival).slice(0, lim);
      if (sec.flag === "offered") return pool.filter((p) => p.isOffered).slice(0, lim);
      if (sec.flag === "organic") return pool.filter((p) => p.isOrganicCertified).slice(0, lim);
      if (sec.flag === "combo") return pool.filter((p) => p.isCombo).slice(0, lim);
    }
    if (sec.sectionKey === "all-natural-honey") return catalog.allNaturalHoney.slice(0, lim);
    if (sec.sectionKey === "premium-dates") return catalog.premiumDates.slice(0, lim);
    if (sec.sectionKey === "cooking-essentials") return catalog.cookingEssentials.slice(0, lim);
    if (sec.sectionKey === "organic-certified") return catalog.organicCertified.slice(0, lim);
    return (fallbackPool || pool).slice(0, lim);
  };

  const renderSectionContent = (sec: HomepageSectionConfig) => {
    const patchSection =
      isEditorInteractive && onUpdateSection
        ? (p: Partial<HomepageSectionConfig>) => onUpdateSection(sec.id, p)
        : undefined;
    const alignClass =
      sec.alignment === "center"
        ? "text-center items-center"
        : sec.alignment === "right"
          ? "text-right items-end"
          : "text-left items-start";
    const radius = sec.borderRadius !== undefined ? `${sec.borderRadius}px` : undefined;
    const elev = ELEVATION[sec.shadow || "none"];
    const hStyle: React.CSSProperties | undefined = sec.headingSize ? { fontSize: `${sec.headingSize}px` } : undefined;
    const subStyle: React.CSSProperties | undefined = sec.subtitleSize ? { fontSize: `${sec.subtitleSize}px` } : undefined;

    switch (sec.type) {
      case "ANNOUNCEMENT_BAR":
        return (
          <div
            style={{
              backgroundColor: sec.bgColor || "#1e1e1e",
              backgroundImage: sec.bgGradient || undefined,
              color: sec.textColor || "#ffffff",
              borderRadius: radius || "12px",
            }}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold flex flex-wrap items-center justify-center gap-2.5 text-center ${elev}`}
          >
            {sec.badgeText || isEditorInteractive ? (
              <InlineText
                value={sec.badgeText || "NEW"}
                editable={isEditorInteractive}
                onChange={(v) => patchSection?.({ badgeText: v })}
                className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase text-white"
                style={{ backgroundColor: sec.accentColor || settings.primaryColor }}
              />
            ) : null}
            <InlineText value={sec.title} editable={isEditorInteractive} onChange={(v) => patchSection?.({ title: v })} />
            {sec.ctaText || isEditorInteractive ? (
              <SmartLink
                href={sec.ctaHref || "/shop"}
                editable={isEditorInteractive}
                className="underline font-extrabold"
                style={{ color: sec.accentColor || settings.primaryColor }}
              >
                <InlineText
                  value={sec.ctaText || "Shop Now"}
                  editable={isEditorInteractive}
                  onChange={(v) => patchSection?.({ ctaText: v })}
                />{" "}
                →
              </SmartLink>
            ) : null}
          </div>
        );

      case "HERO": {
        const baseSlides: HeroSlideConfig[] =
          sec.heroSlides && sec.heroSlides.length > 0
            ? sec.heroSlides
            : (catalog.heroMain.length ? catalog.heroMain : FALLBACK_HERO_MAIN).map((s) => ({
                id: String(s.id),
                title: s.title,
                desktopImage: s.desktopImage,
                mobileImage: s.mobileImage || undefined,
                linkUrl: s.linkUrl || "/shop",
              }));

        const side = sec.sideBanner || {
          title: (catalog.heroSide || FALLBACK_HERO_SIDE).title,
          imageUrl: (catalog.heroSide || FALLBACK_HERO_SIDE).desktopImage,
          linkUrl: (catalog.heroSide || FALLBACK_HERO_SIDE).linkUrl || "/offered/product",
        };
        const activeIdx = heroIndex % baseSlides.length;
        const activeSlide = baseSlides[activeIdx];
        const isFullHero = sec.heroLayout === "full";
        const desktopHeroH = sec.heroHeight || 355;
        const hasOverlayContent = Boolean(activeSlide.subtitle || activeSlide.badgeText || activeSlide.ctaText);

        const updateActiveSlide = (patch: Partial<HeroSlideConfig>) => {
          const copy = baseSlides.map((s) => ({ ...s }));
          copy[activeIdx] = { ...copy[activeIdx], ...patch };
          patchSection?.({ heroSlides: copy });
        };

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div
              className={`${isFullHero ? "lg:col-span-12" : "lg:col-span-8"} relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#1e1e1e] shadow-md border border-[#e8ddd2] group/img`}
            >
              <SmartLink href={activeSlide.linkUrl || "/shop"} editable={isEditorInteractive} className="block w-full h-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolveImageUrl(activeSlide.desktopImage)}
                  alt={activeSlide.title}
                  style={{ height: viewportMode === "mobile" ? 215 : desktopHeroH }}
                  className="w-full object-cover"
                />
              </SmartLink>

              {/* Optional Editable Text & CTA Overlay right on top of ANY Hero Slide! */}
              {hasOverlayContent && (
                <div
                  style={{
                    backgroundColor: `rgba(30, 30, 30, ${(activeSlide.overlayOpacity ?? 45) / 100})`,
                    color: activeSlide.textColor || "#ffffff",
                  }}
                  className={`absolute inset-0 p-6 sm:p-10 flex flex-col justify-center ${
                    activeSlide.textAlign === "center"
                      ? "items-center text-center"
                      : activeSlide.textAlign === "right"
                        ? "items-end text-right"
                        : "items-start text-left"
                  }`}
                >
                  <div className="max-w-xl space-y-2.5">
                    {activeSlide.badgeText && (
                      <InlineText
                        value={activeSlide.badgeText}
                        editable={isEditorInteractive}
                        onChange={(v) => updateActiveSlide({ badgeText: v })}
                        className="inline-block px-3 py-1 rounded-full text-[11px] font-extrabold uppercase text-white"
                        style={{ backgroundColor: sec.accentColor || settings.primaryColor }}
                      />
                    )}
                    <InlineText
                      as="h2"
                      value={activeSlide.title}
                      editable={isEditorInteractive}
                      onChange={(v) => updateActiveSlide({ title: v })}
                      className="text-xl sm:text-3xl lg:text-4xl font-extrabold leading-tight"
                    />
                    {(activeSlide.subtitle || isEditorInteractive) && (
                      <InlineText
                        as="p"
                        value={activeSlide.subtitle}
                        editable={isEditorInteractive}
                        onChange={(v) => updateActiveSlide({ subtitle: v })}
                        placeholder="Add slide subtitle..."
                        className="text-xs sm:text-sm opacity-90"
                      />
                    )}
                    {activeSlide.ctaText && (
                      <SmartLink
                        href={activeSlide.linkUrl || "/shop"}
                        editable={isEditorInteractive}
                        className="inline-block mt-1 px-5 py-2.5 rounded-xl text-white text-xs sm:text-sm font-extrabold shadow-lg"
                        style={{ backgroundColor: sec.accentColor || settings.primaryColor }}
                      >
                        <InlineText
                          value={activeSlide.ctaText}
                          editable={isEditorInteractive}
                          onChange={(v) => updateActiveSlide({ ctaText: v })}
                        />{" "}
                        →
                      </SmartLink>
                    )}
                  </div>
                </div>
              )}

              {/* Quick "+ Add Text Overlay" button on Hero Slide in Editor Mode */}
              {isEditorInteractive && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (hasOverlayContent) {
                      updateActiveSlide({ badgeText: undefined, subtitle: undefined, ctaText: undefined });
                    } else {
                      updateActiveSlide({
                        badgeText: "FRESH HARVEST",
                        title: activeSlide.title || "100% Pure Organic Food",
                        subtitle: "Direct from rural farms across Bangladesh — Cash on Delivery.",
                        ctaText: "Shop Now",
                        overlayOpacity: 45,
                      });
                    }
                  }}
                  className="absolute bottom-2.5 left-2.5 z-20 px-2.5 py-1.5 rounded-lg bg-black/80 hover:bg-[#ff9149] text-white text-[11px] font-extrabold inline-flex items-center gap-1 shadow-lg opacity-0 group-hover/img:opacity-100 transition"
                >
                  <Type className="w-3.5 h-3.5" /> {hasOverlayContent ? "Hide Slide Text" : "+ Add Text & Button on Slide"}
                </button>
              )}

              <ImageUploadOverlay
                editable={isEditorInteractive}
                folder="banners"
                label={`Slide ${activeIdx + 1} Photo`}
                onUploaded={(url) => updateActiveSlide({ desktopImage: url })}
              />

              {baseSlides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setHeroIndex((i) => (i - 1 + baseSlides.length) % baseSlides.length);
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 hover:bg-white shadow flex items-center justify-center text-[#1e1e1e] z-20"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setHeroIndex((i) => (i + 1) % baseSlides.length);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 hover:bg-white shadow flex items-center justify-center text-[#1e1e1e] z-20"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                    {baseSlides.map((b, idx) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setHeroIndex(idx);
                        }}
                        className={`h-2 rounded-full transition-all ${
                          idx === activeIdx ? "w-7 bg-[var(--primary-color)]" : "w-2 bg-white/80"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {!isFullHero && (
              <div className="hidden lg:block lg:col-span-4 relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#1e1e1e] shadow-md border border-[#e8ddd2] group/img">
                <SmartLink href={side.linkUrl || "/offered/product"} editable={isEditorInteractive} className="block w-full h-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={resolveImageUrl(side.imageUrl)}
                    alt={side.title}
                    style={{ height: desktopHeroH }}
                    className="w-full object-cover transition-transform duration-300 group-hover/img:scale-[1.02]"
                  />
                </SmartLink>

                {(side.badgeText || side.subtitle || side.ctaText) && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-5 flex flex-col justify-end text-white">
                    {side.badgeText && (
                      <InlineText
                        value={side.badgeText}
                        editable={isEditorInteractive}
                        onChange={(v) => patchSection?.({ sideBanner: { ...side, badgeText: v } })}
                        className="inline-block self-start px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase mb-1.5"
                        style={{ backgroundColor: sec.accentColor || settings.primaryColor }}
                      />
                    )}
                    <InlineText
                      as="h3"
                      value={side.title}
                      editable={isEditorInteractive}
                      onChange={(v) => patchSection?.({ sideBanner: { ...side, title: v } })}
                      className="text-lg font-extrabold leading-snug"
                    />
                    {side.ctaText && (
                      <InlineText
                        value={side.ctaText}
                        editable={isEditorInteractive}
                        onChange={(v) => patchSection?.({ sideBanner: { ...side, ctaText: v } })}
                        className="text-xs font-extrabold underline text-[#f8b400] mt-1"
                      />
                    )}
                  </div>
                )}

                {isEditorInteractive && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (side.ctaText || side.badgeText) {
                        patchSection?.({ sideBanner: { ...side, badgeText: undefined, subtitle: undefined, ctaText: undefined } });
                      } else {
                        patchSection?.({
                          sideBanner: {
                            ...side,
                            badgeText: "COMBO DEAL",
                            title: side.title || "Special Family Pack",
                            ctaText: "Grab Deal →",
                          },
                        });
                      }
                    }}
                    className="absolute bottom-2.5 left-2.5 z-20 px-2 py-1 rounded-lg bg-black/80 hover:bg-[#ff9149] text-white text-[10px] font-extrabold opacity-0 group-hover/img:opacity-100 transition"
                  >
                    {side.ctaText || side.badgeText ? "Hide Text" : "+ Text"}
                  </button>
                )}

                <ImageUploadOverlay
                  editable={isEditorInteractive}
                  folder="banners"
                  label="Side Photo"
                  compact
                  onUploaded={(url) => patchSection?.({ sideBanner: { ...side, imageUrl: url } })}
                />
              </div>
            )}
          </div>
        );
      }

      case "HERO_BANNER": {
        const overlayAlpha = (sec.overlayOpacity ?? 60) / 100;
        return (
          <div
            style={{
              minHeight: sec.minHeight || 360,
              backgroundColor: sec.bgColor || "#1e1e1e",
              backgroundImage: sec.bgImage ? `url(${resolveImageUrl(sec.bgImage)})` : sec.bgGradient || undefined,
              color: sec.textColor || "#ffffff",
              borderRadius: radius || "20px",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            className={`relative overflow-hidden flex items-center p-6 sm:p-12 group/img ${elev}`}
          >
            {sec.bgImage && (
              <div className="absolute inset-0 pointer-events-none" style={{ backgroundColor: `rgba(4, 31, 30, ${overlayAlpha})` }} />
            )}
            <ImageUploadOverlay editable={isEditorInteractive} folder="banners" onUploaded={(url) => patchSection?.({ bgImage: url })} />
            <div
              className={`relative z-10 max-w-2xl flex flex-col gap-3.5 ${
                sec.alignment === "center" ? "mx-auto text-center items-center" : sec.alignment === "right" ? "ml-auto text-right items-end" : ""
              }`}
            >
              {sec.badgeText ? (
                <InlineText
                  value={sec.badgeText}
                  editable={isEditorInteractive}
                  onChange={(v) => patchSection?.({ badgeText: v })}
                  className="px-3.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider text-white"
                  style={{ backgroundColor: sec.accentColor || settings.primaryColor }}
                />
              ) : null}
              <InlineText
                as="h1"
                value={sec.title}
                editable={isEditorInteractive}
                onChange={(v) => patchSection?.({ title: v })}
                style={hStyle}
                className="text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight"
              />
              {(sec.subtitle || isEditorInteractive) && (
                <InlineText
                  as="p"
                  value={sec.subtitle}
                  editable={isEditorInteractive}
                  onChange={(v) => patchSection?.({ subtitle: v })}
                  placeholder="Add optional subtitle..."
                  style={subStyle}
                  className="text-sm sm:text-base opacity-90 leading-relaxed"
                />
              )}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {sec.ctaText ? (
                  <SmartLink
                    href={sec.ctaHref || "/shop"}
                    editable={isEditorInteractive}
                    className="px-6 py-3 rounded-xl text-white font-extrabold text-sm shadow-lg hover:opacity-95 transition"
                    style={{ backgroundColor: sec.accentColor || settings.primaryColor }}
                  >
                    <InlineText value={sec.ctaText} editable={isEditorInteractive} onChange={(v) => patchSection?.({ ctaText: v })} /> →
                  </SmartLink>
                ) : null}
                {sec.secondaryCtaText ? (
                  <SmartLink
                    href={sec.secondaryCtaHref || "/offered/product"}
                    editable={isEditorInteractive}
                    className="px-6 py-3 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-xs border border-white/30 text-white font-extrabold text-sm transition"
                  >
                    <InlineText
                      value={sec.secondaryCtaText}
                      editable={isEditorInteractive}
                      onChange={(v) => patchSection?.({ secondaryCtaText: v })}
                    />
                  </SmartLink>
                ) : null}
              </div>
            </div>
          </div>
        );
      }

      case "TRUST_BAR":
        return (
          <div
            style={{
              backgroundColor: sec.bgColor || "#ffffff",
              backgroundImage: sec.bgGradient || undefined,
              borderRadius: radius || "24px",
            }}
            className={`border border-[#ede2d6] p-5 sm:p-8 space-y-5 ${elev || "shadow-xs"}`}
          >
            {(sec.title || sec.subtitle) && (
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#f3ece4]">
                <div>
                  {sec.title && (
                    <InlineText
                      as="h2"
                      value={sec.title}
                      editable={isEditorInteractive}
                      onChange={(v) => patchSection?.({ title: v })}
                      style={hStyle}
                      className="gb-section-head text-lg sm:text-2xl font-bold text-[var(--title-color)]"
                    />
                  )}
                  {sec.subtitle && (
                    <InlineText
                      as="p"
                      value={sec.subtitle}
                      editable={isEditorInteractive}
                      onChange={(v) => patchSection?.({ subtitle: v })}
                      className="text-xs sm:text-sm text-[#6b6560] mt-1.5 pl-4"
                    />
                  )}
                </div>
                <SmartLink
                  href="/all-brands"
                  editable={isEditorInteractive}
                  className="self-start sm:self-auto px-4 py-1.5 rounded-full bg-[#FFF4EB] border border-[#FFD9BD] text-[#b84e0a] hover:bg-[#ff9149] hover:text-[#1e1e1e] text-xs font-extrabold transition-colors"
                >
                  Our Purity Story →
                </SmartLink>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {(sec.items || []).map((it, idx) => {
                const Icon =
                  it.icon === "leaf"
                    ? Leaf
                    : it.icon === "truck"
                      ? Truck
                      : it.icon === "award"
                        ? Award
                        : it.icon === "rotate"
                          ? RotateCcw
                          : ShieldCheck;
                return (
                  <div
                    key={it.id || idx}
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#FDF6EE] border border-[#efe4d8] hover:border-[#ff9149]/60 transition-colors"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-[#1e1e1e] flex items-center justify-center shrink-0 shadow-xs">
                      <Icon className="w-5 h-5" style={{ color: sec.accentColor || settings.primaryColor }} />
                    </div>
                    <div className="min-w-0">
                      <InlineText
                        as="div"
                        value={it.title}
                        editable={isEditorInteractive}
                        onChange={(v) => {
                          const next = [...(sec.items || [])];
                          next[idx] = { ...it, title: v };
                          patchSection?.({ items: next });
                        }}
                        className="text-xs sm:text-sm font-extrabold text-[#1e1e1e]"
                      />
                      <InlineText
                        as="div"
                        value={it.subtitle}
                        editable={isEditorInteractive}
                        onChange={(v) => {
                          const next = [...(sec.items || [])];
                          next[idx] = { ...it, subtitle: v };
                          patchSection?.({ items: next });
                        }}
                        className="text-[11.5px] text-[#5a5550] mt-1 leading-relaxed"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case "CATEGORIES": {
        const allCats = catalog.featuredCategories;
        const displayCats =
          sec.categoryIds && sec.categoryIds.length > 0
            ? sec.categoryIds
                .map((id) => allCats.find((c) => c.id === id))
                .filter((c): c is Category => Boolean(c))
            : allCats;

        if (!displayCats.length && !editable) return null;
        const shape = sec.categoryShape || "rounded";
        const isGrid = sec.categoryLayout === "grid";

        return (
          <div>
            <div className="gb-section-bar flex items-end justify-between gap-3">
              <InlineText
                as="h2"
                value={sec.title || "Shop by Category"}
                editable={isEditorInteractive}
                onChange={(v) => patchSection?.({ title: v })}
                style={hStyle}
                className="gb-section-head text-[19px] sm:text-[24px] font-bold text-[var(--title-color)]"
              />
              <SmartLink
                href="/shop"
                editable={isEditorInteractive}
                className="px-3.5 py-1.5 rounded-full bg-[#FFF4EB] border border-[#FFD9BD] text-[#b84e0a] hover:bg-[#ff9149] hover:text-[#1e1e1e] text-xs font-extrabold transition-colors shrink-0"
              >
                All Products →
              </SmartLink>
            </div>
            <div className="relative">
              {!isGrid && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    catScrollerRef.current?.scrollBy({ left: -260, behavior: "smooth" });
                  }}
                  className="hidden md:flex absolute -left-3 top-[58px] z-10 w-9 h-9 rounded-full bg-[#1e1e1e] hover:bg-[#ff9149] text-white hover:text-[#1e1e1e] items-center justify-center shadow-md transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              )}

              <div
                ref={catScrollerRef}
                className={
                  isGrid
                    ? "grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4"
                    : "flex gap-4 sm:gap-5 overflow-x-auto pb-2 no-scrollbar scroll-smooth"
                }
              >
                {displayCats.map((cat) => {
                  const isCatSel = isEditorInteractive && selectedCategoryId === cat.id;
                  const imgShapeCls =
                    shape === "circle"
                      ? "rounded-full ring-2 ring-[#ff9149]/20"
                      : shape === "pill"
                        ? "rounded-2xl h-[84px] sm:h-[96px]"
                        : "rounded-[20px]";
                  return (
                    <div
                      key={cat.id}
                      onClick={(e) => {
                        if (!isEditorInteractive) return;
                        e.stopPropagation();
                        onSelectSection?.(sec.id);
                        onSelectCategory?.(cat);
                      }}
                      className={`${isGrid ? "" : "shrink-0 w-[104px] sm:w-[146px]"} flex flex-col items-center group relative rounded-2xl p-1 transition ${
                        isEditorInteractive
                          ? isCatSel
                            ? "ring-2 ring-[#0d99ff] bg-blue-50/40"
                            : "hover:ring-1 hover:ring-[#ff9149]"
                          : ""
                      }`}
                    >
                      <div
                        className={`relative w-[100px] h-[100px] sm:w-[138px] sm:h-[138px] ${imgShapeCls} overflow-hidden bg-white border border-[#ede2d6] group-hover:border-[#ff9149] shadow-xs group-hover:shadow-md transition-all group/img`}
                      >
                        <SmartLink href={`/collections/${cat.slug}`} editable={isEditorInteractive} className="block w-full h-full">
                          <SafeImage
                            src={cat.image}
                            alt={cat.name}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
                          />
                        </SmartLink>
                        <ImageUploadOverlay
                          editable={isEditorInteractive}
                          folder="categories"
                          label="Photo"
                          compact
                          onUploaded={(url) => onQuickUpdateCategory?.(cat.id, { image: url })}
                        />
                      </div>
                      <InlineText
                        as="p"
                        value={cat.name}
                        editable={isEditorInteractive}
                        onChange={(v) => onQuickUpdateCategory?.(cat.id, { name: v })}
                        className="mt-2.5 text-[13px] sm:text-[15px] font-medium text-[var(--title-color)] text-center line-clamp-1 group-hover:text-[var(--primary-color)]"
                      />
                    </div>
                  );
                })}
              </div>

              {!isGrid && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    catScrollerRef.current?.scrollBy({ left: 260, behavior: "smooth" });
                  }}
                  className="hidden md:flex absolute -right-3 top-[58px] z-10 w-9 h-9 rounded-full bg-[#1e1e1e] hover:bg-[#ff9149] text-white hover:text-[#1e1e1e] items-center justify-center shadow-md transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        );
      }

      case "TOP_SELLING": {
        const items =
          sec.productIds && sec.productIds.length > 0
            ? resolveFilteredProducts({ ...sec, limit: sec.limit || 4 }, catalog.topSelling)
            : catalog.topSelling.slice(0, sec.limit || 4);
        if (!items.length && !editable) return null;
        return (
          <div>
            <div className="gb-section-bar flex items-end justify-between">
              <InlineText
                as="h2"
                value={sec.title || "Top Selling Products"}
                editable={isEditorInteractive}
                onChange={(v) => patchSection?.({ title: v })}
                style={hStyle}
                className="gb-section-head text-[18px] sm:text-[20px] font-bold text-[var(--title-color)]"
              />
              <SmartLink
                href={sec.viewAllHref || "/shop?flag=best-selling"}
                editable={isEditorInteractive}
                className="text-xs sm:text-sm font-semibold text-[var(--primary-color)] hover:underline pb-2"
              >
                <InlineText
                  value={sec.viewAllText || "View all →"}
                  editable={isEditorInteractive}
                  onChange={(v) => patchSection?.({ viewAllText: v })}
                />
              </SmartLink>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {items.map((p) => (
                <TopSellingCard
                  key={p.id}
                  product={p}
                  buttonTextOverride={sec.cardButtonText}
                  editorInteractive={isEditorInteractive}
                  isEditorSelected={selectedProductId === p.id}
                  onEditorSelect={(prod) => {
                    onSelectSection?.(sec.id);
                    onSelectProduct?.(prod);
                  }}
                />
              ))}
            </div>
          </div>
        );
      }

      case "BRANDS": {
        // Adi Swad is a single heritage brand (zero sub-brands) — skip legacy multi-brand grids on live storefront
        if (!editable) return null;
        const displayBrands =
          sec.brandIds && sec.brandIds.length > 0
            ? sec.brandIds
                .map((id) => catalog.brands.find((b) => b.id === id))
                .filter((b): b is Brand => Boolean(b))
            : catalog.brands;
        if (!displayBrands.length && !editable) return null;
        const cols = sec.columns || 5;
        const brandGridCls =
          cols === 3
            ? "grid-cols-2 sm:grid-cols-3"
            : cols === 4
              ? "grid-cols-2 sm:grid-cols-4"
              : cols === 6
                ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
                : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5";

        return (
          <div>
            <div className="gb-section-bar flex items-end justify-between">
              <InlineText
                as="h2"
                value={sec.title || "Our Brands"}
                editable={isEditorInteractive}
                onChange={(v) => patchSection?.({ title: v })}
                style={hStyle}
                className="gb-section-head text-[18px] sm:text-[20px] font-bold text-[var(--title-color)]"
              />
              <SmartLink
                href={sec.viewAllHref || "/all-brands"}
                editable={isEditorInteractive}
                className="text-xs sm:text-sm font-semibold text-[var(--primary-color)] hover:underline pb-2"
              >
                <InlineText
                  value={sec.viewAllText || "See all →"}
                  editable={isEditorInteractive}
                  onChange={(v) => patchSection?.({ viewAllText: v })}
                />
              </SmartLink>
            </div>
            <div className={`grid ${brandGridCls} gap-4`}>
              {displayBrands.map((brand) => {
                const isBrandSel = isEditorInteractive && selectedBrandId === brand.id;
                return (
                  <div
                    key={brand.id}
                    onClick={(e) => {
                      if (!isEditorInteractive) return;
                      e.stopPropagation();
                      onSelectSection?.(sec.id);
                      onSelectBrand?.(brand);
                    }}
                    className={`relative bg-white border border-[#eeeeee] rounded-lg p-5 flex flex-col items-center justify-center gap-2 hover:border-[var(--primary-color)] hover:shadow-md transition-all group group/img ${
                      isEditorInteractive
                        ? isBrandSel
                          ? "ring-2 ring-[#0d99ff]"
                          : "hover:ring-1 hover:ring-[#ff9149]"
                        : ""
                    }`}
                  >
                    <SmartLink href={`/brand/${brand.slug}`} editable={isEditorInteractive} className="flex flex-col items-center gap-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={resolveImageUrl(brand.logo)}
                        alt={brand.name}
                        className="h-[64px] w-auto max-w-[124px] object-contain transition-transform group-hover:scale-105"
                      />
                    </SmartLink>
                    <InlineText
                      value={brand.name}
                      editable={isEditorInteractive}
                      onChange={(v) => onQuickUpdateBrand?.(brand.id, { name: v })}
                      className="text-xs font-semibold text-gray-700 group-hover:text-[var(--primary-color)]"
                    />
                    <ImageUploadOverlay
                      editable={isEditorInteractive}
                      folder="logos"
                      label="Logo"
                      compact
                      onUploaded={(url) => onQuickUpdateBrand?.(brand.id, { logo: url })}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        );
      }

      case "PRODUCT_SLIDER":
        return (
          <ProductCarouselBlock
            sec={sec}
            products={resolveFilteredProducts(sec)}
            editable={isEditorInteractive}
            selectedProductId={selectedProductId}
            onSelectProduct={onSelectProduct}
            onSelectSection={() => onSelectSection?.(sec.id)}
            onUpdate={patchSection}
          />
        );

      case "PRODUCT_GRID": {
        const items = resolveFilteredProducts(sec);
        const cols = sec.columns || 4;
        const gridCols =
          cols === 2
            ? "grid-cols-2"
            : cols === 3
              ? "grid-cols-2 lg:grid-cols-3"
              : cols === 5
                ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                : cols === 6
                  ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
                  : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4";
        return (
          <div>
            <div className="gb-section-bar flex items-end justify-between gap-3">
              <div>
                <InlineText
                  as="h2"
                  value={sec.title}
                  editable={isEditorInteractive}
                  onChange={(v) => patchSection?.({ title: v })}
                  style={hStyle}
                  className="gb-section-head text-[18px] sm:text-[22px] font-bold text-[var(--title-color)]"
                />
                {sec.subtitle ? (
                  <InlineText
                    as="p"
                    value={sec.subtitle}
                    editable={isEditorInteractive}
                    onChange={(v) => patchSection?.({ subtitle: v })}
                    style={subStyle}
                    className="text-xs text-gray-500 mt-1 pb-2"
                  />
                ) : null}
              </div>
              {sec.viewAllHref || isEditorInteractive ? (
                <SmartLink
                  href={sec.viewAllHref || "/shop"}
                  editable={isEditorInteractive}
                  className="text-xs sm:text-sm font-semibold text-[var(--primary-color)] hover:underline pb-2"
                >
                  <InlineText
                    value={sec.viewAllText || "View all →"}
                    editable={isEditorInteractive}
                    onChange={(v) => patchSection?.({ viewAllText: v })}
                  />
                </SmartLink>
              ) : null}
            </div>
            <div className={`grid ${gridCols} gap-4`}>
              {items.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  buttonTextOverride={sec.cardButtonText}
                  editorInteractive={isEditorInteractive}
                  isEditorSelected={selectedProductId === p.id}
                  onEditorSelect={(prod) => {
                    onSelectSection?.(sec.id);
                    onSelectProduct?.(prod);
                  }}
                />
              ))}
            </div>
          </div>
        );
      }

      case "MID_BANNER": {
        const imgUrl = sec.imageUrl || catalog.midBanner?.desktopImage || FALLBACK_MID_BANNER.desktopImage;
        const dest = sec.ctaHref || catalog.midBanner?.linkUrl || FALLBACK_MID_BANNER.linkUrl || "/shop";
        return (
          <div className="relative group/img" style={{ borderRadius: radius || "24px", overflow: "hidden" }}>
            <SmartLink href={dest} editable={isEditorInteractive} className={`block border border-[#e8ddd2] ${elev || "shadow-md"}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={resolveImageUrl(imgUrl)}
                alt={sec.title}
                style={sec.minHeight ? { height: `${sec.minHeight}px` } : undefined}
                className="w-full h-auto max-h-[420px] object-cover"
              />
            </SmartLink>
            {(sec.subtitle || sec.ctaText) && (
              <div className="absolute inset-0 bg-black/40 p-6 flex flex-col justify-center items-start text-white">
                <InlineText
                  as="h3"
                  value={sec.title}
                  editable={isEditorInteractive}
                  onChange={(v) => patchSection?.({ title: v })}
                  className="text-xl sm:text-3xl font-extrabold"
                />
                {sec.subtitle && (
                  <InlineText
                    as="p"
                    value={sec.subtitle}
                    editable={isEditorInteractive}
                    onChange={(v) => patchSection?.({ subtitle: v })}
                    className="text-xs sm:text-sm opacity-90 mt-1"
                  />
                )}
                {sec.ctaText && (
                  <SmartLink
                    href={dest}
                    editable={isEditorInteractive}
                    className="mt-3 px-5 py-2 rounded-xl text-white text-xs font-extrabold"
                    style={{ backgroundColor: sec.accentColor || settings.primaryColor }}
                  >
                    <InlineText value={sec.ctaText} editable={isEditorInteractive} onChange={(v) => patchSection?.({ ctaText: v })} />
                  </SmartLink>
                )}
              </div>
            )}
            <ImageUploadOverlay editable={isEditorInteractive} folder="banners" onUploaded={(url) => patchSection?.({ imageUrl: url })} />
          </div>
        );
      }

      case "IMAGE_GALLERY": {
        const cards = sec.items || [];
        const cols = sec.columns || 2;
        const colCls =
          cols === 1
            ? "grid-cols-1"
            : cols === 3
              ? "grid-cols-1 md:grid-cols-3"
              : cols === 4
                ? "grid-cols-2 lg:grid-cols-4"
                : "grid-cols-1 md:grid-cols-2";
        return (
          <div className="space-y-4">
            {sec.title ? (
              <InlineText
                as="h2"
                value={sec.title}
                editable={isEditorInteractive}
                onChange={(v) => patchSection?.({ title: v })}
                style={hStyle}
                className="text-lg sm:text-xl font-extrabold text-[var(--title-color)]"
              />
            ) : null}
            <div className={`grid ${colCls} gap-4`}>
              {cards.map((it, idx) => (
                <div
                  key={it.id || idx}
                  style={{ borderRadius: radius || "16px", minHeight: sec.minHeight || 210 }}
                  className={`relative overflow-hidden border border-gray-200 bg-gray-900 group/img flex items-end ${elev || "shadow-xs"}`}
                >
                  {it.imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={resolveImageUrl(it.imageUrl)}
                      alt={it.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover/img:scale-[1.02] transition-transform duration-300"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none" />
                  <ImageUploadOverlay
                    editable={isEditorInteractive}
                    folder="banners"
                    onUploaded={(url) => {
                      const next = [...cards];
                      next[idx] = { ...it, imageUrl: url };
                      patchSection?.({ items: next });
                    }}
                  />
                  <div className="relative z-10 p-5 text-white space-y-1 w-full">
                    <InlineText
                      as="h3"
                      value={it.title}
                      editable={isEditorInteractive}
                      onChange={(v) => {
                        const next = [...cards];
                        next[idx] = { ...it, title: v };
                        patchSection?.({ items: next });
                      }}
                      className="text-lg font-extrabold"
                    />
                    {(it.subtitle || isEditorInteractive) && (
                      <InlineText
                        as="p"
                        value={it.subtitle}
                        editable={isEditorInteractive}
                        onChange={(v) => {
                          const next = [...cards];
                          next[idx] = { ...it, subtitle: v };
                          patchSection?.({ items: next });
                        }}
                        placeholder="Add caption..."
                        className="text-xs text-gray-200"
                      />
                    )}
                    {it.ctaText ? (
                      <SmartLink
                        href={it.ctaHref || "/shop"}
                        editable={isEditorInteractive}
                        className="inline-block pt-1 text-xs font-extrabold underline text-[#f8b400]"
                      >
                        <InlineText
                          value={it.ctaText}
                          editable={isEditorInteractive}
                          onChange={(v) => {
                            const next = [...cards];
                            next[idx] = { ...it, ctaText: v };
                            patchSection?.({ items: next });
                          }}
                        />
                      </SmartLink>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case "PROMO_BANNER":
        return (
          <div
            style={{
              backgroundColor: sec.bgColor || "#1e1e1e",
              backgroundImage: sec.bgGradient || undefined,
              color: sec.textColor || "#ffffff",
              borderRadius: radius || "20px",
            }}
            className={`p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center overflow-hidden ${elev || "shadow-md"}`}
          >
            <div className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                {sec.badgeText ? (
                  <InlineText
                    value={sec.badgeText}
                    editable={isEditorInteractive}
                    onChange={(v) => patchSection?.({ badgeText: v })}
                    className="inline-block px-3 py-1 rounded-full text-white text-[11px] font-extrabold uppercase"
                    style={{ backgroundColor: sec.accentColor || settings.primaryColor }}
                  />
                ) : null}
                <CountdownBadge endsAt={sec.countdownEndsAt} />
              </div>
              <InlineText
                as="h2"
                value={sec.title}
                editable={isEditorInteractive}
                onChange={(v) => patchSection?.({ title: v })}
                style={hStyle}
                className="text-xl sm:text-3xl font-extrabold leading-tight"
              />
              {(sec.subtitle || isEditorInteractive) && (
                <InlineText
                  as="p"
                  value={sec.subtitle}
                  editable={isEditorInteractive}
                  onChange={(v) => patchSection?.({ subtitle: v })}
                  style={subStyle}
                  className="text-xs sm:text-sm opacity-90 max-w-2xl"
                />
              )}
              {sec.ctaText ? (
                <SmartLink
                  href={sec.ctaHref || "/offered/product"}
                  editable={isEditorInteractive}
                  className="inline-block mt-1 px-6 py-2.5 rounded-xl text-white font-extrabold text-sm shadow hover:opacity-95"
                  style={{ backgroundColor: sec.accentColor || settings.primaryColor }}
                >
                  <InlineText value={sec.ctaText} editable={isEditorInteractive} onChange={(v) => patchSection?.({ ctaText: v })} /> →
                </SmartLink>
              ) : null}
            </div>
            {sec.imageUrl ? (
              <div className="lg:col-span-4 relative rounded-xl overflow-hidden shadow-lg group/img">
                <SafeImage src={sec.imageUrl} alt={sec.title} className="w-full h-48 object-cover" />
                <ImageUploadOverlay editable={isEditorInteractive} folder="banners" onUploaded={(url) => patchSection?.({ imageUrl: url })} />
              </div>
            ) : null}
          </div>
        );

      case "SPLIT_STORY": {
        const imgRight = sec.imagePosition === "right";
        return (
          <div
            style={{
              backgroundColor: sec.bgColor || "#FFF4EB",
              backgroundImage: sec.bgGradient || undefined,
              color: sec.textColor || "#1e1e1e",
              borderRadius: radius || "20px",
            }}
            className={`border border-gray-200/80 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${elev}`}
          >
            {sec.imageUrl ? (
              <div className={`lg:col-span-5 relative rounded-xl overflow-hidden shadow-sm group/img ${imgRight ? "lg:order-2" : ""}`}>
                <SafeImage src={sec.imageUrl} alt={sec.title} className="w-full h-64 object-cover" />
                <ImageUploadOverlay editable={isEditorInteractive} folder="banners" onUploaded={(url) => patchSection?.({ imageUrl: url })} />
              </div>
            ) : null}
            <div className={`lg:col-span-7 space-y-3 ${imgRight ? "lg:order-1" : ""}`}>
              {sec.badgeText ? (
                <InlineText
                  as="div"
                  value={sec.badgeText}
                  editable={isEditorInteractive}
                  onChange={(v) => patchSection?.({ badgeText: v })}
                  className="text-xs font-extrabold uppercase tracking-wider"
                  style={{ color: sec.accentColor || settings.primaryColor }}
                />
              ) : null}
              <InlineText
                as="h2"
                value={sec.title}
                editable={isEditorInteractive}
                onChange={(v) => patchSection?.({ title: v })}
                style={hStyle}
                className="text-xl sm:text-2xl font-extrabold leading-snug"
              />
              {(sec.subtitle || isEditorInteractive) && (
                <InlineText
                  as="p"
                  value={sec.subtitle}
                  editable={isEditorInteractive}
                  onChange={(v) => patchSection?.({ subtitle: v })}
                  style={subStyle}
                  className="text-xs sm:text-sm opacity-85 leading-relaxed"
                />
              )}
              {sec.ctaText ? (
                <SmartLink
                  href={sec.ctaHref || "/shop"}
                  editable={isEditorInteractive}
                  className="inline-block px-5 py-2.5 rounded-xl text-white text-xs font-extrabold hover:opacity-95"
                  style={{ backgroundColor: sec.accentColor || "#1e1e1e" }}
                >
                  <InlineText value={sec.ctaText} editable={isEditorInteractive} onChange={(v) => patchSection?.({ ctaText: v })} /> →
                </SmartLink>
              ) : null}
            </div>
          </div>
        );
      }

      case "MULTI_COLUMN": {
        const cards = sec.items || [];
        const cols = sec.columns || 3;
        const colCls =
          cols === 2
            ? "grid-cols-1 md:grid-cols-2"
            : cols === 4
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
              : "grid-cols-1 md:grid-cols-3";
        return (
          <div
            style={{
              backgroundColor: sec.bgColor || "transparent",
              backgroundImage: sec.bgGradient || undefined,
              color: sec.textColor || "#1e1e1e",
              borderRadius: radius,
            }}
            className={sec.bgColor && sec.bgColor !== "transparent" ? `p-6 sm:p-8 border border-gray-200/80 ${elev}` : ""}
          >
            <div className={`flex flex-col ${alignClass} mb-6`}>
              <InlineText
                as="h2"
                value={sec.title}
                editable={isEditorInteractive}
                onChange={(v) => patchSection?.({ title: v })}
                style={hStyle}
                className="text-xl sm:text-2xl font-extrabold"
              />
              {sec.subtitle ? (
                <InlineText
                  as="p"
                  value={sec.subtitle}
                  editable={isEditorInteractive}
                  onChange={(v) => patchSection?.({ subtitle: v })}
                  style={subStyle}
                  className="text-xs sm:text-sm text-gray-500 mt-1 max-w-2xl"
                />
              ) : null}
            </div>
            <div className={`grid ${colCls} gap-5`}>
              {cards.map((it, idx) => (
                <div
                  key={it.id || idx}
                  className="bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs hover:border-[#ff9149]/60 transition"
                >
                  {it.imageUrl ? (
                    <div className="relative h-44 bg-gray-100 overflow-hidden group/img">
                      <SafeImage src={it.imageUrl} alt={it.title} className="w-full h-full object-cover" />
                      <ImageUploadOverlay
                        editable={isEditorInteractive}
                        folder="banners"
                        onUploaded={(url) => {
                          const next = [...cards];
                          next[idx] = { ...it, imageUrl: url };
                          patchSection?.({ items: next });
                        }}
                      />
                    </div>
                  ) : null}
                  <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      {it.badge ? (
                        <InlineText
                          value={it.badge}
                          editable={isEditorInteractive}
                          onChange={(v) => {
                            const next = [...cards];
                            next[idx] = { ...it, badge: v };
                            patchSection?.({ items: next });
                          }}
                          className="inline-block px-2.5 py-0.5 rounded-full bg-[#FFF4EB] text-[#ff9149] text-[10px] font-extrabold uppercase"
                        />
                      ) : null}
                      <InlineText
                        as="h3"
                        value={it.title}
                        editable={isEditorInteractive}
                        onChange={(v) => {
                          const next = [...cards];
                          next[idx] = { ...it, title: v };
                          patchSection?.({ items: next });
                        }}
                        className="text-base font-extrabold text-[#1e1e1e]"
                      />
                      <InlineText
                        as="p"
                        value={it.subtitle}
                        editable={isEditorInteractive}
                        onChange={(v) => {
                          const next = [...cards];
                          next[idx] = { ...it, subtitle: v };
                          patchSection?.({ items: next });
                        }}
                        className="text-xs text-gray-600 leading-relaxed"
                      />
                    </div>
                    {it.ctaText ? (
                      <SmartLink
                        href={it.ctaHref || "/shop"}
                        editable={isEditorInteractive}
                        className="inline-block pt-2 text-xs font-extrabold text-[#ff9149] hover:underline"
                      >
                        <InlineText
                          value={it.ctaText}
                          editable={isEditorInteractive}
                          onChange={(v) => {
                            const next = [...cards];
                            next[idx] = { ...it, ctaText: v };
                            patchSection?.({ items: next });
                          }}
                        />{" "}
                        →
                      </SmartLink>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case "CUSTOM_COLUMNS":
        return (
          <CustomColumnsSection
            sec={sec}
            editable={isEditorInteractive}
            products={catalog.allProducts.length ? catalog.allProducts : catalog.justForYou}
            primaryColor={sec.accentColor || settings.primaryColor}
            selectedWidgetRef={selectedSectionId === sec.id ? selectedWidgetRef : null}
            onSelectWidget={(ref) => {
              onSelectSection?.(sec.id);
              onSelectWidget?.(ref);
            }}
            onSelectProduct={onSelectProduct}
            onUpdateSection={patchSection}
          />
        );

      case "RICH_TEXT":
        return (
          <div
            style={{
              backgroundColor: sec.bgColor || "#ffffff",
              backgroundImage: sec.bgGradient || undefined,
              color: sec.textColor || "#1e1e1e",
              borderRadius: radius || "16px",
            }}
            className={`border border-gray-200 p-6 sm:p-10 ${elev || "shadow-xs"}`}
          >
            {sec.title ? (
              <InlineText
                as="h2"
                value={sec.title}
                editable={isEditorInteractive}
                onChange={(v) => patchSection?.({ title: v })}
                style={hStyle}
                className="gb-section-head text-xl sm:text-2xl font-extrabold mb-4"
              />
            ) : null}
            {isEditorInteractive ? (
              <div
                contentEditable
                suppressContentEditableWarning
                onClick={(e) => e.stopPropagation()}
                onBlur={(e) => patchSection?.({ htmlContent: e.currentTarget.innerHTML })}
                dangerouslySetInnerHTML={{
                  __html: sec.htmlContent || "<p>Click here to write your page content...</p>",
                }}
                className="gb-rich-html text-sm leading-relaxed outline-none rounded-lg p-2 -m-2 focus:ring-2 focus:ring-[#ff9149]"
              />
            ) : (
              <div
                className="gb-rich-html text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: sec.htmlContent || "" }}
              />
            )}
          </div>
        );

      case "FAQ_ACCORDION":
        return (
          <div
            style={{ backgroundColor: sec.bgColor || "#ffffff", borderRadius: radius || "18px" }}
            className={`border border-gray-200 p-6 sm:p-8 space-y-4 ${elev || "shadow-xs"}`}
          >
            <div>
              <InlineText
                as="h2"
                value={sec.title || "Frequently Asked Questions"}
                editable={isEditorInteractive}
                onChange={(v) => patchSection?.({ title: v })}
                style={hStyle}
                className="text-xl sm:text-2xl font-extrabold text-[#1e1e1e]"
              />
              {sec.subtitle ? (
                <InlineText
                  as="p"
                  value={sec.subtitle}
                  editable={isEditorInteractive}
                  onChange={(v) => patchSection?.({ subtitle: v })}
                  style={subStyle}
                  className="text-xs text-gray-500 mt-1"
                />
              ) : null}
            </div>
            <div className="divide-y border rounded-xl overflow-hidden bg-[#FDF6EE]/50">
              {(sec.items || []).map((q, idx) => {
                const key = `${sec.id}-${idx}`;
                const open = isEditorInteractive || openFaqKey === key || (openFaqKey === null && idx === 0);
                return (
                  <div key={q.id || idx} className="p-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenFaqKey(open && openFaqKey === key ? "" : key);
                      }}
                      className="w-full flex items-center justify-between gap-3 text-left"
                    >
                      <InlineText
                        as="span"
                        value={q.title}
                        editable={isEditorInteractive}
                        onChange={(v) => {
                          const next = [...(sec.items || [])];
                          next[idx] = { ...q, title: v };
                          patchSection?.({ items: next });
                        }}
                        className="text-sm font-extrabold text-[#1e1e1e]"
                      />
                      <ChevronDown className={`w-4 h-4 text-[#ff9149] shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
                    </button>
                    {open && (
                      <InlineText
                        as="p"
                        value={q.subtitle}
                        editable={isEditorInteractive}
                        onChange={(v) => {
                          const next = [...(sec.items || [])];
                          next[idx] = { ...q, subtitle: v };
                          patchSection?.({ items: next });
                        }}
                        className="text-xs text-gray-600 leading-relaxed mt-2"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );

      case "VIDEO_SPOTLIGHT":
        return (
          <div
            style={{ backgroundColor: sec.bgColor || "#ffffff", borderRadius: radius || "20px" }}
            className={`border border-gray-200 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${elev}`}
          >
            <div className="lg:col-span-7 aspect-video rounded-xl overflow-hidden bg-black">
              {sec.videoUrl ? (
                <iframe
                  src={sec.videoUrl}
                  title={sec.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : null}
            </div>
            <div className="lg:col-span-5 space-y-3">
              <InlineText
                as="h2"
                value={sec.title}
                editable={isEditorInteractive}
                onChange={(v) => patchSection?.({ title: v })}
                style={hStyle}
                className="text-xl font-extrabold text-[var(--title-color)]"
              />
              {(sec.subtitle || isEditorInteractive) && (
                <InlineText
                  as="p"
                  value={sec.subtitle}
                  editable={isEditorInteractive}
                  onChange={(v) => patchSection?.({ subtitle: v })}
                  style={subStyle}
                  className="text-sm text-gray-600 leading-relaxed"
                />
              )}
              {sec.ctaText ? (
                <SmartLink
                  href={sec.ctaHref || "/shop"}
                  editable={isEditorInteractive}
                  className="inline-block px-5 py-2.5 rounded-xl text-white font-extrabold text-xs"
                  style={{ backgroundColor: sec.accentColor || settings.primaryColor }}
                >
                  <InlineText value={sec.ctaText} editable={isEditorInteractive} onChange={(v) => patchSection?.({ ctaText: v })} /> →
                </SmartLink>
              ) : null}
            </div>
          </div>
        );

      case "COMBO_DEALS": {
        const combos =
          sec.productIds && sec.productIds.length > 0
            ? resolveFilteredProducts({ ...sec, limit: sec.limit || 6 }, catalog.comboDeals)
            : catalog.comboDeals.slice(0, sec.limit || 6);
        if (!combos.length && !editable) return null;
        return (
          <div>
            <div className="gb-section-bar flex items-end justify-between">
              <InlineText
                as="h2"
                value={sec.title || "Special Combo & Bundle Packs"}
                editable={isEditorInteractive}
                onChange={(v) => patchSection?.({ title: v })}
                style={hStyle}
                className="gb-section-head text-[18px] sm:text-[20px] font-bold text-[var(--title-color)]"
              />
              <SmartLink
                href={sec.viewAllHref || "/shop?flag=combo"}
                editable={isEditorInteractive}
                className="text-xs sm:text-sm font-semibold text-[var(--primary-color)] hover:underline pb-2"
              >
                <InlineText
                  value={sec.viewAllText || "View all combos →"}
                  editable={isEditorInteractive}
                  onChange={(v) => patchSection?.({ viewAllText: v })}
                />
              </SmartLink>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {combos.map((combo) => {
                const save = combo.regularPrice && combo.regularPrice > combo.price ? combo.regularPrice - combo.price : 0;
                const isComboSel = isEditorInteractive && selectedProductId === combo.id;
                return (
                  <div
                    key={combo.id}
                    onClick={(e) => {
                      if (!isEditorInteractive) return;
                      e.stopPropagation();
                      onSelectSection?.(sec.id);
                      onSelectProduct?.(combo);
                    }}
                    className={`bg-white border border-[#cccccc] rounded-xl overflow-hidden flex flex-col justify-between shadow-xs hover:border-[var(--primary-color)] transition-all relative group ${
                      isEditorInteractive ? (isComboSel ? "ring-2 ring-[#0d99ff]" : "hover:ring-2 hover:ring-[#ff9149]/80") : ""
                    }`}
                  >
                    {isEditorInteractive && (
                      <span
                        className={`absolute top-1.5 right-2 z-20 px-2 py-0.5 rounded-full text-[10px] font-extrabold inline-flex items-center gap-1 shadow transition ${
                          isComboSel ? "bg-[#0d99ff] text-white" : "bg-[#1e1e1e]/90 text-white opacity-0 group-hover:opacity-100"
                        }`}
                      >
                        <Pencil className="w-2.5 h-2.5" /> Edit Combo
                      </span>
                    )}
                    <div className="p-4 flex gap-4 items-center">
                      <div className="relative w-28 h-28 rounded-lg overflow-hidden border shrink-0 group/img">
                        <SmartLink href={`/products/${combo.slug}`} editable={isEditorInteractive} className="block w-full h-full">
                          <SafeImage src={combo.thumbnail} alt={combo.name} className="w-full h-full object-cover" />
                        </SmartLink>
                        <ImageUploadOverlay
                          editable={isEditorInteractive}
                          folder="products"
                          label="Photo"
                          compact
                          onUploaded={(url) => onQuickUpdateProduct?.(combo.id, { thumbnail: url })}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-50 text-[#168755] mb-1">
                          <Package className="w-3 h-3" /> Bundle Pack
                        </span>
                        <InlineText
                          as="div"
                          value={combo.name}
                          editable={isEditorInteractive}
                          onChange={(v) => onQuickUpdateProduct?.(combo.id, { name: v })}
                          className="font-bold text-sm text-[var(--title-color)] line-clamp-2"
                        />
                        <div className="mt-2 flex items-center gap-2 flex-wrap">
                          <span className="text-lg font-extrabold text-[var(--primary-color)]">{formatTaka(combo.price)}</span>
                          {save > 0 && (
                            <span className="text-xs bg-[#bfdb38] text-[#111827] font-bold px-2 py-0.5 rounded-full">
                              Save {formatTaka(save)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="p-3 border-t flex gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          if (editable) {
                            e.stopPropagation();
                            return;
                          }
                          addToCart(combo, 1, "0-0");
                        }}
                        className="flex-1 py-2 rounded-lg text-white text-xs font-bold hover:opacity-95"
                        style={{ backgroundColor: settings.primaryColor }}
                      >
                        <InlineText
                          value={sec.cardButtonText || "Add Combo to Cart"}
                          editable={isEditorInteractive}
                          onChange={(v) => patchSection?.({ cardButtonText: v })}
                        />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      }

      case "JUST_FOR_YOU": {
        const jfyItems =
          sec.productIds && sec.productIds.length > 0
            ? resolveFilteredProducts(sec, catalog.justForYou)
            : catalog.justForYou;
        if (!jfyItems.length && !editable) return null;
        return (
          <div>
            <div className="gb-section-bar flex items-end justify-between">
              <InlineText
                as="h2"
                value={sec.title || "Just For You"}
                editable={isEditorInteractive}
                onChange={(v) => patchSection?.({ title: v })}
                style={hStyle}
                className="gb-section-head text-[18px] sm:text-[20px] font-bold text-[var(--title-color)]"
              />
              <SmartLink
                href={sec.viewAllHref || "/shop"}
                editable={isEditorInteractive}
                className="text-xs sm:text-sm font-semibold text-[var(--primary-color)] hover:underline pb-2"
              >
                <InlineText
                  value={sec.viewAllText || "View All Products →"}
                  editable={isEditorInteractive}
                  onChange={(v) => patchSection?.({ viewAllText: v })}
                />
              </SmartLink>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
              {jfyItems.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  buttonTextOverride={sec.cardButtonText}
                  editorInteractive={isEditorInteractive}
                  isEditorSelected={selectedProductId === p.id}
                  onEditorSelect={(prod) => {
                    onSelectSection?.(sec.id);
                    onSelectProduct?.(prod);
                  }}
                />
              ))}
            </div>
            {hasMoreJustForYou && onLoadMoreJustForYou && !editable && (
              <div className="mt-7 text-center">
                <button
                  type="button"
                  disabled={loadingMoreJustForYou}
                  onClick={onLoadMoreJustForYou}
                  className="px-8 py-2.5 rounded-full text-sm font-bold text-white shadow-sm hover:opacity-95 disabled:opacity-60"
                  style={{ backgroundColor: settings.primaryColor }}
                >
                  {loadingMoreJustForYou ? "Loading..." : "Load More"}
                </button>
              </div>
            )}
          </div>
        );
      }

      case "TESTIMONIALS": {
        const useCustomItems = Array.isArray(sec.items) && sec.items.length > 0;
        if (!useCustomItems && !catalog.testimonials.length && !editable) return null;

        return (
          <div>
            <div className="gb-section-bar flex items-end justify-between">
              <InlineText
                as="h2"
                value={sec.title || "Customer Testimonials"}
                editable={isEditorInteractive}
                onChange={(v) => patchSection?.({ title: v })}
                style={hStyle}
                className="gb-section-head text-[18px] sm:text-[20px] font-bold text-[var(--title-color)]"
              />
            </div>

            {useCustomItems ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {sec.items!.map((it, idx) => (
                  <div
                    key={it.id || idx}
                    className="bg-white border border-[#cccccc] rounded-[16px] p-6 min-h-[210px] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-0.5 text-[#f8b400] mb-3">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={(e) => {
                              if (!isEditorInteractive) return;
                              e.stopPropagation();
                              const next = [...sec.items!];
                              next[idx] = { ...it, rating: star };
                              patchSection?.({ items: next });
                            }}
                            className={isEditorInteractive ? "cursor-pointer hover:scale-110" : "cursor-default"}
                          >
                            <Star className={`w-4 h-4 ${star <= (it.rating || 5) ? "fill-current" : "text-gray-300"}`} />
                          </button>
                        ))}
                      </div>
                      <InlineText
                        as="p"
                        value={it.subtitle}
                        editable={isEditorInteractive}
                        onChange={(v) => {
                          const next = [...sec.items!];
                          next[idx] = { ...it, subtitle: v };
                          patchSection?.({ items: next });
                        }}
                        className="text-[14px] text-[#2a2725] leading-relaxed"
                      />
                    </div>
                    <div className="flex items-center gap-3 mt-4 pt-3 border-t border-gray-100">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden border shrink-0 group/img">
                        <SafeImage src={it.imageUrl} alt={it.title} className="w-full h-full object-cover" />
                        <ImageUploadOverlay
                          editable={isEditorInteractive}
                          folder="avatars"
                          label=""
                          compact
                          onUploaded={(url) => {
                            const next = [...sec.items!];
                            next[idx] = { ...it, imageUrl: url };
                            patchSection?.({ items: next });
                          }}
                        />
                      </div>
                      <div>
                        <InlineText
                          as="div"
                          value={it.title}
                          editable={isEditorInteractive}
                          onChange={(v) => {
                            const next = [...sec.items!];
                            next[idx] = { ...it, title: v };
                            patchSection?.({ items: next });
                          }}
                          className="font-bold text-sm text-[#1e1e1e]"
                        />
                        <InlineText
                          as="div"
                          value={it.authorRole || "Verified Buyer"}
                          editable={isEditorInteractive}
                          onChange={(v) => {
                            const next = [...sec.items!];
                            next[idx] = { ...it, authorRole: v };
                            patchSection?.({ items: next });
                          }}
                          className="text-xs text-gray-500"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {catalog.testimonials.slice(0, sec.limit || 3).map((t) => {
                  const isTestiSel = isEditorInteractive && selectedTestimonialId === t.id;
                  return (
                    <div
                      key={t.id}
                      onClick={(e) => {
                        if (!isEditorInteractive) return;
                        e.stopPropagation();
                        onSelectSection?.(sec.id);
                        onSelectTestimonial?.(t);
                      }}
                      className={`bg-white border border-[#cccccc] rounded-[16px] p-6 min-h-[210px] flex flex-col justify-between transition ${
                        isEditorInteractive
                          ? isTestiSel
                            ? "ring-2 ring-[#0d99ff]"
                            : "hover:ring-1 hover:ring-[#ff9149]"
                          : ""
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-0.5 text-[#f8b400] mb-3">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={(e) => {
                                if (!isEditorInteractive) return;
                                e.stopPropagation();
                                onQuickUpdateTestimonial?.(t.id, { rating: star });
                              }}
                              className={isEditorInteractive ? "cursor-pointer hover:scale-110" : "cursor-default"}
                            >
                              <Star className={`w-4 h-4 ${star <= (t.rating || 5) ? "fill-current" : "text-gray-300"}`} />
                            </button>
                          ))}
                        </div>
                        <InlineText
                          as="p"
                          value={t.quote}
                          editable={isEditorInteractive}
                          onChange={(v) => onQuickUpdateTestimonial?.(t.id, { quote: v })}
                          className="text-[14px] text-[#2a2725] leading-relaxed"
                        />
                      </div>
                      <div className="flex items-center gap-3 mt-4 pt-3 border-t border-gray-100">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden border shrink-0 group/img">
                          <SafeImage src={t.avatar} alt={t.authorName} className="w-12 h-12 object-cover" />
                          <ImageUploadOverlay
                            editable={isEditorInteractive}
                            folder="avatars"
                            label=""
                            compact
                            onUploaded={(url) => onQuickUpdateTestimonial?.(t.id, { avatar: url })}
                          />
                        </div>
                        <div>
                          <InlineText
                            as="div"
                            value={t.authorName}
                            editable={isEditorInteractive}
                            onChange={(v) => onQuickUpdateTestimonial?.(t.id, { authorName: v })}
                            className="font-bold text-sm text-[#1e1e1e]"
                          />
                          <InlineText
                            as="div"
                            value={t.designation}
                            editable={isEditorInteractive}
                            onChange={(v) => onQuickUpdateTestimonial?.(t.id, { designation: v })}
                            className="text-xs text-gray-500"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      }

      case "CONTACT_CTA":
        return (
          <div
            style={{
              backgroundColor: sec.bgColor || "#1e1e1e",
              backgroundImage: sec.bgGradient || undefined,
              color: sec.textColor || "#ffffff",
              borderRadius: radius || "20px",
            }}
            className={`p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${elev || "shadow-md"}`}
          >
            <div className="lg:col-span-7 space-y-2.5">
              {sec.badgeText && (
                <InlineText
                  value={sec.badgeText}
                  editable={isEditorInteractive}
                  onChange={(v) => patchSection?.({ badgeText: v })}
                  className="inline-block px-3 py-1 rounded-full text-[10px] font-extrabold uppercase text-white"
                  style={{ backgroundColor: sec.accentColor || settings.primaryColor }}
                />
              )}
              <InlineText
                as="h2"
                value={sec.title}
                editable={isEditorInteractive}
                onChange={(v) => patchSection?.({ title: v })}
                style={hStyle}
                className="text-xl sm:text-3xl font-extrabold"
              />
              {sec.subtitle && (
                <InlineText
                  as="p"
                  value={sec.subtitle}
                  editable={isEditorInteractive}
                  onChange={(v) => patchSection?.({ subtitle: v })}
                  style={subStyle}
                  className="text-xs sm:text-sm opacity-85"
                />
              )}
              <div className="flex flex-wrap gap-4 pt-2 text-xs opacity-90">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#ff9149]" /> {settings.address}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-[#ff9149]" /> {settings.hotline}
                </span>
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <a
                href={editable ? undefined : `tel:${settings.hotline}`}
                onClick={(e) => editable && e.preventDefault()}
                className="px-5 py-3 rounded-xl bg-white text-[#1e1e1e] font-extrabold text-xs inline-flex items-center gap-2 shadow"
              >
                <Phone className="w-4 h-4 text-[#ff9149]" /> Call {settings.hotline}
              </a>
              <a
                href={editable ? undefined : `https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => editable && e.preventDefault()}
                className="px-5 py-3 rounded-xl bg-[#25D366] text-white font-extrabold text-xs inline-flex items-center gap-2 shadow"
              >
                <MessageCircle className="w-4 h-4" />
                <InlineText
                  value={sec.ctaText || "WhatsApp Order Desk"}
                  editable={isEditorInteractive}
                  onChange={(v) => patchSection?.({ ctaText: v })}
                />
              </a>
            </div>
          </div>
        );

      case "NEWSLETTER_BANNER":
        return (
          <div
            style={{
              backgroundColor: sec.bgColor || "#FFF4EB",
              backgroundImage: sec.bgGradient || undefined,
              color: sec.textColor || "#1e1e1e",
              borderRadius: radius || "20px",
            }}
            className={`border border-[#ff9149]/25 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${elev}`}
          >
            <div className="lg:col-span-7 space-y-2">
              {sec.badgeText && (
                <InlineText
                  value={sec.badgeText}
                  editable={isEditorInteractive}
                  onChange={(v) => patchSection?.({ badgeText: v })}
                  className="inline-block px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase text-white"
                  style={{ backgroundColor: sec.accentColor || settings.primaryColor }}
                />
              )}
              <InlineText
                as="h2"
                value={sec.title}
                editable={isEditorInteractive}
                onChange={(v) => patchSection?.({ title: v })}
                style={hStyle}
                className="text-xl sm:text-2xl font-extrabold"
              />
              {(sec.subtitle || isEditorInteractive) && (
                <InlineText
                  as="p"
                  value={sec.subtitle}
                  editable={isEditorInteractive}
                  onChange={(v) => patchSection?.({ subtitle: v })}
                  style={subStyle}
                  className="text-xs sm:text-sm opacity-80"
                />
              )}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (editable) return;
                if (newsletterValue.trim()) {
                  showToast("Subscribed to Fresh Harvest VIP Alerts!", "success");
                  setNewsletterValue("");
                }
              }}
              className="lg:col-span-5 flex gap-2"
            >
              <input
                type="text"
                value={newsletterValue}
                onChange={(e) => setNewsletterValue(e.target.value)}
                placeholder="Enter Mobile Number or Email..."
                className="flex-1 px-4 py-3 rounded-xl bg-white border border-gray-300 text-xs focus:outline-none focus:border-[#ff9149]"
              />
              <button
                type="submit"
                style={{ backgroundColor: sec.accentColor || settings.primaryColor }}
                className="px-5 py-3 rounded-xl text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow"
              >
                <Send className="w-3.5 h-3.5" />
                <InlineText value={sec.ctaText || "Join Free"} editable={isEditorInteractive} onChange={(v) => patchSection?.({ ctaText: v })} />
              </button>
            </form>
          </div>
        );

      case "SPACER_DIVIDER":
        return (
          <div style={{ height: sec.minHeight || 36 }} className="flex items-center">
            {(sec.borderWidth ?? 1) > 0 && (
              <div
                style={{
                  borderTopWidth: `${sec.borderWidth ?? 1}px`,
                  borderColor: sec.borderColor || "#e5e7eb",
                }}
                className="w-full"
              />
            )}
          </div>
        );

      case "FREEFORM_CANVAS":
        return (
          <InlineFreeformCanvas
            sec={sec}
            editable={isEditorInteractive && selectedSectionId === sec.id}
            viewportMode={viewportMode}
            products={catalog.allProducts.length ? catalog.allProducts : catalog.justForYou}
            selectedElementId={selectedSectionId === sec.id ? selectedElementId : null}
            onSelectElement={onSelectElement}
            onUpdateSection={patchSection}
          />
        );

      case "DESIGN_FRAME": {
        const frames = catalog.designFrames || [];
        const matched = sec.frameSlug ? frames.find((f) => f.slug === sec.frameSlug) : frames[0];
        if (!matched) {
          return editable ? (
            <div className="p-6 rounded-xl border border-dashed text-center text-xs text-gray-500 bg-white">
              Select a saved Design Artboard in the right sidebar.
            </div>
          ) : null;
        }
        return (
          <div style={{ borderRadius: radius || "16px" }} className="overflow-hidden shadow-xs">
            <ResponsiveDesignFrame frame={matched} products={catalog.designProducts || catalog.allProducts} />
          </div>
        );
      }

      default:
        return null;
    }
  };

  if (sections.length === 0 && isEditorInteractive) {
    return (
      <div className="gb-container py-16">
        <div className="border-2 border-dashed border-[#ff9149]/60 bg-white rounded-2xl p-12 text-center space-y-3">
          <div className="text-base font-extrabold text-[#1e1e1e]">This Page Has No Sections Yet</div>
          <p className="text-xs text-gray-500 max-w-md mx-auto">
            Click below to add a Hero Banner, Custom Columns Row, Product Grid, Story Section, FAQ, or Freeform Figma Canvas!
          </p>
          <button
            type="button"
            onClick={() => onOpenAddModal?.(0)}
            className="px-5 py-2.5 rounded-xl bg-[#ff9149] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow"
          >
            <Plus className="w-4 h-4" /> Add First Section
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Floating Gutenberg/Notion Rich Formatting Toolbar for highlighted text */}
      <FloatingFormatToolbar active={isEditorInteractive} />

      {sections.map((sec, idx) => {
        if (!sec.enabled && !isEditorInteractive) return null;
        const responsiveHideClass = !editable
          ? `${sec.hideOnMobile ? "hidden md:block" : ""} ${sec.hideOnTablet ? "md:hidden lg:block" : ""} ${sec.hideOnDesktop ? "lg:hidden" : ""}`
          : "";

        const padTop = sec.paddingTop ?? sec.paddingY ?? 16;
        const padBottom = sec.paddingBottom ?? sec.paddingY ?? 16;
        const widthCls =
          sec.containerWidth === "full"
            ? "w-full px-2 sm:px-4"
            : sec.containerWidth === "narrow"
              ? "gb-container max-w-4xl"
              : "gb-container";

        const isSelected = isEditorInteractive && selectedSectionId === sec.id;

        const body = renderSectionContent(sec);
        if (!body && !isEditorInteractive) return null;

        return (
          <div
            key={sec.id}
            id={sec.anchorId || undefined}
            style={{
              paddingTop: padTop,
              paddingBottom: padBottom,
              marginTop: sec.marginTop || undefined,
              marginBottom: sec.marginBottom || undefined,
              fontFamily: sec.fontFamily || undefined,
              borderTop: sec.borderWidth && sec.type !== "SPACER_DIVIDER" ? `${sec.borderWidth}px solid ${sec.borderColor || "#e5e7eb"}` : undefined,
            }}
            onClick={(e) => {
              if (!isEditorInteractive) return;
              e.stopPropagation();
              onSelectSection?.(sec.id);
              onSelectProduct?.(null);
              onSelectCategory?.(null);
              onSelectBrand?.(null);
              onSelectTestimonial?.(null);
            }}
            className={`${responsiveHideClass} ${sec.customClass || ""} relative transition group/sec ${
              isEditorInteractive ? "cursor-pointer" : ""
            } ${!sec.enabled && isEditorInteractive ? "opacity-45 grayscale" : ""}`}
          >
            {/* Editor Outline + Floating Action Bar */}
            {isEditorInteractive && (
              <>
                <div
                  className={`pointer-events-none absolute inset-x-2 inset-y-1 rounded-2xl border-2 transition z-20 ${
                    isSelected
                      ? "border-[#0d99ff] ring-2 ring-[#0d99ff]/20"
                      : "border-transparent group-hover/sec:border-[#ff9149]/75"
                  }`}
                />

                {/* Top Floating Section Toolbar */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className={`absolute top-2 left-6 z-30 flex items-center gap-1 bg-[#1e1e1e] text-white px-2.5 py-1 rounded-full text-[11px] font-bold shadow-lg transition ${
                    isSelected ? "opacity-100" : "opacity-0 group-hover/sec:opacity-100"
                  }`}
                >
                  <span className="text-[#ff9149] font-extrabold mr-1">{sec.title || sec.type}</span>
                  {!sec.enabled && <span className="px-1.5 py-0.2 rounded bg-rose-500/30 text-rose-200 text-[9px]">HIDDEN</span>}
                  <button
                    type="button"
                    title="Move Section Up"
                    onClick={() => onMoveSection?.(idx, -1)}
                    className="p-1 rounded hover:bg-white/15"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    title="Move Section Down"
                    onClick={() => onMoveSection?.(idx, 1)}
                    className="p-1 rounded hover:bg-white/15"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    title="Duplicate Section"
                    onClick={() => onDuplicateSection?.(idx)}
                    className="p-1 rounded hover:bg-white/15"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    title={sec.enabled ? "Hide Section" : "Show Section"}
                    onClick={() => onUpdateSection?.(sec.id, { enabled: !sec.enabled })}
                    className="p-1 rounded hover:bg-white/15"
                  >
                    {sec.enabled ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5 text-amber-300" />}
                  </button>
                  <button
                    type="button"
                    title="Remove Section"
                    onClick={() => onDeleteSection?.(idx)}
                    className="p-1 rounded hover:bg-rose-500/30 text-rose-300"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Bottom "+ Add Section Below" Gutenberg/Elementor Button */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className={`absolute -bottom-3 left-1/2 -translate-x-1/2 z-30 transition ${
                    isSelected ? "opacity-100" : "opacity-0 group-hover/sec:opacity-100"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenAddModal?.(idx + 1)}
                    className="px-3 py-1 rounded-full bg-[#ff9149] hover:bg-[#e6762e] text-white text-[11px] font-extrabold inline-flex items-center gap-1 shadow-lg"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Section Here
                  </button>
                </div>
              </>
            )}

            <div className={widthCls}>{body}</div>
          </div>
        );
      })}
    </div>
  );
}
