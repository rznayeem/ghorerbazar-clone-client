"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowLeftRight,
  ArrowUp,
  Bold,
  Circle,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  FilePlus2,
  FileText,
  Globe,
  GripVertical,
  Heading2,
  History,
  Home,
  Image as ImageIcon,
  Layers,
  LayoutTemplate,
  List,
  Lock,
  Minus,
  Monitor,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  PanelTop,
  Plus,
  Redo2,
  Rocket,
  RotateCcw,
  Save,
  Send,
  ShoppingBag,
  Sliders,
  Smartphone,
  Sparkles,
  Square,
  Tablet,
  Tag,
  Trash2,
  Type,
  Undo2,
  Unlock,
  Upload,
} from "lucide-react";
import { apiRequest, formatTaka, resolveImageUrl, uploadAdminImage } from "@/lib/api";
import type {
  Banner,
  Brand,
  Category,
  ColumnWidgetItem,
  HomepageSectionConfig,
  PageBlockCardItem,
  Product,
  StoreSettings,
  Testimonial,
} from "@/types/store";
import { useStore } from "@/context/StoreContext";
import SafeImage from "@/components/storefront/SafeImage";
import Header from "@/components/storefront/Header";
import Footer from "@/components/storefront/Footer";
import StorefrontPageRenderer, {
  FALLBACK_HERO_MAIN,
  FALLBACK_HERO_SIDE,
  FALLBACK_MID_BANNER,
  type StorefrontCatalogSnapshot,
} from "@/components/page-builder/StorefrontPageRenderer";
import { layoutColumnWidths } from "@/components/page-builder/CustomColumnsSection";
import {
  GlobalFooterInspector,
  GlobalHeaderInspector,
  HandpickedProductsPicker,
  QuickBrandEditor,
  QuickCategoryEditor,
  QuickProductEditor,
  QuickTestimonialEditor,
} from "@/components/page-builder/StudioEntityInspectors";
import {
  BLOCK_CATEGORIES,
  DEFAULT_HOMEPAGE_VISUAL_SECTIONS,
  FULL_PAGE_TEMPLATES,
  VISUAL_BLOCK_CATALOG,
} from "@/components/page-builder/blockCatalog";
import {
  FONT_STACKS,
  type DesignElement,
  type DesignElementType,
  type DesignFrame,
  defaultElement,
  newElementId,
} from "@/lib/design";
import {
  Badge,
  Button,
  Drawer,
  Field,
  Modal,
  SegmentedControl,
  Toggle,
  inputClass,
  useConfirm,
} from "@/components/admin/ui";

interface CmsPageRecord {
  id: number;
  title: string;
  slug: string;
  groupName: string;
  content: string;
  sections?: HomepageSectionConfig[] | null;
  metaDesc?: string | null;
  isActive: boolean;
}

interface LandingPageRecord {
  id: number;
  title: string;
  slug: string;
  subtitle?: string | null;
  heroImage?: string | null;
  productId?: number | null;
  blocks: { id: string; type: string; heading: string; items: unknown[] }[];
  themeColor: string;
  isPublished: boolean;
  views: number;
  conversions: number;
}

interface PageSnapshotRecord {
  id: number;
  name: string;
  sections: HomepageSectionConfig[];
  theme: Record<string, unknown>;
  createdBy?: string | null;
  createdAt: string;
}

const COLOR_SWATCHES = [
  "#ffffff",
  "#FDF6EE",
  "#FFF4EB",
  "#FFD9BD",
  "#1e1e1e",
  "#2a2725",
  "#ff9149",
  "#168755",
  "#0f172a",
  "#fef3c7",
];

const GRADIENT_PRESETS: { label: string; value: string }[] = [
  { label: "None", value: "" },
  { label: "Adi Swad Obsidian", value: "linear-gradient(135deg, #1e1e1e 0%, #2d2b29 100%)" },
  { label: "Adi Swad Saffron", value: "linear-gradient(135deg, #ff9149 0%, #e6762e 100%)" },
  { label: "Warm Honey Cream", value: "linear-gradient(135deg, #FFF4EB 0%, #FFD9BD 100%)" },
  { label: "Midnight Luxury", value: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)" },
  { label: "Soft Meadow", value: "linear-gradient(135deg, #ecfdf5 0%, #fef3c7 100%)" },
];

const STOCK_MEDIA_LIBRARY = [
  { label: "Adi Swad Mustard Oil & Ghee Hero", url: "/media/banners/adi-swad-hero-organic-1000x400.png" },
  { label: "Adi Swad Raw Natural Honey Hero", url: "/media/banners/adi-swad-hero-honey-1000x400.png" },
  { label: "Adi Swad Heritage Pantry Hero", url: "/media/banners/adi-swad-hero-main-1000x400.jpg" },
  { label: "Adi Swad Family Kitchen Combo", url: "/media/banners/adi-swad-side-promo-500x410.jpg" },
  { label: "Adi Swad Heritage Story Banner", url: "/media/banners/adi-swad-mid-showcase.jpg" },
  { label: "Adi Swad Logo (আদি স্বাদ)", url: "/media/logos/adi-swad-logo.png" },
  { label: "Adi Swad Dark-Surface Badge Logo", url: "/media/logos/adi-swad-logo-dark.png" },
  { label: "Mustard Oil Jar", url: "/media/products/vkVdH1767248022.jpg" },
  { label: "Gawa Ghee Jar", url: "/media/products/YPsni1793513651-light-1000x1000.jpg" },
];

const THEME_PRESETS = [
  {
    name: "Adi Swad Official (আদি স্বাদ)",
    primary: "#ff9149",
    secondary: "#1e1e1e",
    canvas: "#FDF6EE",
    headerStyle: "style-7",
    cardStyle: "style-6",
    footerStyle: "style-1",
  },
  {
    name: "Ramadan Royal Gold",
    primary: "#d97706",
    secondary: "#1e1e1e",
    canvas: "#fffbeb",
    headerStyle: "style-7",
    cardStyle: "style-4",
    footerStyle: "style-1",
  },
  {
    name: "Clean Modern Organic",
    primary: "#15803d",
    secondary: "#1e1e1e",
    canvas: "#ffffff",
    headerStyle: "style-5",
    cardStyle: "style-4",
    footerStyle: "style-3",
  },
];

export default function AdminVisualPageBuilder() {
  const { settings: ctxSettings, bootstrap, refreshBootstrap, showToast } = useStore();
  const confirm = useConfirm();

  // Active target: "home" | "page:<id>" | "campaigns"
  const [activeTarget, setActiveTarget] = useState<string>("home");
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [customerPreview, setCustomerPreview] = useState(false);
  const [leftOpen, setLeftOpen] = useState(true);
  const [inspectorTab, setInspectorTab] = useState<"content" | "style" | "theme">("content");

  // Chrome selection ("header" | "footer" | null) so clicking Header or Footer edits EVERYTHING inside them!
  const [selectedChrome, setSelectedChrome] = useState<"header" | "footer" | null>(null);

  // Storefront live data so the editor renders 100% identically to the live website
  const [settings, setSettings] = useState<StoreSettings>(ctxSettings);
  const [homeSectionsData, setHomeSectionsData] = useState<{
    topSelling: Product[];
    allNaturalHoney: Product[];
    premiumDates: Product[];
    cookingEssentials: Product[];
    organicCertified: Product[];
    comboDeals: Product[];
    justForYou: Product[];
  }>({
    topSelling: [],
    allNaturalHoney: [],
    premiumDates: [],
    cookingEssentials: [],
    organicCertified: [],
    comboDeals: [],
    justForYou: [],
  });
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [cmsPages, setCmsPages] = useState<CmsPageRecord[]>([]);
  const [designFrames, setDesignFrames] = useState<DesignFrame[]>([]);
  const [snapshots, setSnapshots] = useState<PageSnapshotRecord[]>([]);
  const [snapshotName, setSnapshotName] = useState("");

  // Working sections for whichever page ("home" or "page:<id>") is open
  const [sections, setSections] = useState<HomepageSectionConfig[]>(
    ctxSettings.homepageSections?.length ? ctxSettings.homepageSections : DEFAULT_HOMEPAGE_VISUAL_SECTIONS
  );
  const [pageMeta, setPageMeta] = useState<{ title: string; slug: string; groupName: string; metaDesc: string; isActive: boolean }>({
    title: "Home Page",
    slug: "",
    groupName: "Information",
    metaDesc: "",
    isActive: true,
  });

  // Granular Selection States (Section, Freeform Element, Column Widget, Product, Category, Brand, Testimonial)
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedCanvasElId, setSelectedCanvasElId] = useState<string | null>(null);
  const [selectedWidgetRef, setSelectedWidgetRef] = useState<{ colId: string; widgetId: string } | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null);

  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  // Undo / Redo history
  const [past, setPast] = useState<HomepageSectionConfig[][]>([]);
  const [future, setFuture] = useState<HomepageSectionConfig[][]>([]);

  // Add Section Modal ("+ Add Section" / "+ Add Section Here")
  const [addModalAt, setAddModalAt] = useState<number | null>(null);
  const [addCatFilter, setAddCatFilter] = useState<string>("all");

  // Media Picker Modal
  const [mediaPickerCallback, setMediaPickerCallback] = useState<((url: string) => void) | null>(null);

  // Create New Page Modal
  const [newPageOpen, setNewPageOpen] = useState(false);
  const [newPageForm, setNewPageForm] = useState({
    title: "",
    slug: "",
    groupName: "Information",
    metaDesc: "",
    templateId: "seasonal-sale",
  });

  // Ad Campaign Funnels state
  const [campaigns, setCampaigns] = useState<LandingPageRecord[]>([]);
  const [newCampaignOpen, setNewCampaignOpen] = useState(false);
  const [newCampaign, setNewCampaign] = useState({
    title: "",
    slug: "",
    subtitle: "",
    heroImage: "/media/banners/y7Wvj1794204237-light-1000x400.png",
    productId: "",
    themeColor: "#ff9149",
    benefitsText: "100% Lab-Tested Organic Purity\nFast 64-District Cash on Delivery\n7-Day Happy Return Guarantee",
  });

  const clearSubSelections = () => {
    setSelectedCanvasElId(null);
    setSelectedWidgetRef(null);
    setSelectedProduct(null);
    setSelectedCategory(null);
    setSelectedBrand(null);
    setSelectedTestimonial(null);
  };

  const loadStudio = useCallback(async () => {
    try {
      const [sRes, homeRes, pRes, cRes, bRes, tRes, cmsRes, lpRes, snapRes, dfRes] = await Promise.all([
        apiRequest<{ success: boolean; settings: StoreSettings }>("/api/admin/settings"),
        apiRequest<{
          success: boolean;
          sections: {
            topSelling: Product[];
            allNaturalHoney: Product[];
            premiumDates: Product[];
            cookingEssentials: Product[];
            organicCertified: Product[];
            comboDeals: Product[];
            justForYou: Product[];
          };
          testimonials: Testimonial[];
        }>("/api/storefront/home"),
        apiRequest<{ success: boolean; products: Product[] }>("/api/admin/products"),
        apiRequest<{ success: boolean; categories: Category[] }>("/api/admin/categories"),
        apiRequest<{ success: boolean; brands: Brand[] }>("/api/admin/brands"),
        apiRequest<{ success: boolean; testimonials: Testimonial[] }>("/api/admin/testimonials").catch(() => ({
          testimonials: [],
        })),
        apiRequest<{ success: boolean; pages: CmsPageRecord[] }>("/api/admin/cms/pages"),
        apiRequest<{ success: boolean; pages: LandingPageRecord[] }>("/api/admin/landing-pages"),
        apiRequest<{ success: boolean; snapshots: PageSnapshotRecord[] }>("/api/admin/page-snapshots").catch(() => ({
          snapshots: [],
        })),
        apiRequest<{ success: boolean; frames: DesignFrame[] }>("/api/admin/design-frames").catch(() => ({
          frames: [],
        })),
      ]);

      setSettings(sRes.settings);
      setHomeSectionsData(homeRes.sections);
      setTestimonials(tRes.testimonials?.length ? tRes.testimonials : homeRes.testimonials || []);
      setProducts(pRes.products || []);
      setCategories(cRes.categories || []);
      setBrands(bRes.brands || []);
      setCmsPages(cmsRes.pages || []);
      setCampaigns(lpRes.pages || []);
      setSnapshots(snapRes.snapshots || []);
      setDesignFrames(
        (dfRes.frames || []).map((f) => ({ ...f, elements: Array.isArray(f.elements) ? f.elements : [] }))
      );

      if (activeTarget === "home") {
        const hs = sRes.settings.homepageSections?.length
          ? sRes.settings.homepageSections
          : DEFAULT_HOMEPAGE_VISUAL_SECTIONS;
        setSections(hs);
        setSelectedId((cur) => cur || hs[0]?.id || null);
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to load visual page builder", "error");
    }
  }, [activeTarget, showToast]);

  useEffect(() => {
    loadStudio();
  }, [loadStudio]);

  const selectTargetPage = (target: string, pagesPool = cmsPages) => {
    setActiveTarget(target);
    setPast([]);
    setFuture([]);
    setSelectedChrome(null);
    clearSubSelections();

    if (target === "home") {
      const hs = settings.homepageSections?.length ? settings.homepageSections : DEFAULT_HOMEPAGE_VISUAL_SECTIONS;
      setSections(hs);
      setSelectedId(hs[0]?.id || null);
      setPageMeta({ title: "Home Page", slug: "", groupName: "Information", metaDesc: "", isActive: true });
      return;
    }

    if (target.startsWith("page:")) {
      const pageId = Number(target.slice(5));
      const found = pagesPool.find((p) => p.id === pageId);
      if (!found) return;
      const initialSections: HomepageSectionConfig[] =
        Array.isArray(found.sections) && found.sections.length > 0
          ? found.sections
          : [
              {
                id: `doc-${found.id}`,
                type: "RICH_TEXT",
                title: found.title,
                htmlContent: found.content || `<p>Welcome to ${found.title}.</p>`,
                bgColor: "#ffffff",
                textColor: "#1e1e1e",
                containerWidth: "narrow",
                borderRadius: 18,
                enabled: true,
              },
            ];
      setSections(initialSections);
      setSelectedId(initialSections[0]?.id || null);
      setPageMeta({
        title: found.title,
        slug: found.slug,
        groupName: found.groupName || "Information",
        metaDesc: found.metaDesc || "",
        isActive: found.isActive,
      });
    }
  };

  const commitSections = useCallback((next: HomepageSectionConfig[]) => {
    setSections((cur) => {
      setPast((p) => [...p.slice(-25), cur]);
      setFuture([]);
      return next;
    });
  }, []);

  const undo = useCallback(() => {
    setPast((p) => {
      if (!p.length) return p;
      const prev = p[p.length - 1];
      setFuture((f) => [sections, ...f]);
      setSections(prev);
      return p.slice(0, -1);
    });
  }, [sections]);

  const redo = useCallback(() => {
    setFuture((f) => {
      if (!f.length) return f;
      const [next, ...rest] = f;
      setPast((p) => [...p, sections]);
      setSections(next);
      return rest;
    });
  }, [sections]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !e.shiftKey) {
        e.preventDefault();
        undo();
      } else if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === "y" || (e.shiftKey && e.key.toLowerCase() === "z"))) {
        e.preventDefault();
        redo();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [redo, undo]);

  const selectedIdx = sections.findIndex((s) => s.id === selectedId);
  const selectedSection = selectedIdx >= 0 ? sections[selectedIdx] : null;

  const updateSectionById = useCallback(
    (id: string, patch: Partial<HomepageSectionConfig>) => {
      commitSections(sections.map((s) => (s.id === id ? { ...s, ...patch } : s)));
    },
    [commitSections, sections]
  );

  const updateSelected = (patch: Partial<HomepageSectionConfig>) => {
    if (!selectedSection) return;
    updateSectionById(selectedSection.id, patch);
  };

  const moveSection = (idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= sections.length) return;
    const copy = [...sections];
    const [moved] = copy.splice(idx, 1);
    copy.splice(nextIdx, 0, moved);
    commitSections(copy);
  };

  const duplicateSection = (idx: number) => {
    const src = sections[idx];
    const clone: HomepageSectionConfig = {
      ...JSON.parse(JSON.stringify(src)),
      id: `${src.id}-copy-${Date.now().toString(36).slice(-3)}`,
      title: `${src.title} (Copy)`,
    };
    const next = [...sections.slice(0, idx + 1), clone, ...sections.slice(idx + 1)];
    commitSections(next);
    setSelectedChrome(null);
    setSelectedId(clone.id);
  };

  const deleteSection = async (idx: number) => {
    const target = sections[idx];
    if (
      !(await confirm({
        title: `Remove "${target.title || target.type}" from this page?`,
        description: "You can always press Undo (Ctrl+Z) before publishing.",
        confirmText: "Remove Section",
        tone: "danger",
      }))
    ) {
      return;
    }
    const next = sections.filter((_, i) => i !== idx);
    commitSections(next);
    if (selectedId === target.id) setSelectedId(next[Math.max(0, idx - 1)]?.id || null);
  };

  const insertBlock = (factory: () => HomepageSectionConfig, atIndex?: number) => {
    const block = factory();
    const pos = typeof atIndex === "number" ? atIndex : selectedIdx >= 0 ? selectedIdx + 1 : sections.length;
    const next = [...sections.slice(0, pos), block, ...sections.slice(pos)];
    commitSections(next);
    setSelectedChrome(null);
    clearSubSelections();
    setSelectedId(block.id);
    setInspectorTab("content");
    setAddModalAt(null);
    showToast(`Added "${block.title}" to page`, "success");
  };

  /* ==================== LIVE INLINE DB SYNC HANDLERS ==================== */
  const syncUpdatedProductInMemory = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? { ...p, ...updated } : p)));
    setHomeSectionsData((prev) => {
      const replaceList = (arr: Product[]) => arr.map((p) => (p.id === updated.id ? { ...p, ...updated } : p));
      return {
        topSelling: replaceList(prev.topSelling),
        allNaturalHoney: replaceList(prev.allNaturalHoney),
        premiumDates: replaceList(prev.premiumDates),
        cookingEssentials: replaceList(prev.cookingEssentials),
        organicCertified: replaceList(prev.organicCertified),
        comboDeals: replaceList(prev.comboDeals),
        justForYou: replaceList(prev.justForYou),
      };
    });
    setSelectedProduct((cur) => (cur?.id === updated.id ? { ...cur, ...updated } : cur));
  };

  const handleQuickUpdateProduct = async (id: number, patch: Partial<Product>) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
    const res = await apiRequest<{ success: boolean; product: Product }>(`/api/admin/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(patch),
    });
    syncUpdatedProductInMemory(res.product);
    showToast("Product updated live!", "success");
  };

  const handleQuickUpdateCategory = async (id: number, patch: Partial<Category>) => {
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
    const res = await apiRequest<{ success: boolean; category: Category }>(`/api/admin/categories/${id}`, {
      method: "PUT",
      body: JSON.stringify(patch),
    });
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...res.category } : c)));
    setSelectedCategory((cur) => (cur?.id === id ? { ...cur, ...res.category } : cur));
    await refreshBootstrap();
    showToast("Category updated live!", "success");
  };

  const handleQuickUpdateBrand = async (id: number, patch: Partial<Brand>) => {
    setBrands((prev) => prev.map((b) => (b.id === id ? { ...b, ...patch } : b)));
    const res = await apiRequest<{ success: boolean; brand: Brand }>(`/api/admin/brands/${id}`, {
      method: "PUT",
      body: JSON.stringify(patch),
    });
    setBrands((prev) => prev.map((b) => (b.id === id ? { ...b, ...res.brand } : b)));
    setSelectedBrand((cur) => (cur?.id === id ? { ...cur, ...res.brand } : cur));
    await refreshBootstrap();
    showToast("Brand updated live!", "success");
  };

  const handleQuickUpdateTestimonial = async (id: number, patch: Partial<Testimonial>) => {
    setTestimonials((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
    const res = await apiRequest<{ success: boolean; testimonial: Testimonial }>(`/api/admin/testimonials/${id}`, {
      method: "PUT",
      body: JSON.stringify(patch),
    });
    setTestimonials((prev) => prev.map((t) => (t.id === id ? res.testimonial : t)));
    setSelectedTestimonial((cur) => (cur?.id === id ? res.testimonial : cur));
    showToast("Customer review updated live!", "success");
  };

  // Publish either Home Page OR active Custom Storefront Page (+ Global Header/Footer/Theme)!
  const handlePublish = async () => {
    setSaving(true);
    try {
      if (activeTarget === "home") {
        const res = await apiRequest<{ success: boolean; settings: StoreSettings }>("/api/admin/settings", {
          method: "PUT",
          body: JSON.stringify({ ...settings, homepageSections: sections }),
        });
        setSettings(res.settings);
        await refreshBootstrap();
        showToast("Home Page, Header, Footer & Theme published live!", "success");
      } else if (activeTarget.startsWith("page:")) {
        const pageId = Number(activeTarget.slice(5));
        const fallbackHtml = sections
          .map((s) => s.htmlContent || `<h2>${s.title || ""}</h2><p>${s.subtitle || ""}</p>`)
          .join("\n");
        const [, pRes] = await Promise.all([
          apiRequest("/api/admin/settings", { method: "PUT", body: JSON.stringify(settings) }),
          apiRequest<{ success: boolean; page: CmsPageRecord }>(`/api/admin/cms/pages/${pageId}`, {
            method: "PUT",
            body: JSON.stringify({
              title: pageMeta.title,
              slug: pageMeta.slug,
              groupName: pageMeta.groupName,
              metaDesc: pageMeta.metaDesc || null,
              isActive: pageMeta.isActive,
              sections,
              content: fallbackHtml || `<p>${pageMeta.title}</p>`,
            }),
          }),
        ]);
        setCmsPages((prev) => prev.map((x) => (x.id === pageId ? pRes.page : x)));
        await refreshBootstrap();
        showToast(`Page "/page/${pRes.page.slug}" & Global Theme published live!`, "success");
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to publish page", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleCreateNewPage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const cleanSlug =
      (newPageForm.slug || newPageForm.title)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || `page-${Date.now().toString(36)}`;
    const tpl = FULL_PAGE_TEMPLATES.find((t) => t.id === newPageForm.templateId) || FULL_PAGE_TEMPLATES[0];
    const tplSections = tpl.makeSections();
    if (tplSections[0]) tplSections[0].title = newPageForm.title;

    try {
      const res = await apiRequest<{ success: boolean; page: CmsPageRecord }>("/api/admin/cms/pages", {
        method: "POST",
        body: JSON.stringify({
          title: newPageForm.title.trim(),
          slug: cleanSlug,
          groupName: newPageForm.groupName,
          metaDesc: newPageForm.metaDesc || null,
          isActive: true,
          content: `<p>${newPageForm.title}</p>`,
          sections: tplSections,
        }),
      });
      const nextPages = [...cmsPages, res.page];
      setCmsPages(nextPages);
      setNewPageOpen(false);
      setNewPageForm({ title: "", slug: "", groupName: "Information", metaDesc: "", templateId: "seasonal-sale" });
      await refreshBootstrap();
      selectTargetPage(`page:${res.page.id}`, nextPages);
      showToast(`Created "/page/${res.page.slug}" — customize it right on the live canvas!`, "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Could not create page (check if slug already exists)", "error");
    }
  };

  const handleDeleteCurrentPage = async () => {
    if (!activeTarget.startsWith("page:")) return;
    const pageId = Number(activeTarget.slice(5));
    if (
      !(await confirm({
        title: `Permanently delete "/page/${pageMeta.slug}"?`,
        description: "This removes the page from your website and footer links.",
        confirmText: "Delete Page",
        tone: "danger",
      }))
    ) {
      return;
    }
    await apiRequest(`/api/admin/cms/pages/${pageId}`, { method: "DELETE" });
    const remaining = cmsPages.filter((p) => p.id !== pageId);
    setCmsPages(remaining);
    await refreshBootstrap();
    selectTargetPage("home", remaining);
    showToast("Page deleted", "info");
  };

  const handleSaveSnapshot = async () => {
    const label = snapshotName.trim() || `${activeTarget === "home" ? "Home" : pageMeta.title} • ${new Date().toLocaleTimeString()}`;
    await apiRequest("/api/admin/page-snapshots", {
      method: "POST",
      body: JSON.stringify({
        name: label,
        sections,
        theme: {
          primaryColor: settings.primaryColor,
          secondaryColor: settings.secondaryColor,
          canvasColor: settings.canvasColor,
          headerStyle: settings.headerStyle,
          cardStyle: settings.cardStyle,
          footerStyle: settings.footerStyle,
        },
      }),
    });
    setSnapshotName("");
    showToast(`Saved backup "${label}"`, "success");
    loadStudio();
  };

  const handleCreateCampaign = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const benefits = newCampaign.benefitsText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    await apiRequest("/api/admin/landing-pages", {
      method: "POST",
      body: JSON.stringify({
        title: newCampaign.title,
        slug: newCampaign.slug || newCampaign.title,
        subtitle: newCampaign.subtitle,
        heroImage: newCampaign.heroImage,
        productId: newCampaign.productId ? Number(newCampaign.productId) : null,
        themeColor: newCampaign.themeColor,
        isPublished: true,
        blocks: [{ id: "b1", type: "BENEFITS", heading: "Why Choose This Offer", items: benefits }],
      }),
    });
    showToast("Ad Funnel published!", "success");
    setNewCampaignOpen(false);
    loadStudio();
  };

  // Catalog snapshot fed to StorefrontPageRenderer — uses live local categories & brands so edits reflect instantaneously!
  const catalogSnapshot: StorefrontCatalogSnapshot = useMemo(
    () => ({
      topSelling: homeSectionsData.topSelling.length ? homeSectionsData.topSelling : products.slice(0, 4),
      allNaturalHoney: homeSectionsData.allNaturalHoney,
      premiumDates: homeSectionsData.premiumDates,
      cookingEssentials: homeSectionsData.cookingEssentials,
      organicCertified: homeSectionsData.organicCertified,
      comboDeals: homeSectionsData.comboDeals,
      justForYou: homeSectionsData.justForYou.length ? homeSectionsData.justForYou : products.slice(0, 10),
      allProducts: products,
      testimonials,
      featuredCategories: categories.filter((c) => c.isActive && c.isFeatured).length
        ? categories.filter((c) => c.isActive && c.isFeatured)
        : bootstrap?.featuredCategories || categories,
      brands: brands.filter((b) => b.isActive).length ? brands.filter((b) => b.isActive) : bootstrap?.brands || [],
      heroMain: (bootstrap?.banners.heroMain?.length ? bootstrap.banners.heroMain : FALLBACK_HERO_MAIN) as Banner[],
      heroSide: bootstrap?.banners.heroSide?.[0] || FALLBACK_HERO_SIDE,
      midBanner: bootstrap?.banners.midFull?.[0] || FALLBACK_MID_BANNER,
      designFrames,
    }),
    [bootstrap, brands, categories, designFrames, homeSectionsData, products, testimonials]
  );

  const navCategoriesLive = useMemo(() => {
    const roots = categories.filter((c) => !c.parentId && c.isActive && c.showInNav);
    if (!roots.length) return bootstrap?.navCategories;
    return roots.map((r) => ({
      ...r,
      children: categories.filter((ch) => ch.parentId === r.id && ch.isActive),
    }));
  }, [bootstrap?.navCategories, categories]);

  const quickLinks = useMemo(
    () => [
      { label: "All Products (/shop)", url: "/shop" },
      { label: "Special Offers (/offered/product)", url: "/offered/product" },
      { label: "Combo Deals (/shop?flag=combo)", url: "/shop?flag=combo" },
      { label: "Best Sellers (/shop?flag=best-selling)", url: "/shop?flag=best-selling" },
      { label: "All Brands (/all-brands)", url: "/all-brands" },
      { label: "FAQ Page (/faq)", url: "/faq" },
      ...categories.filter((c) => !c.parentId).map((c) => ({ label: `Category: ${c.name}`, url: `/collections/${c.slug}` })),
      ...cmsPages.slice(0, 10).map((p) => ({ label: `Page: ${p.title}`, url: `/page/${p.slug}` })),
    ],
    [categories, cmsPages]
  );

  // Freeform Canvas Element helper
  const canvasElements: DesignElement[] = useMemo(
    () =>
      selectedSection?.type === "FREEFORM_CANVAS" && Array.isArray(selectedSection.freeformElements)
        ? (selectedSection.freeformElements as unknown as DesignElement[])
        : [],
    [selectedSection]
  );
  const selectedCanvasElement = canvasElements.find((e) => e.id === selectedCanvasElId) || null;

  const addCanvasElement = (type: DesignElementType) => {
    if (!selectedSection) return;
    const defaults: Record<DesignElementType, { w: number; h: number }> = {
      text: { w: 340, h: 64 },
      button: { w: 200, h: 50 },
      badge: { w: 160, h: 32 },
      rect: { w: 240, h: 150 },
      ellipse: { w: 180, h: 180 },
      line: { w: 260, h: 4 },
      image: { w: 300, h: 220 },
      product: { w: 230, h: 320 },
    };
    const d = defaults[type];
    const el = defaultElement(type, { x: 80 + canvasElements.length * 16, y: 60 + canvasElements.length * 14, w: d.w, h: d.h });
    if (type === "product" && products[0]) el.productId = products[0].id;
    const next = [...canvasElements, el];
    updateSelected({ freeformElements: next as unknown as Record<string, unknown>[] });
    setSelectedCanvasElId(el.id);
  };

  const updateCanvasElement = (patch: Partial<DesignElement>) => {
    if (!selectedCanvasElement) return;
    const next = canvasElements.map((e) => (e.id === selectedCanvasElement.id ? { ...e, ...patch } : e));
    updateSelected({ freeformElements: next as unknown as Record<string, unknown>[] });
  };

  const reorderCanvasElement = (id: string, dir: "front" | "back" | "up" | "down") => {
    const idx = canvasElements.findIndex((e) => e.id === id);
    if (idx < 0) return;
    const copy = [...canvasElements];
    const [el] = copy.splice(idx, 1);
    if (dir === "front") copy.push(el);
    else if (dir === "back") copy.unshift(el);
    else if (dir === "up") copy.splice(Math.min(copy.length, idx + 1), 0, el);
    else copy.splice(Math.max(0, idx - 1), 0, el);
    updateSelected({ freeformElements: copy as unknown as Record<string, unknown>[] });
  };

  // Custom Column Selected Widget helper
  const selectedColumnWidgetInfo = useMemo(() => {
    if (selectedSection?.type !== "CUSTOM_COLUMNS" || !selectedWidgetRef) return null;
    const widths = layoutColumnWidths(selectedSection.columnLayout);
    const slots = widths.map((w, idx) => selectedSection.columnSlots?.[idx] || { id: `col-${idx + 1}`, widthPct: w, widgets: [] });
    const colIdx = slots.findIndex((c) => c.id === selectedWidgetRef.colId);
    if (colIdx < 0) return null;
    const wIdx = slots[colIdx].widgets.findIndex((w) => w.id === selectedWidgetRef.widgetId);
    if (wIdx < 0) return null;
    return { slots, colIdx, wIdx, col: slots[colIdx], widget: slots[colIdx].widgets[wIdx] };
  }, [selectedSection, selectedWidgetRef]);

  const updateSelectedColumnWidget = (patch: Partial<ColumnWidgetItem>) => {
    if (!selectedColumnWidgetInfo) return;
    const { slots, colIdx, wIdx } = selectedColumnWidgetInfo;
    const nextSlots = slots.map((c, ci) =>
      ci !== colIdx ? c : { ...c, widgets: c.widgets.map((w, wi) => (wi === wIdx ? { ...w, ...patch } : w)) }
    );
    updateSelected({ columnSlots: nextSlots });
  };

  const liveUrl = activeTarget === "home" ? "/" : activeTarget.startsWith("page:") ? `/page/${pageMeta.slug}` : "/";
  const frameWidthClass =
    viewport === "mobile" ? "max-w-[390px]" : viewport === "tablet" ? "max-w-[768px]" : "w-full";

  return (
    <div className="space-y-3">
      {/* ==================== TOP STUDIO BAR ==================== */}
      <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setLeftOpen((v) => !v)}
            title={leftOpen ? "Hide Navigator" : "Show Navigator"}
            className="p-2 rounded-lg border border-gray-200 hover:border-[#ff9149] text-gray-600"
          >
            {leftOpen ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
          </button>

          <div className="flex items-center gap-1.5 bg-[#FDF6EE] border border-gray-300 rounded-xl px-2.5 py-1.5">
            {activeTarget === "home" ? (
              <Home className="w-4 h-4 text-[#ff9149]" />
            ) : activeTarget === "campaigns" ? (
              <Rocket className="w-4 h-4 text-[#ff9149]" />
            ) : (
              <FileText className="w-4 h-4 text-[#ff9149]" />
            )}
            <span className="text-[11px] font-bold text-gray-500">Editing:</span>
            <select
              value={activeTarget}
              onChange={(e) => selectTargetPage(e.target.value)}
              className="bg-transparent text-xs font-extrabold text-[#1e1e1e] focus:outline-none pr-2 cursor-pointer"
            >
              <option value="home">🏠 Home Page (/)</option>
              <optgroup label="Storefront Pages (/page/...)">
                {cmsPages.map((p) => (
                  <option key={p.id} value={`page:${p.id}`}>
                    📄 {p.title} (/page/{p.slug})
                  </option>
                ))}
              </optgroup>
              <optgroup label="Marketing Funnels">
                <option value="campaigns">🚀 1-Step Ad Funnels ({campaigns.length})</option>
              </optgroup>
            </select>
          </div>

          <Button variant="dark" size="sm" icon={FilePlus2} onClick={() => setNewPageOpen(true)}>
            + New Page
          </Button>
          {activeTarget !== "campaigns" && (
            <Button variant="secondary" size="sm" icon={Plus} onClick={() => setAddModalAt(sections.length)}>
              Add Section
            </Button>
          )}
        </div>

        {/* Center: Device Switcher + Customer Preview + Undo/Redo */}
        {activeTarget !== "campaigns" && (
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-gray-100 rounded-xl p-1 gap-0.5">
              {(
                [
                  ["desktop", Monitor, "Desktop"],
                  ["tablet", Tablet, "Tablet"],
                  ["mobile", Smartphone, "Mobile"],
                ] as const
              ).map(([vp, Icon, label]) => (
                <button
                  key={vp}
                  type="button"
                  onClick={() => setViewport(vp)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 transition ${
                    viewport === vp ? "bg-white text-[#ff9149] shadow-xs" : "text-gray-500 hover:text-[#1e1e1e]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setCustomerPreview((p) => !p)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition ${
                customerPreview
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "bg-white text-gray-700 border-gray-300 hover:border-[#ff9149]"
              }`}
            >
              <Eye className="w-3.5 h-3.5" /> {customerPreview ? "Exit Preview" : "Customer View"}
            </button>

            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={!past.length}
                onClick={undo}
                title="Undo (Ctrl+Z)"
                className="p-1.5 rounded-lg border bg-white text-gray-700 disabled:opacity-35 hover:bg-gray-50"
              >
                <Undo2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={!future.length}
                onClick={redo}
                title="Redo (Ctrl+Y)"
                className="p-1.5 rounded-lg border bg-white text-gray-700 disabled:opacity-35 hover:bg-gray-50"
              >
                <Redo2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Right: Open Live Site + Publish */}
        <div className="flex items-center gap-2">
          <a
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
            className="px-3 py-2 rounded-lg border border-gray-300 bg-white text-xs font-bold text-[#1e1e1e] hover:border-[#ff9149] inline-flex items-center gap-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#ff9149]" /> View Live
          </a>
          {activeTarget !== "campaigns" && (
            <Button variant="primary" icon={Save} disabled={saving} onClick={handlePublish}>
              {saving ? "Publishing..." : "Publish Changes"}
            </Button>
          )}
        </div>
      </div>

      {/* ==================== HELPFUL TIP STRIP ==================== */}
      {activeTarget !== "campaigns" && !customerPreview && (
        <div className="bg-[#FFF4EB] border border-[#ff9149]/30 rounded-xl px-4 py-2 text-xs text-[#1e1e1e] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#ff9149] shrink-0" />
            <span>
              <strong>Everything is Editable:</strong> Click Header, Footer, any Heading/Text (select words for Bold/Color/Link toolbar), any Product Card, Category, Brand, Testimonial, or Column Widget to edit right on the page!
            </span>
          </div>
          <Badge tone="orange">{sections.filter((s) => s.enabled).length} Live Sections</Badge>
        </div>
      )}

      {/* ==================== AD CAMPAIGN FUNNELS VIEW ==================== */}
      {activeTarget === "campaigns" ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2 bg-white border rounded-2xl p-4">
            <div>
              <h2 className="text-sm font-extrabold text-[#1e1e1e]">1-Step COD Ad Landing Pages (`/campaign/[slug]`)</h2>
              <p className="text-xs text-gray-500">
                Dedicated single-product Facebook / YouTube ad funnels with embedded 1-step Cash on Delivery checkout.
              </p>
            </div>
            <Button variant="primary" icon={Plus} onClick={() => setNewCampaignOpen(true)}>
              Create Ad Funnel
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {campaigns.map((lp) => {
              const cvr = lp.views > 0 ? ((lp.conversions / lp.views) * 100).toFixed(1) : "0.0";
              return (
                <div key={lp.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col shadow-xs">
                  <div className="h-36 bg-gray-100 relative overflow-hidden">
                    <SafeImage src={lp.heroImage} alt={lp.title} className="w-full h-full object-cover" />
                    <div className="absolute top-2.5 right-2.5">
                      <Badge tone={lp.isPublished ? "green" : "gray"} dot>
                        {lp.isPublished ? "PUBLISHED" : "DRAFT"}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-4 space-y-3">
                    <div>
                      <div className="font-extrabold text-sm text-[#1e1e1e]">{lp.title}</div>
                      <div className="font-mono text-[11px] text-[#ff9149]">/campaign/{lp.slug}</div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="bg-gray-50 rounded-lg p-2">
                        <div className="text-[10px] text-gray-500">Views</div>
                        <div className="font-extrabold text-sm">{lp.views}</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-2">
                        <div className="text-[10px] text-gray-500">Orders</div>
                        <div className="font-extrabold text-sm text-emerald-700">{lp.conversions}</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-2">
                        <div className="text-[10px] text-gray-500">CVR</div>
                        <div className="font-extrabold text-sm text-[#ff9149]">{cvr}%</div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center pt-1">
                      <a
                        href={`/campaign/${lp.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-[#1e1e1e] text-white font-bold inline-flex items-center gap-1"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> Open Funnel
                      </a>
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={Trash2}
                        onClick={async () => {
                          if (!(await confirm({ title: `Delete funnel "${lp.title}"?`, tone: "danger" }))) return;
                          await apiRequest(`/api/admin/landing-pages/${lp.id}`, { method: "DELETE" });
                          loadStudio();
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* ==================== MAIN 1:1 LIVE WEBSITE VISUAL EDITOR ==================== */
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          {/* LEFT PANE: Full Page Structure Navigator (Header + Sections + Figma Layers + Footer) */}
          {leftOpen && !customerPreview && (
            <div className="xl:col-span-2 bg-white border border-gray-200 rounded-2xl p-3 space-y-2.5 text-xs sticky top-20 shadow-xs">
              <div className="flex items-center justify-between pb-2 border-b">
                <span className="font-extrabold text-[#1e1e1e] flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#ff9149]" /> Navigator
                </span>
                <button
                  type="button"
                  onClick={() => setAddModalAt(sections.length)}
                  className="text-[11px] font-extrabold text-[#ff9149] hover:underline"
                >
                  + Add
                </button>
              </div>

              {/* Global Header Node */}
              <button
                type="button"
                onClick={() => {
                  setSelectedChrome("header");
                  clearSubSelections();
                  setInspectorTab("content");
                }}
                className={`w-full p-2 rounded-xl border text-left flex items-center gap-2 transition ${
                  selectedChrome === "header"
                    ? "border-[#0d99ff] bg-blue-50/70 text-blue-950 font-extrabold"
                    : "border-gray-200 bg-gray-50/80 hover:border-[#ff9149] font-bold text-[#1e1e1e]"
                }`}
              >
                <PanelTop className="w-3.5 h-3.5 text-[#ff9149] shrink-0" />
                <span className="truncate text-[11px]">Global Header &amp; Menu</span>
              </button>

              {/* Draggable Page Sections + Nested Figma Layers */}
              <div className="space-y-1.5 max-h-[450px] overflow-y-auto pr-0.5">
                {sections.map((sec, idx) => {
                  const isSecActive = !selectedChrome && selectedId === sec.id;
                  return (
                    <div key={sec.id} className="space-y-1">
                      <div
                        draggable
                        onDragStart={() => setDragIdx(idx)}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => {
                          if (dragIdx === null || dragIdx === idx) return;
                          const copy = [...sections];
                          const [moved] = copy.splice(dragIdx, 1);
                          copy.splice(idx, 0, moved);
                          commitSections(copy);
                          setDragIdx(null);
                        }}
                        onClick={() => {
                          setSelectedChrome(null);
                          setSelectedId(sec.id);
                          clearSubSelections();
                          setInspectorTab("content");
                        }}
                        className={`p-2 rounded-xl border cursor-pointer flex items-center gap-1.5 transition ${
                          isSecActive
                            ? "border-[#ff9149] bg-[#FFF4EB] shadow-xs"
                            : sec.enabled
                              ? "border-gray-200 bg-white hover:border-gray-300"
                              : "border-dashed border-gray-300 bg-gray-50 opacity-55"
                        }`}
                      >
                        <GripVertical className="w-3.5 h-3.5 text-gray-400 cursor-grab shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-[#1e1e1e] truncate text-[11px]">{sec.title || sec.type}</div>
                          <div className="text-[9px] font-mono text-gray-400 truncate">{sec.type}</div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            updateSectionById(sec.id, { enabled: !sec.enabled });
                          }}
                          className="p-1 text-gray-400 hover:text-[#ff9149]"
                        >
                          {sec.enabled ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        </button>
                      </div>

                      {/* Nested Figma Layer Stack when a FREEFORM_CANVAS is selected */}
                      {isSecActive && sec.type === "FREEFORM_CANVAS" && canvasElements.length > 0 && (
                        <div className="ml-3 pl-2 border-l-2 border-[#ff9149]/40 space-y-1">
                          {[...canvasElements].reverse().map((el) => (
                            <div
                              key={el.id}
                              onClick={() => setSelectedCanvasElId(el.id)}
                              className={`px-2 py-1 rounded-lg text-[10px] cursor-pointer flex items-center justify-between gap-1 ${
                                selectedCanvasElId === el.id
                                  ? "bg-blue-50 text-blue-900 font-extrabold border border-[#0d99ff]"
                                  : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                              }`}
                            >
                              <span className="truncate">{el.name || el.type}</span>
                              <span className="flex items-center gap-0.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const next = canvasElements.map((x) =>
                                      x.id === el.id ? { ...x, locked: !x.locked } : x
                                    );
                                    updateSelected({ freeformElements: next as unknown as Record<string, unknown>[] });
                                  }}
                                  className="p-0.5 text-gray-400 hover:text-gray-800"
                                >
                                  {el.locked ? <Lock className="w-2.5 h-2.5 text-amber-600" /> : <Unlock className="w-2.5 h-2.5" />}
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const next = canvasElements.map((x) =>
                                      x.id === el.id ? { ...x, visible: x.visible === false ? true : false } : x
                                    );
                                    updateSelected({ freeformElements: next as unknown as Record<string, unknown>[] });
                                  }}
                                  className="p-0.5 text-gray-400 hover:text-gray-800"
                                >
                                  {el.visible === false ? <EyeOff className="w-2.5 h-2.5" /> : <Eye className="w-2.5 h-2.5" />}
                                </button>
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Global Footer Node */}
              <button
                type="button"
                onClick={() => {
                  setSelectedChrome("footer");
                  clearSubSelections();
                  setInspectorTab("content");
                }}
                className={`w-full p-2 rounded-xl border text-left flex items-center gap-2 transition ${
                  selectedChrome === "footer"
                    ? "border-[#0d99ff] bg-blue-50/70 text-blue-950 font-extrabold"
                    : "border-gray-200 bg-gray-50/80 hover:border-[#ff9149] font-bold text-[#1e1e1e]"
                }`}
              >
                <LayoutTemplate className="w-3.5 h-3.5 text-[#ff9149] shrink-0" />
                <span className="truncate text-[11px]">Global Footer &amp; Links</span>
              </button>

              <Button variant="primary" size="sm" icon={Plus} className="w-full" onClick={() => setAddModalAt(sections.length)}>
                Add New Section
              </Button>
            </div>
          )}

          {/* CENTER PANE: TRUE 1:1 LIVE WEBSITE CANVAS */}
          <div
            className={`${
              customerPreview ? "xl:col-span-12" : leftOpen ? "xl:col-span-7" : "xl:col-span-9"
            } bg-slate-200/70 border border-gray-300 rounded-2xl p-2 sm:p-4 overflow-x-auto`}
          >
            {/* Freeform Canvas Element Toolbar */}
            {!customerPreview && !selectedChrome && selectedSection?.type === "FREEFORM_CANVAS" && (
              <div className="mb-3 bg-[#1e1e1e] text-white rounded-xl px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs shadow">
                <span className="font-extrabold text-[#ff9149] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Figma Pro Canvas — Snap guides, 8-point resize, rotate &amp; arrow nudge:
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button type="button" onClick={() => addCanvasElement("text")} className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-bold inline-flex items-center gap-1">
                    <Type className="w-3.5 h-3.5" /> + Text
                  </button>
                  <button type="button" onClick={() => addCanvasElement("button")} className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-bold inline-flex items-center gap-1">
                    <Send className="w-3.5 h-3.5" /> + Button
                  </button>
                  <button type="button" onClick={() => addCanvasElement("badge")} className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-bold inline-flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5" /> + Badge
                  </button>
                  <button type="button" onClick={() => addCanvasElement("image")} className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-bold inline-flex items-center gap-1">
                    <ImageIcon className="w-3.5 h-3.5" /> + Photo
                  </button>
                  <button type="button" onClick={() => addCanvasElement("product")} className="px-2.5 py-1 rounded-lg bg-[#ff9149] hover:opacity-95 font-extrabold inline-flex items-center gap-1">
                    <ShoppingBag className="w-3.5 h-3.5" /> + Live Product
                  </button>
                  <button type="button" onClick={() => addCanvasElement("rect")} className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-bold inline-flex items-center gap-1" title="Add Rectangle">
                    <Square className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" onClick={() => addCanvasElement("ellipse")} className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-bold inline-flex items-center gap-1" title="Add Circle">
                    <Circle className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" onClick={() => addCanvasElement("line")} className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-bold inline-flex items-center gap-1" title="Add Line">
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Simulated Browser Chrome */}
            <div
              className={`${frameWidthClass} mx-auto rounded-2xl overflow-hidden shadow-2xl border border-gray-300 transition-all duration-300`}
              style={
                {
                  backgroundColor: settings.canvasColor || "#FDF6EE",
                  "--primary-color": settings.primaryColor || "#ff9149",
                  "--secondary-color": settings.secondaryColor || "#1e1e1e",
                  "--canvas-color": settings.canvasColor || "#FDF6EE",
                  "--title-color": settings.titleColor || "#1e1e1e",
                } as React.CSSProperties
              }
            >
              {/* Browser Address Bar */}
              <div className="bg-gray-900 text-gray-300 px-3.5 py-2 flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                </div>
                <div className="px-3 py-0.5 rounded-md bg-white/10 font-mono text-[11px] text-white">
                  adiswad.com{liveUrl}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedChrome("header");
                      setInspectorTab("content");
                    }}
                    className="text-[10px] font-bold text-[#ff9149] hover:underline"
                  >
                    Edit Header
                  </button>
                  <span className="text-gray-600">•</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedChrome("footer");
                      setInspectorTab("content");
                    }}
                    className="text-[10px] font-bold text-[#ff9149] hover:underline"
                  >
                    Edit Footer
                  </button>
                </div>
              </div>

              {/* REAL LIVE INLINE-EDITABLE STOREFRONT HEADER */}
              <Header
                settingsOverride={settings}
                navCategoriesOverride={navCategoriesLive}
                editable={!customerPreview}
                selected={!customerPreview && selectedChrome === "header"}
                onSelect={() => {
                  setSelectedChrome("header");
                  clearSubSelections();
                  setInspectorTab("content");
                }}
                onUpdateSettings={(patch) => setSettings((s) => ({ ...s, ...patch }))}
              />

              {/* REAL 1:1 INLINE-EDITABLE STOREFRONT PAGE SECTIONS */}
              <div className="min-h-[520px]">
                <StorefrontPageRenderer
                  sections={sections}
                  catalog={catalogSnapshot}
                  settingsOverride={settings}
                  editable
                  previewOnly={customerPreview}
                  viewportMode={viewport}
                  selectedSectionId={selectedChrome ? null : selectedId}
                  selectedElementId={selectedCanvasElId}
                  selectedProductId={selectedProduct?.id || null}
                  selectedCategoryId={selectedCategory?.id || null}
                  selectedBrandId={selectedBrand?.id || null}
                  selectedTestimonialId={selectedTestimonial?.id || null}
                  selectedWidgetRef={selectedWidgetRef}
                  onSelectSection={(id) => {
                    setSelectedChrome(null);
                    if (selectedId !== id) clearSubSelections();
                    setSelectedId(id);
                  }}
                  onSelectElement={(elId) => setSelectedCanvasElId(elId)}
                  onSelectProduct={(prod) => {
                    setSelectedChrome(null);
                    setSelectedProduct(prod);
                    if (prod) setInspectorTab("content");
                  }}
                  onSelectCategory={(cat) => {
                    setSelectedChrome(null);
                    setSelectedCategory(cat);
                    if (cat) setInspectorTab("content");
                  }}
                  onSelectBrand={(b) => {
                    setSelectedChrome(null);
                    setSelectedBrand(b);
                    if (b) setInspectorTab("content");
                  }}
                  onSelectTestimonial={(t) => {
                    setSelectedChrome(null);
                    setSelectedTestimonial(t);
                    if (t) setInspectorTab("content");
                  }}
                  onSelectWidget={(ref) => {
                    setSelectedChrome(null);
                    setSelectedWidgetRef(ref);
                    if (ref) setInspectorTab("content");
                  }}
                  onQuickUpdateProduct={handleQuickUpdateProduct}
                  onQuickUpdateCategory={handleQuickUpdateCategory}
                  onQuickUpdateBrand={handleQuickUpdateBrand}
                  onQuickUpdateTestimonial={handleQuickUpdateTestimonial}
                  onUpdateSection={updateSectionById}
                  onMoveSection={moveSection}
                  onDuplicateSection={duplicateSection}
                  onDeleteSection={deleteSection}
                  onOpenAddModal={(idx) => setAddModalAt(idx)}
                />
              </div>

              {/* REAL LIVE INLINE-EDITABLE STOREFRONT FOOTER */}
              <Footer
                settingsOverride={settings}
                editable={!customerPreview}
                selected={!customerPreview && selectedChrome === "footer"}
                onSelect={() => {
                  setSelectedChrome("footer");
                  clearSubSelections();
                  setInspectorTab("content");
                }}
                onUpdateSettings={(patch) => setSettings((s) => ({ ...s, ...patch }))}
              />
            </div>
          </div>

          {/* RIGHT PANE: Context-Aware Senior Inspector */}
          {!customerPreview && (
            <div className="xl:col-span-3 bg-white border border-gray-200 rounded-2xl p-4 space-y-4 text-xs sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto shadow-xs">
              <SegmentedControl
                size="sm"
                value={inspectorTab}
                onChange={setInspectorTab}
                options={[
                  { value: "content", label: "Content", icon: LayoutTemplate },
                  { value: "style", label: "Style & Font", icon: Sliders },
                  { value: "theme", label: activeTarget === "home" ? "Theme" : "Page & Theme", icon: Palette },
                ]}
              />

              {/* ==================== TAB 1: CONTEXT-AWARE CONTENT & LIVE DB EDITORS ==================== */}
              {inspectorTab === "content" && (
                <>
                  {selectedChrome === "header" ? (
                    <GlobalHeaderInspector
                      settings={settings}
                      categories={categories}
                      quickLinks={quickLinks}
                      onChangeSettings={(patch) => setSettings((s) => ({ ...s, ...patch }))}
                      onToggleCategoryNav={(cat, show) => handleQuickUpdateCategory(cat.id, { showInNav: show })}
                      onOpenMediaPicker={(cb) => setMediaPickerCallback(() => cb)}
                    />
                  ) : selectedChrome === "footer" ? (
                    <GlobalFooterInspector
                      settings={settings}
                      onChangeSettings={(patch) => setSettings((s) => ({ ...s, ...patch }))}
                      onOpenMediaPicker={(cb) => setMediaPickerCallback(() => cb)}
                    />
                  ) : selectedProduct ? (
                    <QuickProductEditor
                      product={selectedProduct}
                      onClose={() => setSelectedProduct(null)}
                      onSaved={(updated) => {
                        syncUpdatedProductInMemory(updated);
                        showToast(`Saved "${updated.name}" live across your store!`, "success");
                      }}
                      onOpenMediaPicker={(cb) => setMediaPickerCallback(() => cb)}
                    />
                  ) : selectedCategory ? (
                    <QuickCategoryEditor
                      category={selectedCategory}
                      onClose={() => setSelectedCategory(null)}
                      onSaved={async (updated) => {
                        setCategories((prev) => prev.map((c) => (c.id === updated.id ? { ...c, ...updated } : c)));
                        setSelectedCategory(updated);
                        await refreshBootstrap();
                        showToast(`Category "${updated.name}" updated live!`, "success");
                      }}
                    />
                  ) : selectedBrand ? (
                    <QuickBrandEditor
                      brand={selectedBrand}
                      onClose={() => setSelectedBrand(null)}
                      onSaved={async (updated) => {
                        setBrands((prev) => prev.map((b) => (b.id === updated.id ? { ...b, ...updated } : b)));
                        setSelectedBrand(updated);
                        await refreshBootstrap();
                        showToast(`Brand "${updated.name}" updated live!`, "success");
                      }}
                    />
                  ) : selectedTestimonial ? (
                    <QuickTestimonialEditor
                      testimonial={selectedTestimonial}
                      onClose={() => setSelectedTestimonial(null)}
                      onSaved={(updated) => {
                        setTestimonials((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
                        setSelectedTestimonial(updated);
                        showToast("Customer review saved live!", "success");
                      }}
                    />
                  ) : selectedSection ? (
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between pb-2 border-b">
                        <Badge tone="orange">{selectedSection.type.replace(/_/g, " ")}</Badge>
                        <Toggle
                          checked={selectedSection.enabled}
                          onChange={(v) => updateSelected({ enabled: v })}
                          label="Show on Site"
                        />
                      </div>

                      {/* A. FIGMA PRO ELEMENT INSPECTOR WHEN A FREEFORM ELEMENT IS SELECTED */}
                      {selectedSection.type === "FREEFORM_CANVAS" && selectedCanvasElement ? (
                        <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-200 space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="font-extrabold text-blue-950">
                              Layer: {selectedCanvasElement.name || selectedCanvasElement.type.toUpperCase()}
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                title="Duplicate Layer (Ctrl+D)"
                                onClick={() => {
                                  const clone: DesignElement = {
                                    ...JSON.parse(JSON.stringify(selectedCanvasElement)),
                                    id: newElementId(),
                                    name: `${selectedCanvasElement.name} Copy`,
                                    x: selectedCanvasElement.x + 20,
                                    y: selectedCanvasElement.y + 20,
                                  };
                                  updateSelected({
                                    freeformElements: [...canvasElements, clone] as unknown as Record<string, unknown>[],
                                  });
                                  setSelectedCanvasElId(clone.id);
                                }}
                                className="p-1.5 rounded bg-white border hover:border-[#0d99ff]"
                              >
                                <Copy className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                title="Delete Layer (Del)"
                                onClick={() => {
                                  updateSelected({
                                    freeformElements: canvasElements.filter(
                                      (e) => e.id !== selectedCanvasElement.id
                                    ) as unknown as Record<string, unknown>[],
                                  });
                                  setSelectedCanvasElId(null);
                                }}
                                className="p-1.5 rounded bg-rose-500 text-white"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* Exact Figma Coordinates: X, Y, W, H, Rotation */}
                          <div className="grid grid-cols-5 gap-1.5">
                            {(
                              [
                                ["X", "x", selectedCanvasElement.x],
                                ["Y", "y", selectedCanvasElement.y],
                                ["W", "w", selectedCanvasElement.w],
                                ["H", "h", selectedCanvasElement.h],
                                ["°", "rotation", selectedCanvasElement.rotation || 0],
                              ] as const
                            ).map(([lbl, key, val]) => (
                              <label key={key} className="block">
                                <span className="text-[9px] font-bold text-gray-500 block">{lbl}</span>
                                <input
                                  type="number"
                                  value={Math.round(val)}
                                  onChange={(e) => updateCanvasElement({ [key]: Number(e.target.value) || 0 })}
                                  className="w-full border rounded px-1.5 py-1 bg-white font-mono text-[11px]"
                                />
                              </label>
                            ))}
                          </div>

                          {/* Layer Z-Order */}
                          <div className="grid grid-cols-4 gap-1">
                            <button
                              type="button"
                              onClick={() => reorderCanvasElement(selectedCanvasElement.id, "front")}
                              className="py-1 rounded bg-white border text-[10px] font-bold hover:border-[#0d99ff]"
                            >
                              Front
                            </button>
                            <button
                              type="button"
                              onClick={() => reorderCanvasElement(selectedCanvasElement.id, "up")}
                              className="py-1 rounded bg-white border text-[10px] font-bold hover:border-[#0d99ff]"
                            >
                              + Forward
                            </button>
                            <button
                              type="button"
                              onClick={() => reorderCanvasElement(selectedCanvasElement.id, "down")}
                              className="py-1 rounded bg-white border text-[10px] font-bold hover:border-[#0d99ff]"
                            >
                              - Back
                            </button>
                            <button
                              type="button"
                              onClick={() => reorderCanvasElement(selectedCanvasElement.id, "back")}
                              className="py-1 rounded bg-white border text-[10px] font-bold hover:border-[#0d99ff]"
                            >
                              Bottom
                            </button>
                          </div>

                          {(selectedCanvasElement.type === "text" ||
                            selectedCanvasElement.type === "button" ||
                            selectedCanvasElement.type === "badge") && (
                            <>
                              <Field label="Text Content">
                                <textarea
                                  rows={2}
                                  value={selectedCanvasElement.text || ""}
                                  onChange={(e) => updateCanvasElement({ text: e.target.value })}
                                  className={inputClass}
                                />
                              </Field>
                              <Field label="Font Family (Bangla & English)">
                                <select
                                  value={selectedCanvasElement.fontFamily || FONT_STACKS[0].value}
                                  onChange={(e) => updateCanvasElement({ fontFamily: e.target.value })}
                                  className={inputClass}
                                >
                                  {FONT_STACKS.map((f) => (
                                    <option key={f.label} value={f.value}>
                                      {f.label}
                                    </option>
                                  ))}
                                </select>
                              </Field>
                              <div className="grid grid-cols-3 gap-2">
                                <Field label="Size (px)">
                                  <input
                                    type="number"
                                    value={selectedCanvasElement.fontSize || 24}
                                    onChange={(e) => updateCanvasElement({ fontSize: Number(e.target.value) || 18 })}
                                    className={inputClass}
                                  />
                                </Field>
                                <Field label="Weight">
                                  <select
                                    value={selectedCanvasElement.fontWeight || 700}
                                    onChange={(e) => updateCanvasElement({ fontWeight: Number(e.target.value) })}
                                    className={inputClass}
                                  >
                                    <option value={400}>Regular</option>
                                    <option value={600}>Semibold</option>
                                    <option value={700}>Bold</option>
                                    <option value={800}>ExtraBold</option>
                                  </select>
                                </Field>
                                <Field label="Color">
                                  <input
                                    type="color"
                                    value={selectedCanvasElement.color || "#1e1e1e"}
                                    onChange={(e) => updateCanvasElement({ color: e.target.value })}
                                    className="w-full h-9 rounded border cursor-pointer"
                                  />
                                </Field>
                              </div>
                            </>
                          )}

                          {selectedCanvasElement.type === "image" && (
                            <>
                              <Field label="Photo Source">
                                <div className="flex gap-1.5">
                                  <input
                                    value={selectedCanvasElement.src || ""}
                                    onChange={(e) => updateCanvasElement({ src: e.target.value })}
                                    className={inputClass}
                                  />
                                  <Button
                                    variant="secondary"
                                    size="sm"
                                    icon={ImageIcon}
                                    onClick={() =>
                                      setMediaPickerCallback(() => (url: string) => updateCanvasElement({ src: url }))
                                    }
                                  >
                                    Pick
                                  </Button>
                                </div>
                              </Field>
                              <Field label="Image Fit">
                                <select
                                  value={selectedCanvasElement.fit || "cover"}
                                  onChange={(e) => updateCanvasElement({ fit: e.target.value as "cover" | "contain" })}
                                  className={inputClass}
                                >
                                  <option value="cover">Cover (Fill Box)</option>
                                  <option value="contain">Contain (Full Product/Logo)</option>
                                </select>
                              </Field>
                            </>
                          )}

                          {selectedCanvasElement.type === "product" && (
                            <Field label="Bound Storefront Product">
                              <select
                                value={selectedCanvasElement.productId || ""}
                                onChange={(e) => updateCanvasElement({ productId: Number(e.target.value) || undefined })}
                                className={inputClass}
                              >
                                {products.map((p) => (
                                  <option key={p.id} value={p.id}>
                                    {p.name} ({formatTaka(p.price)})
                                  </option>
                                ))}
                              </select>
                            </Field>
                          )}

                          <div className="grid grid-cols-3 gap-2">
                            <Field label="Fill Color">
                              <input
                                type="color"
                                value={
                                  selectedCanvasElement.fill && selectedCanvasElement.fill.startsWith("#")
                                    ? selectedCanvasElement.fill
                                    : "#ff9149"
                                }
                                onChange={(e) => updateCanvasElement({ fill: e.target.value })}
                                className="w-full h-8 rounded border cursor-pointer"
                              />
                            </Field>
                            <Field label="Radius">
                              <input
                                type="number"
                                value={selectedCanvasElement.radius || 0}
                                onChange={(e) => updateCanvasElement({ radius: Number(e.target.value) || 0 })}
                                className={inputClass}
                              />
                            </Field>
                            <Field label="Border (px)">
                              <input
                                type="number"
                                min={0}
                                max={16}
                                value={selectedCanvasElement.strokeWidth || 0}
                                onChange={(e) => updateCanvasElement({ strokeWidth: Number(e.target.value) || 0 })}
                                className={inputClass}
                              />
                            </Field>
                          </div>

                          <Field label={`Opacity: ${Math.round((selectedCanvasElement.opacity ?? 1) * 100)}%`}>
                            <input
                              type="range"
                              min={10}
                              max={100}
                              value={Math.round((selectedCanvasElement.opacity ?? 1) * 100)}
                              onChange={(e) => updateCanvasElement({ opacity: Number(e.target.value) / 100 })}
                              className="w-full accent-[#0d99ff]"
                            />
                          </Field>

                          <Field label="Click Link URL (Optional)">
                            <select
                              value={selectedCanvasElement.href || ""}
                              onChange={(e) => updateCanvasElement({ href: e.target.value || undefined })}
                              className={inputClass}
                            >
                              <option value="">No Link</option>
                              {quickLinks.map((ql) => (
                                <option key={ql.url} value={ql.url}>
                                  {ql.label}
                                </option>
                              ))}
                            </select>
                          </Field>

                          <button
                            type="button"
                            onClick={() => setSelectedCanvasElId(null)}
                            className="text-[11px] font-bold text-blue-700 underline"
                          >
                            ← Back to Canvas Dimensions
                          </button>
                        </div>
                      ) : selectedSection.type === "CUSTOM_COLUMNS" && selectedColumnWidgetInfo ? (
                        /* B. CUSTOM COLUMN WIDGET INSPECTOR */
                        <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-200 space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="font-extrabold text-blue-950 uppercase">
                              Column {selectedColumnWidgetInfo.colIdx + 1} • {selectedColumnWidgetInfo.widget.type}
                            </span>
                            <button
                              type="button"
                              onClick={() => setSelectedWidgetRef(null)}
                              className="text-[11px] font-bold text-blue-700 underline"
                            >
                              Done
                            </button>
                          </div>

                          {(selectedColumnWidgetInfo.widget.type === "heading" ||
                            selectedColumnWidgetInfo.widget.type === "button" ||
                            selectedColumnWidgetInfo.widget.type === "icon_box" ||
                            selectedColumnWidgetInfo.widget.type === "countdown") && (
                            <Field label="Title / Label">
                              <input
                                value={selectedColumnWidgetInfo.widget.title || ""}
                                onChange={(e) => updateSelectedColumnWidget({ title: e.target.value })}
                                className={inputClass}
                              />
                            </Field>
                          )}

                          {(selectedColumnWidgetInfo.widget.type === "text" ||
                            selectedColumnWidgetInfo.widget.type === "html" ||
                            selectedColumnWidgetInfo.widget.type === "icon_box") && (
                            <Field label={selectedColumnWidgetInfo.widget.type === "html" ? "Custom HTML Code" : "Content"}>
                              <textarea
                                rows={4}
                                value={selectedColumnWidgetInfo.widget.content || ""}
                                onChange={(e) => updateSelectedColumnWidget({ content: e.target.value })}
                                className={`${inputClass} ${selectedColumnWidgetInfo.widget.type === "html" ? "font-mono text-[11px]" : ""}`}
                              />
                            </Field>
                          )}

                          {selectedColumnWidgetInfo.widget.type === "product" && (
                            <Field label="Select Live Product">
                              <select
                                value={selectedColumnWidgetInfo.widget.productId || ""}
                                onChange={(e) => updateSelectedColumnWidget({ productId: Number(e.target.value) })}
                                className={inputClass}
                              >
                                {products.map((p) => (
                                  <option key={p.id} value={p.id}>
                                    {p.name} ({formatTaka(p.price)})
                                  </option>
                                ))}
                              </select>
                            </Field>
                          )}

                          {selectedColumnWidgetInfo.widget.type === "button" && (
                            <>
                              <Field label="Button Style">
                                <select
                                  value={selectedColumnWidgetInfo.widget.buttonVariant || "primary"}
                                  onChange={(e) =>
                                    updateSelectedColumnWidget({
                                      buttonVariant: e.target.value as "primary" | "dark" | "outline",
                                    })
                                  }
                                  className={inputClass}
                                >
                                  <option value="primary">Brand Orange Solid</option>
                                  <option value="dark">Dark Teal Solid</option>
                                  <option value="outline">Clean Outline</option>
                                </select>
                              </Field>
                              <Field label="Link Destination">
                                <select
                                  value={selectedColumnWidgetInfo.widget.href || "/shop"}
                                  onChange={(e) => updateSelectedColumnWidget({ href: e.target.value })}
                                  className={inputClass}
                                >
                                  {quickLinks.map((ql) => (
                                    <option key={ql.url} value={ql.url}>
                                      {ql.label}
                                    </option>
                                  ))}
                                </select>
                              </Field>
                              <Toggle
                                checked={Boolean(selectedColumnWidgetInfo.widget.fullWidth)}
                                onChange={(v) => updateSelectedColumnWidget({ fullWidth: v })}
                                label="Full-Width Button"
                              />
                            </>
                          )}

                          {(selectedColumnWidgetInfo.widget.type === "image" ||
                            selectedColumnWidgetInfo.widget.type === "video" ||
                            selectedColumnWidgetInfo.widget.type === "divider") && (
                            <Field label={`Height: ${selectedColumnWidgetInfo.widget.height || 220}px`}>
                              <input
                                type="range"
                                min={16}
                                max={520}
                                value={selectedColumnWidgetInfo.widget.height || 220}
                                onChange={(e) => updateSelectedColumnWidget({ height: Number(e.target.value) })}
                                className="w-full accent-[#ff9149]"
                              />
                            </Field>
                          )}

                          {selectedColumnWidgetInfo.widget.type === "video" && (
                            <Field label="YouTube Embed URL">
                              <input
                                value={selectedColumnWidgetInfo.widget.href || ""}
                                onChange={(e) => updateSelectedColumnWidget({ href: e.target.value })}
                                className={`${inputClass} font-mono`}
                              />
                            </Field>
                          )}

                          <div className="grid grid-cols-2 gap-2">
                            <Field label="Text Size (px)">
                              <input
                                type="number"
                                value={selectedColumnWidgetInfo.widget.fontSize || 16}
                                onChange={(e) => updateSelectedColumnWidget({ fontSize: Number(e.target.value) || 16 })}
                                className={inputClass}
                              />
                            </Field>
                            <Field label="Alignment">
                              <select
                                value={selectedColumnWidgetInfo.widget.align || "left"}
                                onChange={(e) =>
                                  updateSelectedColumnWidget({ align: e.target.value as "left" | "center" | "right" })
                                }
                                className={inputClass}
                              >
                                <option value="left">Left</option>
                                <option value="center">Center</option>
                                <option value="right">Right</option>
                              </select>
                            </Field>
                          </div>
                        </div>
                      ) : (
                        /* C. STANDARD SECTION CONTENT CONTROLS */
                        <>
                          {selectedSection.type !== "SPACER_DIVIDER" && (
                            <Field label="Section Heading / Title">
                              <input
                                value={selectedSection.title}
                                onChange={(e) => updateSelected({ title: e.target.value })}
                                className={inputClass}
                              />
                            </Field>
                          )}

                          {(selectedSection.type === "HERO_BANNER" ||
                            selectedSection.type === "PROMO_BANNER" ||
                            selectedSection.type === "SPLIT_STORY" ||
                            selectedSection.type === "MULTI_COLUMN" ||
                            selectedSection.type === "PRODUCT_GRID" ||
                            selectedSection.type === "PRODUCT_SLIDER" ||
                            selectedSection.type === "MID_BANNER" ||
                            selectedSection.type === "FAQ_ACCORDION" ||
                            selectedSection.type === "VIDEO_SPOTLIGHT" ||
                            selectedSection.type === "NEWSLETTER_BANNER" ||
                            selectedSection.type === "CONTACT_CTA") && (
                            <Field label="Subtitle / Description">
                              <textarea
                                rows={2}
                                value={selectedSection.subtitle || ""}
                                onChange={(e) => updateSelected({ subtitle: e.target.value })}
                                className={inputClass}
                              />
                            </Field>
                          )}

                          {(selectedSection.type === "ANNOUNCEMENT_BAR" ||
                            selectedSection.type === "HERO_BANNER" ||
                            selectedSection.type === "PROMO_BANNER" ||
                            selectedSection.type === "SPLIT_STORY" ||
                            selectedSection.type === "NEWSLETTER_BANNER" ||
                            selectedSection.type === "CONTACT_CTA") && (
                            <Field label="Highlight Badge Pill">
                              <input
                                value={selectedSection.badgeText || ""}
                                onChange={(e) => updateSelected({ badgeText: e.target.value })}
                                placeholder="e.g. LIMITED OFFER"
                                className={inputClass}
                              />
                            </Field>
                          )}

                          {/* CUSTOM_COLUMNS Row Layout Selector */}
                          {selectedSection.type === "CUSTOM_COLUMNS" && (
                            <div className="space-y-3 p-3 rounded-xl bg-[#FFF4EB]/60 border border-[#ff9149]/30">
                              <Field label="Column Split Layout">
                                <select
                                  value={selectedSection.columnLayout || "50-50"}
                                  onChange={(e) =>
                                    updateSelected({
                                      columnLayout: e.target.value as HomepageSectionConfig["columnLayout"],
                                    })
                                  }
                                  className={inputClass}
                                >
                                  <option value="100">1 Column (100%)</option>
                                  <option value="50-50">2 Equal Columns (50% / 50%)</option>
                                  <option value="66-33">2 Columns Wide Left (66% / 33%)</option>
                                  <option value="33-66">2 Columns Wide Right (33% / 66%)</option>
                                  <option value="33-33-33">3 Equal Columns (33% / 33% / 33%)</option>
                                  <option value="25-50-25">3 Columns Center Focus (25% / 50% / 25%)</option>
                                  <option value="25-25-25-25">4 Equal Columns (25% × 4)</option>
                                </select>
                              </Field>
                              <Field label={`Gap Between Columns: ${selectedSection.columnGap ?? 24}px`}>
                                <input
                                  type="range"
                                  min={0}
                                  max={48}
                                  step={4}
                                  value={selectedSection.columnGap ?? 24}
                                  onChange={(e) => updateSelected({ columnGap: Number(e.target.value) })}
                                  className="w-full accent-[#ff9149]"
                                />
                              </Field>
                              <p className="text-[11px] text-gray-600">
                                Click <strong>+ Add Widget</strong> inside any column on the canvas to insert Headings, Text, Photos, Buttons, Products, or Videos!
                              </p>
                            </div>
                          )}

                          {/* SPLIT_STORY Left/Right Flip */}
                          {selectedSection.type === "SPLIT_STORY" && (
                            <Button
                              variant="secondary"
                              size="sm"
                              icon={ArrowLeftRight}
                              className="w-full"
                              onClick={() =>
                                updateSelected({
                                  imagePosition: selectedSection.imagePosition === "right" ? "left" : "right",
                                })
                              }
                            >
                              Swap Layout: Photo Currently on {(selectedSection.imagePosition || "left").toUpperCase()}
                            </Button>
                          )}

                          {/* Photo Upload + Gallery for Single-Banner Sections */}
                          {(selectedSection.type === "HERO_BANNER" ||
                            selectedSection.type === "PROMO_BANNER" ||
                            selectedSection.type === "SPLIT_STORY" ||
                            selectedSection.type === "MID_BANNER") && (
                            <Field label="Banner / Feature Photo">
                              <div className="space-y-2">
                                <div className="h-24 rounded-xl border overflow-hidden bg-gray-100">
                                  <SafeImage
                                    src={
                                      selectedSection.type === "HERO_BANNER"
                                        ? selectedSection.bgImage
                                        : selectedSection.imageUrl
                                    }
                                    alt=""
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="flex gap-1.5">
                                  <label className="flex-1 py-2 px-3 rounded-lg bg-[#1e1e1e] text-white font-bold cursor-pointer inline-flex items-center justify-center gap-1.5">
                                    <Upload className="w-3.5 h-3.5" /> Upload Photo
                                    <input
                                      type="file"
                                      accept="image/*"
                                      className="hidden"
                                      onChange={async (e) => {
                                        const file = e.target.files?.[0];
                                        if (!file) return;
                                        const url = await uploadAdminImage(file, "banners");
                                        if (selectedSection.type === "HERO_BANNER") updateSelected({ bgImage: url });
                                        else updateSelected({ imageUrl: url });
                                      }}
                                    />
                                  </label>
                                  <Button
                                    variant="secondary"
                                    icon={ImageIcon}
                                    onClick={() =>
                                      setMediaPickerCallback(() => (url: string) => {
                                        if (selectedSection.type === "HERO_BANNER") updateSelected({ bgImage: url });
                                        else updateSelected({ imageUrl: url });
                                      })
                                    }
                                  >
                                    Gallery
                                  </Button>
                                </div>
                              </div>
                            </Field>
                          )}

                          {/* HERO SLIDER + SIDE BANNER COMPLETE MANAGER */}
                          {selectedSection.type === "HERO" && (
                            <div className="space-y-3 p-3 rounded-xl bg-gray-50 border">
                              <div className="grid grid-cols-2 gap-2">
                                <Field label="Hero Layout">
                                  <select
                                    value={selectedSection.heroLayout || "split"}
                                    onChange={(e) => updateSelected({ heroLayout: e.target.value as "split" | "full" })}
                                    className={inputClass}
                                  >
                                    <option value="split">Slider + Side Card</option>
                                    <option value="full">Full-Width Slider</option>
                                  </select>
                                </Field>
                                <Field label={`Height: ${selectedSection.heroHeight || 355}px`}>
                                  <input
                                    type="range"
                                    min={220}
                                    max={540}
                                    step={15}
                                    value={selectedSection.heroHeight || 355}
                                    onChange={(e) => updateSelected({ heroHeight: Number(e.target.value) })}
                                    className="w-full accent-[#ff9149] mt-2"
                                  />
                                </Field>
                              </div>

                              <div className="flex items-center justify-between pt-1 border-t">
                                <span className="font-extrabold text-[#1e1e1e]">Slider Slides</span>
                                <Button
                                  variant="secondary"
                                  size="sm"
                                  icon={Plus}
                                  onClick={() => {
                                    const cur =
                                      selectedSection.heroSlides && selectedSection.heroSlides.length
                                        ? selectedSection.heroSlides
                                        : catalogSnapshot.heroMain.map((b) => ({
                                            id: String(b.id),
                                            title: b.title,
                                            desktopImage: b.desktopImage,
                                            linkUrl: b.linkUrl || "/shop",
                                          }));
                                    updateSelected({
                                      heroSlides: [
                                        ...cur,
                                        {
                                          id: `sl-${Date.now()}`,
                                          title: "Fresh Organic Arrivals",
                                          badgeText: "NEW HARVEST",
                                          subtitle: "100% pure lab-tested groceries delivered nationwide.",
                                          ctaText: "Shop Now",
                                          desktopImage: "/media/banners/v4WL81794205199-dark-1000x400.png",
                                          linkUrl: "/shop",
                                        },
                                      ],
                                    });
                                  }}
                                >
                                  + Slide
                                </Button>
                              </div>

                              {(selectedSection.heroSlides || catalogSnapshot.heroMain).map((sl, i) => (
                                <div key={sl.id || i} className="p-2 rounded-lg bg-white border space-y-1.5">
                                  <div className="flex items-center gap-2">
                                    <SafeImage src={sl.desktopImage} alt="" className="w-12 h-8 rounded object-cover border shrink-0" />
                                    <input
                                      value={sl.title}
                                      onChange={(e) => {
                                        const base = (selectedSection.heroSlides || catalogSnapshot.heroMain).map((x) => ({
                                          ...x,
                                          id: String(x.id),
                                          mobileImage: x.mobileImage || undefined,
                                          linkUrl: x.linkUrl || "/shop",
                                        }));
                                        base[i] = { ...base[i], title: e.target.value };
                                        updateSelected({ heroSlides: base });
                                      }}
                                      placeholder="Slide title"
                                      className="flex-1 border rounded px-2 py-1 text-[11px] font-bold"
                                    />
                                    <Button
                                      variant="secondary"
                                      size="sm"
                                      icon={ImageIcon}
                                      onClick={() =>
                                        setMediaPickerCallback(() => (url: string) => {
                                          const base = (selectedSection.heroSlides || catalogSnapshot.heroMain).map((x) => ({
                                            ...x,
                                            id: String(x.id),
                                            mobileImage: x.mobileImage || undefined,
                                            linkUrl: x.linkUrl || "/shop",
                                          }));
                                          base[i] = { ...base[i], desktopImage: url };
                                          updateSelected({ heroSlides: base });
                                        })
                                      }
                                    />
                                    {(selectedSection.heroSlides || catalogSnapshot.heroMain).length > 1 && (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const base = (selectedSection.heroSlides || catalogSnapshot.heroMain).map((x) => ({
                                            ...x,
                                            id: String(x.id),
                                            mobileImage: x.mobileImage || undefined,
                                            linkUrl: x.linkUrl || "/shop",
                                          }));
                                          updateSelected({ heroSlides: base.filter((_, idx) => idx !== i) });
                                        }}
                                        className="text-rose-500 p-1"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    )}
                                  </div>
                                  <select
                                    value={sl.linkUrl || "/shop"}
                                    onChange={(e) => {
                                      const base = (selectedSection.heroSlides || catalogSnapshot.heroMain).map((x) => ({
                                        ...x,
                                        id: String(x.id),
                                        mobileImage: x.mobileImage || undefined,
                                        linkUrl: x.linkUrl || "/shop",
                                      }));
                                      base[i] = { ...base[i], linkUrl: e.target.value };
                                      updateSelected({ heroSlides: base });
                                    }}
                                    className="w-full border rounded px-2 py-1 text-[10px] bg-gray-50"
                                  >
                                    {quickLinks.map((ql) => (
                                      <option key={ql.url} value={ql.url}>
                                        Link: {ql.label}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              ))}

                              {/* Side Promo Banner Manager */}
                              {selectedSection.heroLayout !== "full" && (
                                <div className="pt-2 border-t space-y-2">
                                  <span className="font-extrabold text-[#1e1e1e] block">Right Side Promo Card</span>
                                  <div className="flex items-center gap-2">
                                    <SafeImage
                                      src={selectedSection.sideBanner?.imageUrl || catalogSnapshot.heroSide.desktopImage}
                                      alt=""
                                      className="w-14 h-11 rounded object-cover border shrink-0"
                                    />
                                    <Button
                                      variant="secondary"
                                      size="sm"
                                      icon={ImageIcon}
                                      className="flex-1"
                                      onClick={() =>
                                        setMediaPickerCallback(() => (url: string) =>
                                          updateSelected({
                                            sideBanner: {
                                              title: selectedSection.sideBanner?.title || catalogSnapshot.heroSide.title,
                                              imageUrl: url,
                                              linkUrl: selectedSection.sideBanner?.linkUrl || "/offered/product",
                                            },
                                          })
                                        )
                                      }
                                    >
                                      Change Side Photo
                                    </Button>
                                  </div>
                                  <select
                                    value={selectedSection.sideBanner?.linkUrl || catalogSnapshot.heroSide.linkUrl || "/offered/product"}
                                    onChange={(e) =>
                                      updateSelected({
                                        sideBanner: {
                                          title: selectedSection.sideBanner?.title || catalogSnapshot.heroSide.title,
                                          imageUrl: selectedSection.sideBanner?.imageUrl || catalogSnapshot.heroSide.desktopImage,
                                          linkUrl: e.target.value,
                                        },
                                      })
                                    }
                                    className={inputClass}
                                  >
                                    {quickLinks.map((ql) => (
                                      <option key={ql.url} value={ql.url}>
                                        Side Link: {ql.label}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              )}
                            </div>
                          )}

                          {/* CATEGORIES SECTION CONTROLS */}
                          {selectedSection.type === "CATEGORIES" && (
                            <div className="space-y-3 pt-2 border-t">
                              <div className="grid grid-cols-2 gap-2">
                                <Field label="Card Shape">
                                  <select
                                    value={selectedSection.categoryShape || "rounded"}
                                    onChange={(e) =>
                                      updateSelected({
                                        categoryShape: e.target.value as HomepageSectionConfig["categoryShape"],
                                      })
                                    }
                                    className={inputClass}
                                  >
                                    <option value="rounded">Rounded Square</option>
                                    <option value="circle">Circular Ring</option>
                                    <option value="pill">Compact Tile</option>
                                  </select>
                                </Field>
                                <Field label="Display Mode">
                                  <select
                                    value={selectedSection.categoryLayout || "carousel"}
                                    onChange={(e) =>
                                      updateSelected({
                                        categoryLayout: e.target.value as "carousel" | "grid",
                                      })
                                    }
                                    className={inputClass}
                                  >
                                    <option value="carousel">Scrollable Slider</option>
                                    <option value="grid">Multi-Row Grid</option>
                                  </select>
                                </Field>
                              </div>
                              <p className="text-[11px] text-gray-500">
                                Tip: Click any category card on the canvas to rename it or upload a new category photo!
                              </p>
                              <Button
                                variant="secondary"
                                size="sm"
                                icon={Plus}
                                className="w-full"
                                onClick={async () => {
                                  const nm = window.prompt("New Category Name (e.g. Winter Jaggery):");
                                  if (!nm?.trim()) return;
                                  const sl = nm.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
                                  const res = await apiRequest<{ success: boolean; category: Category }>("/api/admin/categories", {
                                    method: "POST",
                                    body: JSON.stringify({
                                      name: nm.trim(),
                                      slug: `${sl}-${Date.now().toString(36).slice(-3)}`,
                                      image: "/media/banners/IVSLi1794206372-500x410.jpg",
                                      isFeatured: true,
                                      showInNav: true,
                                      isActive: true,
                                    }),
                                  });
                                  setCategories((prev) => [...prev, res.category]);
                                  setSelectedCategory(res.category);
                                  await refreshBootstrap();
                                  showToast(`Created category "${res.category.name}"!`, "success");
                                }}
                              >
                                + Create New Category
                              </Button>
                            </div>
                          )}

                          {/* BRANDS SECTION CONTROLS */}
                          {selectedSection.type === "BRANDS" && (
                            <div className="space-y-3 pt-2 border-t">
                              <Field label="Brands Per Row (Desktop)">
                                <select
                                  value={selectedSection.columns || 5}
                                  onChange={(e) => updateSelected({ columns: Number(e.target.value) as 3 | 4 | 5 | 6 })}
                                  className={inputClass}
                                >
                                  <option value={3}>3 Columns</option>
                                  <option value={4}>4 Columns</option>
                                  <option value={5}>5 Columns (Default)</option>
                                  <option value={6}>6 Columns</option>
                                </select>
                              </Field>
                              <Button
                                variant="secondary"
                                size="sm"
                                icon={Plus}
                                className="w-full"
                                onClick={async () => {
                                  const nm = window.prompt("New Brand Name:");
                                  if (!nm?.trim()) return;
                                  const sl = nm.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
                                  const res = await apiRequest<{ success: boolean; brand: Brand }>("/api/admin/brands", {
                                    method: "POST",
                                    body: JSON.stringify({
                                      name: nm.trim(),
                                      slug: `${sl}-${Date.now().toString(36).slice(-3)}`,
                                      logo: "/media/logos/adi-swad-logo.png",
                                      isFeatured: true,
                                      isActive: true,
                                    }),
                                  });
                                  setBrands((prev) => [...prev, res.brand]);
                                  setSelectedBrand(res.brand);
                                  await refreshBootstrap();
                                  showToast(`Added brand "${res.brand.name}"!`, "success");
                                }}
                              >
                                + Create New Brand
                              </Button>
                            </div>
                          )}

                          {/* TESTIMONIALS CONTROLS */}
                          {selectedSection.type === "TESTIMONIALS" && (
                            <div className="space-y-2.5 pt-2 border-t">
                              <p className="text-[11px] text-gray-500">
                                Click any review quote, star, photo, or customer name directly on the canvas to edit it!
                              </p>
                              <Button
                                variant="secondary"
                                size="sm"
                                icon={Plus}
                                className="w-full"
                                onClick={async () => {
                                  const res = await apiRequest<{ success: boolean; testimonial: Testimonial }>(
                                    "/api/admin/testimonials",
                                    {
                                      method: "POST",
                                      body: JSON.stringify({
                                        authorName: "New Happy Customer",
                                        designation: "Dhaka, Bangladesh",
                                        quote: "100% authentic quality and super fast home delivery!",
                                        rating: 5,
                                        isActive: true,
                                      }),
                                    }
                                  );
                                  setTestimonials((prev) => [res.testimonial, ...prev]);
                                  setSelectedTestimonial(res.testimonial);
                                  showToast("Added new customer review — click it to customize!", "success");
                                }}
                              >
                                + Add Customer Review
                              </Button>
                            </div>
                          )}

                          {/* Button & Easy Link Picker */}
                          {(selectedSection.type === "ANNOUNCEMENT_BAR" ||
                            selectedSection.type === "HERO_BANNER" ||
                            selectedSection.type === "PROMO_BANNER" ||
                            selectedSection.type === "SPLIT_STORY" ||
                            selectedSection.type === "MID_BANNER" ||
                            selectedSection.type === "VIDEO_SPOTLIGHT") && (
                            <div className="space-y-2 pt-2 border-t">
                              <div className="grid grid-cols-2 gap-2">
                                <Field label="Button Label">
                                  <input
                                    value={selectedSection.ctaText || ""}
                                    onChange={(e) => updateSelected({ ctaText: e.target.value })}
                                    placeholder="Shop Now"
                                    className={inputClass}
                                  />
                                </Field>
                                <Field label="Quick Link Picker">
                                  <select
                                    value={selectedSection.ctaHref || "/shop"}
                                    onChange={(e) => updateSelected({ ctaHref: e.target.value })}
                                    className={inputClass}
                                  >
                                    {quickLinks.map((ql) => (
                                      <option key={ql.url} value={ql.url}>
                                        {ql.label}
                                      </option>
                                    ))}
                                  </select>
                                </Field>
                              </div>
                            </div>
                          )}

                          {/* Countdown Date Picker */}
                          {selectedSection.type === "PROMO_BANNER" && (
                            <Field label="Countdown Timer Ends At">
                              <input
                                type="datetime-local"
                                value={(selectedSection.countdownEndsAt || "").slice(0, 16)}
                                onChange={(e) => updateSelected({ countdownEndsAt: e.target.value || undefined })}
                                className={inputClass}
                              />
                            </Field>
                          )}

                          {/* ALL PRODUCT SECTIONS: FILTER + HANDPICKED + CARD BUTTON TEXT */}
                          {(selectedSection.type === "PRODUCT_SLIDER" ||
                            selectedSection.type === "PRODUCT_GRID" ||
                            selectedSection.type === "TOP_SELLING" ||
                            selectedSection.type === "COMBO_DEALS" ||
                            selectedSection.type === "JUST_FOR_YOU") && (
                            <div className="space-y-3 pt-2 border-t">
                              <div className="text-[11px] bg-amber-50 border border-amber-200 rounded-lg p-2 text-amber-950">
                                <strong>Tip:</strong> Click any Product Card on the canvas to edit its Price, Photo, Title, or Stock right here!
                              </div>

                              {(selectedSection.type === "PRODUCT_SLIDER" || selectedSection.type === "PRODUCT_GRID") && (
                                <Field label="Auto-Filter by Category">
                                  <select
                                    value={selectedSection.categorySlug || ""}
                                    onChange={(e) =>
                                      updateSelected({
                                        categorySlug: e.target.value || undefined,
                                        sectionKey: e.target.value ? undefined : selectedSection.sectionKey,
                                        viewAllHref: e.target.value ? `/collections/${e.target.value}` : "/shop",
                                      })
                                    }
                                    className={inputClass}
                                  >
                                    <option value="">Any Category</option>
                                    {categories.map((c) => (
                                      <option key={c.id} value={c.slug}>
                                        {c.parentId ? `↳ ${c.name}` : c.name}
                                      </option>
                                    ))}
                                  </select>
                                </Field>
                              )}

                              <div className="grid grid-cols-2 gap-2">
                                <Field label="Filter by Badge">
                                  <select
                                    value={selectedSection.flag || ""}
                                    onChange={(e) => updateSelected({ flag: e.target.value || undefined })}
                                    className={inputClass}
                                  >
                                    <option value="">All Products</option>
                                    <option value="best-selling">Best Selling</option>
                                    <option value="flash-sale">Flash Sale</option>
                                    <option value="offered">Discount / Offered</option>
                                    <option value="new-arrival">New Arrivals</option>
                                    <option value="organic">Organic Certified</option>
                                    <option value="combo">Combo Packs</option>
                                  </select>
                                </Field>
                                <Field label="Max Products">
                                  <input
                                    type="number"
                                    min={1}
                                    max={30}
                                    value={selectedSection.limit || 8}
                                    onChange={(e) => updateSelected({ limit: Number(e.target.value) || 8 })}
                                    className={inputClass}
                                  />
                                </Field>
                              </div>

                              <div className="grid grid-cols-2 gap-2">
                                {selectedSection.type === "PRODUCT_GRID" && (
                                  <Field label="Columns (Desktop)">
                                    <select
                                      value={selectedSection.columns || 4}
                                      onChange={(e) =>
                                        updateSelected({ columns: Number(e.target.value) as 2 | 3 | 4 | 5 | 6 })
                                      }
                                      className={inputClass}
                                    >
                                      <option value={2}>2 Columns</option>
                                      <option value={3}>3 Columns</option>
                                      <option value={4}>4 Columns</option>
                                      <option value={5}>5 Columns</option>
                                      <option value={6}>6 Columns</option>
                                    </select>
                                  </Field>
                                )}
                                <Field label="Card Button Label">
                                  <input
                                    value={selectedSection.cardButtonText || ""}
                                    onChange={(e) => updateSelected({ cardButtonText: e.target.value || undefined })}
                                    placeholder={settings.addToCartText || "Add To Cart"}
                                    className={inputClass}
                                  />
                                </Field>
                              </div>

                              <Field label="'View All' Link Destination">
                                <select
                                  value={selectedSection.viewAllHref || "/shop"}
                                  onChange={(e) => updateSelected({ viewAllHref: e.target.value })}
                                  className={inputClass}
                                >
                                  {quickLinks.map((ql) => (
                                    <option key={ql.url} value={ql.url}>
                                      {ql.label}
                                    </option>
                                  ))}
                                </select>
                              </Field>

                              {/* Handpicked Product Pinning & Exact Reordering */}
                              <HandpickedProductsPicker
                                products={products}
                                selectedIds={selectedSection.productIds || []}
                                onChangeIds={(ids) => updateSelected({ productIds: ids.length ? ids : undefined })}
                              />
                            </div>
                          )}

                          {/* Multi-Column / Image Gallery / Trust Bar / FAQ Items */}
                          {(selectedSection.type === "MULTI_COLUMN" ||
                            selectedSection.type === "IMAGE_GALLERY" ||
                            selectedSection.type === "TRUST_BAR" ||
                            selectedSection.type === "FAQ_ACCORDION") && (
                            <div className="space-y-2.5 pt-2 border-t">
                              {(selectedSection.type === "MULTI_COLUMN" || selectedSection.type === "IMAGE_GALLERY") && (
                                <Field label="Columns Per Row">
                                  <select
                                    value={selectedSection.columns || (selectedSection.type === "IMAGE_GALLERY" ? 2 : 3)}
                                    onChange={(e) =>
                                      updateSelected({ columns: Number(e.target.value) as 1 | 2 | 3 | 4 })
                                    }
                                    className={inputClass}
                                  >
                                    {selectedSection.type === "IMAGE_GALLERY" && <option value={1}>1 Wide Banner</option>}
                                    <option value={2}>2 Columns</option>
                                    <option value={3}>3 Columns</option>
                                    <option value={4}>4 Columns</option>
                                  </select>
                                </Field>
                              )}

                              <div className="flex items-center justify-between">
                                <span className="font-extrabold text-[#1e1e1e]">
                                  {selectedSection.type === "FAQ_ACCORDION" ? "Questions & Answers" : "Cards / Items"} (
                                  {(selectedSection.items || []).length})
                                </span>
                                <Button
                                  variant="secondary"
                                  size="sm"
                                  icon={Plus}
                                  onClick={() => {
                                    const newItem: PageBlockCardItem =
                                      selectedSection.type === "FAQ_ACCORDION"
                                        ? { id: `q-${Date.now()}`, title: "New Question?", subtitle: "Write the answer here." }
                                        : {
                                            id: `c-${Date.now()}`,
                                            title: "New Card Title",
                                            subtitle: "Short description",
                                            imageUrl:
                                              selectedSection.type === "TRUST_BAR"
                                                ? undefined
                                                : "/media/banners/IVSLi1794206372-500x410.jpg",
                                          };
                                    updateSelected({ items: [...(selectedSection.items || []), newItem] });
                                  }}
                                >
                                  Add Item
                                </Button>
                              </div>

                              <div className="space-y-2 max-h-64 overflow-y-auto pr-0.5">
                                {(selectedSection.items || []).map((it, idx) => (
                                  <div key={it.id || idx} className="p-2.5 rounded-xl bg-gray-50 border space-y-1.5">
                                    <div className="flex items-center justify-between gap-2">
                                      <input
                                        value={it.title}
                                        onChange={(e) => {
                                          const next = [...(selectedSection.items || [])];
                                          next[idx] = { ...it, title: e.target.value };
                                          updateSelected({ items: next });
                                        }}
                                        className="flex-1 border rounded px-2 py-1 bg-white font-bold"
                                      />
                                      <button
                                        type="button"
                                        onClick={() =>
                                          updateSelected({
                                            items: (selectedSection.items || []).filter((_, i) => i !== idx),
                                          })
                                        }
                                        className="text-rose-500 p-1"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                    <textarea
                                      rows={2}
                                      value={it.subtitle || ""}
                                      onChange={(e) => {
                                        const next = [...(selectedSection.items || [])];
                                        next[idx] = { ...it, subtitle: e.target.value };
                                        updateSelected({ items: next });
                                      }}
                                      placeholder="Description / Answer"
                                      className="w-full border rounded px-2 py-1 bg-white text-[11px]"
                                    />
                                    {(selectedSection.type === "MULTI_COLUMN" || selectedSection.type === "IMAGE_GALLERY") && (
                                      <div className="flex gap-1.5">
                                        <select
                                          value={it.ctaHref || ""}
                                          onChange={(e) => {
                                            const next = [...(selectedSection.items || [])];
                                            next[idx] = {
                                              ...it,
                                              ctaHref: e.target.value || undefined,
                                              ctaText: it.ctaText || "Explore",
                                            };
                                            updateSelected({ items: next });
                                          }}
                                          className="flex-1 border rounded px-2 py-1 bg-white text-[10px]"
                                        >
                                          <option value="">No Button Link</option>
                                          {quickLinks.map((ql) => (
                                            <option key={ql.url} value={ql.url}>
                                              {ql.label}
                                            </option>
                                          ))}
                                        </select>
                                        <Button
                                          variant="secondary"
                                          size="sm"
                                          icon={ImageIcon}
                                          onClick={() =>
                                            setMediaPickerCallback(() => (url: string) => {
                                              const next = [...(selectedSection.items || [])];
                                              next[idx] = { ...it, imageUrl: url };
                                              updateSelected({ items: next });
                                            })
                                          }
                                        >
                                          Photo
                                        </Button>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {selectedSection.type === "RICH_TEXT" && (
                            <div className="space-y-2 pt-2 border-t">
                              <div className="text-[11px] text-gray-500">
                                Highlight any words on the canvas for Bold / Color / Highlight / Link, or insert blocks:
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                <Button
                                  variant="secondary"
                                  size="sm"
                                  icon={Heading2}
                                  onClick={() =>
                                    updateSelected({
                                      htmlContent: `${selectedSection.htmlContent || ""}<h2>New Subheading</h2>`,
                                    })
                                  }
                                >
                                  + Heading
                                </Button>
                                <Button
                                  variant="secondary"
                                  size="sm"
                                  icon={Bold}
                                  onClick={() =>
                                    updateSelected({
                                      htmlContent: `${selectedSection.htmlContent || ""}<p><strong>Key point:</strong> Write details here.</p>`,
                                    })
                                  }
                                >
                                  + Paragraph
                                </Button>
                                <Button
                                  variant="secondary"
                                  size="sm"
                                  icon={List}
                                  onClick={() =>
                                    updateSelected({
                                      htmlContent: `${selectedSection.htmlContent || ""}<ul><li>Bullet item 1</li><li>Bullet item 2</li></ul>`,
                                    })
                                  }
                                >
                                  + Bullet List
                                </Button>
                              </div>
                            </div>
                          )}

                          {selectedSection.type === "VIDEO_SPOTLIGHT" && (
                            <Field label="YouTube Embed URL">
                              <input
                                value={selectedSection.videoUrl || ""}
                                onChange={(e) => updateSelected({ videoUrl: e.target.value })}
                                placeholder="https://www.youtube.com/embed/..."
                                className={`${inputClass} font-mono`}
                              />
                            </Field>
                          )}

                          {selectedSection.type === "SPACER_DIVIDER" && (
                            <div className="space-y-2.5">
                              <Field label={`Vertical Height: ${selectedSection.minHeight || 36}px`}>
                                <input
                                  type="range"
                                  min={8}
                                  max={160}
                                  value={selectedSection.minHeight || 36}
                                  onChange={(e) => updateSelected({ minHeight: Number(e.target.value) })}
                                  className="w-full accent-[#ff9149]"
                                />
                              </Field>
                              <div className="grid grid-cols-2 gap-2">
                                <Field label="Line Thickness (px)">
                                  <input
                                    type="number"
                                    min={0}
                                    max={8}
                                    value={selectedSection.borderWidth ?? 1}
                                    onChange={(e) => updateSelected({ borderWidth: Number(e.target.value) })}
                                    className={inputClass}
                                  />
                                </Field>
                                <Field label="Line Color">
                                  <input
                                    type="color"
                                    value={selectedSection.borderColor || "#e5e7eb"}
                                    onChange={(e) => updateSelected({ borderColor: e.target.value })}
                                    className="w-full h-9 rounded border cursor-pointer"
                                  />
                                </Field>
                              </div>
                            </div>
                          )}

                          {selectedSection.type === "FREEFORM_CANVAS" && (
                            <div className="p-3 rounded-xl bg-orange-50/70 border border-orange-200 space-y-2.5">
                              <div className="font-extrabold text-[#1e1e1e]">Figma Artboard Settings</div>
                              <div className="grid grid-cols-2 gap-2">
                                <Field label="Desktop Height (px)">
                                  <input
                                    type="number"
                                    min={160}
                                    max={1400}
                                    value={selectedSection.canvasHeight || 440}
                                    onChange={(e) => updateSelected({ canvasHeight: Number(e.target.value) || 440 })}
                                    className={inputClass}
                                  />
                                </Field>
                                <Field label="Mobile Height (px)">
                                  <input
                                    type="number"
                                    min={200}
                                    max={1600}
                                    value={selectedSection.mobileCanvasHeight || 580}
                                    onChange={(e) => updateSelected({ mobileCanvasHeight: Number(e.target.value) || 580 })}
                                    className={inputClass}
                                  />
                                </Field>
                              </div>
                              <Button
                                variant="secondary"
                                size="sm"
                                icon={ImageIcon}
                                className="w-full"
                                onClick={() =>
                                  setMediaPickerCallback(() => (url: string) => updateSelected({ bgImage: url }))
                                }
                              >
                                Set Artboard Background Image
                              </Button>
                              <p className="text-[11px] text-gray-600">
                                Click any element to drag, 8-corner resize, rotate, or press Arrow keys to nudge by 1px!
                              </p>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  ) : (
                    <div className="text-center text-gray-400 py-10">
                      Click Header, Footer, or any Section / Card on your live page to edit it.
                    </div>
                  )}
                </>
              )}

              {/* ==================== TAB 2: TYPOGRAPHY, GRADIENTS, SPACING & VISIBILITY ==================== */}
              {inspectorTab === "style" &&
                (selectedSection ? (
                  <div className="space-y-4">
                    {/* Typography Controls */}
                    <div className="space-y-2.5 pb-3 border-b">
                      <div className="text-[11px] font-extrabold text-[#1e1e1e]">Typography &amp; Font</div>
                      <Field label="Section Font Family">
                        <select
                          value={selectedSection.fontFamily || ""}
                          onChange={(e) => updateSelected({ fontFamily: e.target.value || undefined })}
                          className={inputClass}
                        >
                          <option value="">Store Default Font</option>
                          {FONT_STACKS.map((f) => (
                            <option key={f.label} value={f.value}>
                              {f.label}
                            </option>
                          ))}
                        </select>
                      </Field>
                      <div className="grid grid-cols-2 gap-2">
                        <Field label={`Heading Size: ${selectedSection.headingSize || "Auto"}`}>
                          <input
                            type="range"
                            min={16}
                            max={56}
                            value={selectedSection.headingSize || 24}
                            onChange={(e) => updateSelected({ headingSize: Number(e.target.value) })}
                            className="w-full accent-[#ff9149]"
                          />
                        </Field>
                        <Field label={`Subtitle Size: ${selectedSection.subtitleSize || "Auto"}`}>
                          <input
                            type="range"
                            min={11}
                            max={24}
                            value={selectedSection.subtitleSize || 14}
                            onChange={(e) => updateSelected({ subtitleSize: Number(e.target.value) })}
                            className="w-full accent-[#ff9149]"
                          />
                        </Field>
                      </div>
                    </div>

                    {/* Background Color + Gradients */}
                    <div>
                      <div className="text-[11px] font-bold text-gray-700 mb-1.5">Background Color</div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <input
                          type="color"
                          value={selectedSection.bgColor && selectedSection.bgColor.startsWith("#") ? selectedSection.bgColor : "#ffffff"}
                          onChange={(e) => updateSelected({ bgColor: e.target.value, bgGradient: undefined })}
                          className="w-7 h-7 rounded cursor-pointer border"
                        />
                        {COLOR_SWATCHES.map((sw) => (
                          <button
                            key={sw}
                            type="button"
                            onClick={() => updateSelected({ bgColor: sw, bgGradient: undefined })}
                            style={{ backgroundColor: sw }}
                            className="w-6 h-6 rounded-full border border-gray-300 hover:scale-110 transition"
                          />
                        ))}
                      </div>
                    </div>

                    <Field label="Or Gradient Preset">
                      <select
                        value={selectedSection.bgGradient || ""}
                        onChange={(e) => updateSelected({ bgGradient: e.target.value || undefined })}
                        className={inputClass}
                      >
                        {GRADIENT_PRESETS.map((g) => (
                          <option key={g.label} value={g.value}>
                            {g.label}
                          </option>
                        ))}
                      </select>
                    </Field>

                    <div className="grid grid-cols-2 gap-3">
                      <Field label="Text Color">
                        <input
                          type="color"
                          value={selectedSection.textColor || "#1e1e1e"}
                          onChange={(e) => updateSelected({ textColor: e.target.value })}
                          className="w-full h-9 rounded-lg border cursor-pointer"
                        />
                      </Field>
                      <Field label="Accent / Button Color">
                        <input
                          type="color"
                          value={selectedSection.accentColor || settings.primaryColor}
                          onChange={(e) => updateSelected({ accentColor: e.target.value })}
                          className="w-full h-9 rounded-lg border cursor-pointer"
                        />
                      </Field>
                    </div>

                    <Field label="Container Width">
                      <select
                        value={selectedSection.containerWidth || "contained"}
                        onChange={(e) =>
                          updateSelected({ containerWidth: e.target.value as HomepageSectionConfig["containerWidth"] })
                        }
                        className={inputClass}
                      >
                        <option value="contained">Standard Store Container (1320px)</option>
                        <option value="full">Edge-to-Edge Full Width</option>
                        <option value="narrow">Narrow Editorial Width (896px)</option>
                      </select>
                    </Field>

                    <div>
                      <div className="text-[11px] font-bold text-gray-700 mb-1">Text Alignment</div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(
                          [
                            ["left", AlignLeft, "Left"],
                            ["center", AlignCenter, "Center"],
                            ["right", AlignRight, "Right"],
                          ] as const
                        ).map(([al, Icon, lbl]) => (
                          <button
                            key={al}
                            type="button"
                            onClick={() => updateSelected({ alignment: al })}
                            className={`py-1.5 rounded-lg border font-bold inline-flex items-center justify-center gap-1 ${
                              (selectedSection.alignment || "left") === al
                                ? "border-[#ff9149] bg-[#FFF4EB] text-[#ff9149]"
                                : "border-gray-200 text-gray-600"
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" /> {lbl}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2 border-t">
                      <Field label={`Top Padding: ${selectedSection.paddingTop ?? selectedSection.paddingY ?? 16}px`}>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          step={4}
                          value={selectedSection.paddingTop ?? selectedSection.paddingY ?? 16}
                          onChange={(e) => updateSelected({ paddingTop: Number(e.target.value) })}
                          className="w-full accent-[#ff9149]"
                        />
                      </Field>
                      <Field label={`Bottom Padding: ${selectedSection.paddingBottom ?? selectedSection.paddingY ?? 16}px`}>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          step={4}
                          value={selectedSection.paddingBottom ?? selectedSection.paddingY ?? 16}
                          onChange={(e) => updateSelected({ paddingBottom: Number(e.target.value) })}
                          className="w-full accent-[#ff9149]"
                        />
                      </Field>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <Field label={`Corner Radius: ${selectedSection.borderRadius ?? 16}px`}>
                        <input
                          type="range"
                          min={0}
                          max={36}
                          step={2}
                          value={selectedSection.borderRadius ?? 16}
                          onChange={(e) => updateSelected({ borderRadius: Number(e.target.value) })}
                          className="w-full accent-[#ff9149]"
                        />
                      </Field>
                      <Field label="Box Shadow">
                        <select
                          value={selectedSection.shadow || "none"}
                          onChange={(e) => updateSelected({ shadow: e.target.value as HomepageSectionConfig["shadow"] })}
                          className={inputClass}
                        >
                          <option value="none">None</option>
                          <option value="sm">Subtle</option>
                          <option value="md">Medium</option>
                          <option value="lg">Deep</option>
                        </select>
                      </Field>
                    </div>

                    <Field label="Section Anchor ID (e.g. offers -> link to #offers)">
                      <input
                        value={selectedSection.anchorId || ""}
                        onChange={(e) => updateSelected({ anchorId: e.target.value.replace(/^#/, "") || undefined })}
                        placeholder="offers"
                        className={`${inputClass} font-mono`}
                      />
                    </Field>

                    <div className="space-y-2 pt-2 border-t">
                      <div className="text-[11px] font-bold text-gray-700">Responsive Visibility</div>
                      <Toggle
                        checked={Boolean(selectedSection.hideOnMobile)}
                        onChange={(v) => updateSelected({ hideOnMobile: v })}
                        label="Hide on Mobile Phones"
                      />
                      <Toggle
                        checked={Boolean(selectedSection.hideOnTablet)}
                        onChange={(v) => updateSelected({ hideOnTablet: v })}
                        label="Hide on Tablets"
                      />
                      <Toggle
                        checked={Boolean(selectedSection.hideOnDesktop)}
                        onChange={(v) => updateSelected({ hideOnDesktop: v })}
                        label="Hide on Desktop Computers"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-gray-400 py-10">Select a section on the page to customize its typography &amp; spacing.</div>
                ))}

              {/* ==================== TAB 3: PAGE SEO, PRODUCT CARD DESIGN & GLOBAL THEME ==================== */}
              {inspectorTab === "theme" && (
                <div className="space-y-4">
                  {activeTarget.startsWith("page:") && (
                    <div className="p-3.5 rounded-xl bg-[#FFF4EB]/60 border border-[#ff9149]/30 space-y-2.5">
                      <div className="font-extrabold text-[#1e1e1e] flex items-center justify-between">
                        <span className="inline-flex items-center gap-1">
                          <Globe className="w-3.5 h-3.5 text-[#ff9149]" /> Page Info &amp; Google SEO
                        </span>
                        <Button variant="danger" size="sm" icon={Trash2} onClick={handleDeleteCurrentPage}>
                          Delete Page
                        </Button>
                      </div>
                      <Field label="Page Title">
                        <input
                          value={pageMeta.title}
                          onChange={(e) => setPageMeta((m) => ({ ...m, title: e.target.value }))}
                          className={inputClass}
                        />
                      </Field>
                      <Field label="Page URL Slug (/page/...)">
                        <input
                          value={pageMeta.slug}
                          onChange={(e) => setPageMeta((m) => ({ ...m, slug: e.target.value }))}
                          className={`${inputClass} font-mono`}
                        />
                      </Field>
                      <Field label="Show Link Under Footer Column">
                        <select
                          value={pageMeta.groupName}
                          onChange={(e) => setPageMeta((m) => ({ ...m, groupName: e.target.value }))}
                          className={inputClass}
                        >
                          <option value="Information">{settings.footerCol1Title || "Information"}</option>
                          <option value="Support">{settings.footerCol3Title || "Support"}</option>
                          <option value="Consumer Policy">{settings.footerCol4Title || "Consumer Policy"}</option>
                        </select>
                      </Field>
                      <Field label="Google Search Description">
                        <textarea
                          rows={2}
                          value={pageMeta.metaDesc}
                          onChange={(e) => setPageMeta((m) => ({ ...m, metaDesc: e.target.value }))}
                          className={inputClass}
                        />
                      </Field>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <div className="font-extrabold text-[#1e1e1e]">1-Click Website Theme Presets</div>
                    {THEME_PRESETS.map((pr) => (
                      <button
                        key={pr.name}
                        type="button"
                        onClick={() =>
                          setSettings((s) => ({
                            ...s,
                            primaryColor: pr.primary,
                            secondaryColor: pr.secondary,
                            canvasColor: pr.canvas,
                            headerStyle: pr.headerStyle,
                            cardStyle: pr.cardStyle,
                            footerStyle: pr.footerStyle,
                          }))
                        }
                        className="w-full p-2.5 rounded-xl border hover:border-[#ff9149] text-left flex items-center justify-between"
                      >
                        <span className="font-bold text-[#1e1e1e]">{pr.name}</span>
                        <span className="flex gap-1">
                          <span className="w-4 h-4 rounded-full border" style={{ backgroundColor: pr.primary }} />
                          <span className="w-4 h-4 rounded-full border" style={{ backgroundColor: pr.secondary }} />
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2 border-t">
                    <Field label="Brand Color">
                      <input
                        type="color"
                        value={settings.primaryColor}
                        onChange={(e) => setSettings((s) => ({ ...s, primaryColor: e.target.value }))}
                        className="w-full h-8 rounded border cursor-pointer"
                      />
                    </Field>
                    <Field label="Nav Bar">
                      <input
                        type="color"
                        value={settings.secondaryColor}
                        onChange={(e) => setSettings((s) => ({ ...s, secondaryColor: e.target.value }))}
                        className="w-full h-8 rounded border cursor-pointer"
                      />
                    </Field>
                    <Field label="Page Bg">
                      <input
                        type="color"
                        value={settings.canvasColor}
                        onChange={(e) => setSettings((s) => ({ ...s, canvasColor: e.target.value }))}
                        className="w-full h-8 rounded border cursor-pointer"
                      />
                    </Field>
                  </div>

                  {/* Global Product Card Design & Button Text */}
                  <div className="space-y-2.5 pt-2 border-t">
                    <div className="font-extrabold text-[#1e1e1e]">Global Product Card Design</div>
                    <Field label="Product Card Frame Style">
                      <select
                        value={settings.cardStyle || "style-6"}
                        onChange={(e) => setSettings((s) => ({ ...s, cardStyle: e.target.value }))}
                        className={inputClass}
                      >
                        <option value="style-6">Adi Swad Signature Outlined (Style 6)</option>
                        <option value="style-4">Modern Elevated Soft Shadow (Style 4)</option>
                        <option value="style-2">Minimal Clean Border (Style 2)</option>
                      </select>
                    </Field>
                    <div className="grid grid-cols-2 gap-2">
                      <Field label="Add-To-Cart Button Text">
                        <input
                          value={settings.addToCartText || "Add To Cart"}
                          onChange={(e) => setSettings((s) => ({ ...s, addToCartText: e.target.value }))}
                          className={inputClass}
                        />
                      </Field>
                      <Field label="Buy Now Button Text">
                        <input
                          value={settings.buyNowText || "Buy now"}
                          onChange={(e) => setSettings((s) => ({ ...s, buyNowText: e.target.value }))}
                          className={inputClass}
                        />
                      </Field>
                    </div>
                  </div>

                  <Button
                    variant="secondary"
                    size="sm"
                    icon={RotateCcw}
                    className="w-full"
                    onClick={() =>
                      setSettings((s) => ({
                        ...s,
                        primaryColor: "#ff9149",
                        secondaryColor: "#1e1e1e",
                        canvasColor: "#FDF6EE",
                        headerStyle: "style-7",
                        cardStyle: "style-6",
                        footerStyle: "style-3",
                      }))
                    }
                  >
                    Reset Official Adi Swad Colors
                  </Button>

                  {/* Backup Snapshots */}
                  <div className="pt-3 border-t space-y-2">
                    <div className="font-extrabold text-[#1e1e1e] flex items-center gap-1">
                      <History className="w-3.5 h-3.5 text-[#ff9149]" /> Page Version Backups
                    </div>
                    <div className="flex gap-1.5">
                      <input
                        value={snapshotName}
                        onChange={(e) => setSnapshotName(e.target.value)}
                        placeholder="Backup name..."
                        className={inputClass}
                      />
                      <Button variant="dark" size="sm" onClick={handleSaveSnapshot}>
                        Save
                      </Button>
                    </div>
                    <div className="space-y-1.5 max-h-44 overflow-y-auto">
                      {snapshots.map((snap) => (
                        <div key={snap.id} className="p-2 rounded-lg border bg-gray-50 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="font-bold truncate">{snap.name}</div>
                            <div className="text-[10px] text-gray-400">{new Date(snap.createdAt).toLocaleDateString()}</div>
                          </div>
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => {
                              if (Array.isArray(snap.sections)) commitSections(snap.sections);
                              showToast(`Loaded "${snap.name}" — click Publish Changes to make live`, "info");
                            }}
                          >
                            Load
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ==================== "+ ADD SECTION" VISUAL BLOCK PICKER MODAL ==================== */}
      <Modal
        open={addModalAt !== null}
        onClose={() => setAddModalAt(null)}
        size="xl"
        title="Add a Visual Section to Your Page"
      >
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setAddCatFilter("all")}
              className={`px-3 py-1.5 rounded-lg font-bold ${
                addCatFilter === "all" ? "bg-[#1e1e1e] text-white" : "bg-gray-100 text-gray-700"
              }`}
            >
              All Blocks ({VISUAL_BLOCK_CATALOG.length})
            </button>
            {BLOCK_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setAddCatFilter(c.id)}
                className={`px-3 py-1.5 rounded-lg font-bold ${
                  addCatFilter === c.id ? "bg-[#1e1e1e] text-white" : "bg-gray-100 text-gray-700"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[58vh] overflow-y-auto pr-1">
            {VISUAL_BLOCK_CATALOG.filter((b) => addCatFilter === "all" || b.category === addCatFilter).map((block) => (
              <button
                key={block.type}
                type="button"
                onClick={() => insertBlock(block.factory, addModalAt ?? undefined)}
                className="p-4 rounded-2xl border border-gray-200 hover:border-[#ff9149] hover:bg-[#FFF4EB]/60 text-left flex flex-col justify-between gap-3 transition group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-sm text-[#1e1e1e] group-hover:text-[#b84e0a]">{block.label}</span>
                    <Plus className="w-4 h-4 text-[#ff9149] shrink-0" />
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">{block.desc}</p>
                </div>
                <Badge tone="gray">{block.category.toUpperCase()}</Badge>
              </button>
            ))}
          </div>
        </div>
      </Modal>

      {/* ==================== "+ CREATE NEW PAGE" MODAL ==================== */}
      <Modal
        open={newPageOpen}
        onClose={() => setNewPageOpen(false)}
        size="lg"
        title="Create a New Storefront Page"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setNewPageOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" disabled={!newPageForm.title.trim()} onClick={() => handleCreateNewPage()}>
              Create Page &amp; Open Visual Editor
            </Button>
          </div>
        }
      >
        <form onSubmit={handleCreateNewPage} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field label="Page Name *" hint="e.g. Winter Honey Festival, Corporate Gifts, Wholesale">
              <input
                required
                value={newPageForm.title}
                onChange={(e) =>
                  setNewPageForm((f) => ({
                    ...f,
                    title: e.target.value,
                    slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
                  }))
                }
                placeholder="Winter Honey Festival"
                className={inputClass}
              />
            </Field>
            <Field label="Page Link (/page/...)" hint="Auto-generated from your page name">
              <input
                required
                value={newPageForm.slug}
                onChange={(e) => setNewPageForm((f) => ({ ...f, slug: e.target.value }))}
                placeholder="winter-honey-festival"
                className={`${inputClass} font-mono`}
              />
            </Field>
          </div>

          <Field label="Footer Navigation Group">
            <select
              value={newPageForm.groupName}
              onChange={(e) => setNewPageForm((f) => ({ ...f, groupName: e.target.value }))}
              className={inputClass}
            >
              <option value="Information">{settings.footerCol1Title || "Information"}</option>
              <option value="Support">{settings.footerCol3Title || "Support"}</option>
              <option value="Consumer Policy">{settings.footerCol4Title || "Consumer Policy"}</option>
            </select>
          </Field>

          <div>
            <div className="text-[11px] font-bold text-gray-700 mb-2">Choose a Starting Page Layout</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {FULL_PAGE_TEMPLATES.map((tpl) => {
                const active = newPageForm.templateId === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() =>
                      setNewPageForm((f) => ({ ...f, templateId: tpl.id, groupName: tpl.defaultGroup }))
                    }
                    className={`p-3 rounded-xl border text-left transition ${
                      active ? "border-[#ff9149] bg-[#FFF4EB] ring-1 ring-[#ff9149]" : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="font-extrabold text-[#1e1e1e]">{tpl.name}</div>
                    <div className="text-[11px] text-gray-500 mt-0.5">{tpl.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </form>
      </Modal>

      {/* ==================== VISUAL MEDIA GALLERY PICKER MODAL ==================== */}
      <Modal
        open={Boolean(mediaPickerCallback)}
        onClose={() => setMediaPickerCallback(null)}
        size="lg"
        title="Choose Photo From Store Media Library or Upload"
      >
        <div className="space-y-4 text-xs">
          <label className="w-full py-3 rounded-xl border-2 border-dashed border-[#ff9149] bg-[#FFF4EB]/50 text-[#b84e0a] font-extrabold cursor-pointer flex items-center justify-center gap-2 hover:bg-[#FFF4EB]">
            <Upload className="w-4 h-4" /> Upload New Image From Your Computer
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const url = await uploadAdminImage(file, "banners");
                mediaPickerCallback?.(url);
                setMediaPickerCallback(null);
              }}
            />
          </label>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-80 overflow-y-auto">
            {[
              ...STOCK_MEDIA_LIBRARY,
              ...products.slice(0, 9).map((p) => ({ label: p.name, url: p.thumbnail })),
            ].map((m, idx) => (
              <button
                key={`${m.url}-${idx}`}
                type="button"
                onClick={() => {
                  mediaPickerCallback?.(m.url);
                  setMediaPickerCallback(null);
                }}
                className="rounded-xl border border-gray-200 hover:border-[#ff9149] overflow-hidden text-left group"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={resolveImageUrl(m.url)} alt={m.label} className="w-full h-24 object-cover" />
                <div className="p-2 font-semibold truncate text-[11px] group-hover:text-[#ff9149]">{m.label}</div>
              </button>
            ))}
          </div>
        </div>
      </Modal>

      {/* Create Ad Campaign Drawer */}
      <Drawer
        open={newCampaignOpen}
        onClose={() => setNewCampaignOpen(false)}
        title="Create 1-Step Ad Campaign Funnel"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setNewCampaignOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => handleCreateCampaign()}>
              Publish Funnel
            </Button>
          </div>
        }
      >
        <form onSubmit={handleCreateCampaign} className="space-y-3 text-xs">
          <Field label="Headline *">
            <input
              required
              value={newCampaign.title}
              onChange={(e) => setNewCampaign((c) => ({ ...c, title: e.target.value }))}
              className={inputClass}
            />
          </Field>
          <Field label="URL Slug *">
            <input
              required
              value={newCampaign.slug}
              onChange={(e) => setNewCampaign((c) => ({ ...c, slug: e.target.value }))}
              className={`${inputClass} font-mono`}
            />
          </Field>
          <Field label="Featured Product">
            <select
              value={newCampaign.productId}
              onChange={(e) => setNewCampaign((c) => ({ ...c, productId: e.target.value }))}
              className={inputClass}
            >
              <option value="">Select Product...</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({formatTaka(p.price)})
                </option>
              ))}
            </select>
          </Field>
          <Field label="Key Benefits (1 per line)">
            <textarea
              rows={4}
              value={newCampaign.benefitsText}
              onChange={(e) => setNewCampaign((c) => ({ ...c, benefitsText: e.target.value }))}
              className={inputClass}
            />
          </Field>
        </form>
      </Drawer>
    </div>
  );
}
