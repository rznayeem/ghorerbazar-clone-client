"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Barcode,
  DollarSign,
  Download,
  Edit,
  FileSpreadsheet,
  Layers,
  Package,
  Percent,
  Plus,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { API_BASE, apiRequest, formatTaka, getStoredToken, uploadAdminImage } from "@/lib/api";
import type { Brand, Category, Product } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import SafeImage from "@/components/storefront/SafeImage";
import {
  Badge,
  Button,
  DataTable,
  Drawer,
  Field,
  Modal,
  PageHeader,
  SegmentedControl,
  StatCard,
  Toggle,
  inputClass,
  useConfirm,
} from "@/components/admin/ui";

const HOME_SECTIONS = [
  { id: "all-natural-honey", label: "All Natural Honey" },
  { id: "premium-dates", label: "Premium Dates" },
  { id: "cooking-essentials", label: "Cooking Essentials" },
  { id: "organic-certified", label: "Organic Certified" },
];

const EMPTY_FORM = {
  name: "",
  slug: "",
  sku: "",
  barcode: "",
  batchNo: "",
  expiryDate: "",
  categoryId: 0,
  subcategoryId: 0,
  brandId: 0,
  price: "",
  regularPrice: "",
  costPrice: "",
  stock: "50",
  maxOrderQty: "20",
  thumbnail: "/media/products/vkVdH1767248022.jpg",
  videoUrl: "",
  shortDesc: "",
  description: "",
  unitLabel: "",
  homeSections: [] as string[],
  isTopSelling: false,
  isBestSelling: false,
  isNewArrival: false,
  isOffered: false,
  isOrganicCertified: false,
  isFlashSale: false,
  isPreOrder: false,
  preOrderExclusive: false,
  isRecommended: true,
  isCombo: false,
  isActive: true,
  sortOrder: "0",
};

export default function AdminProductsPage() {
  const { showToast } = useStore();
  const confirm = useConfirm();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [catFilter, setCatFilter] = useState<number>(0);
  const [stockFilter, setStockFilter] = useState<"all" | "low" | "out" | "inactive">("all");
  const [flagFilter, setFlagFilter] = useState("");

  // Inline quick-edit cell state
  const [inlineCell, setInlineCell] = useState<{ id: number; field: "price" | "stock"; value: string } | null>(null);

  // Bulk operation controls
  const [bulkFlag, setBulkFlag] = useState("isFlashSale");
  const [bulkPct, setBulkPct] = useState("-10");
  const [bulkCatId, setBulkCatId] = useState<number>(0);

  // Product Slide-Over Drawer
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<"basic" | "pricing" | "variants" | "combo">("basic");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Variant & Combo editors
  const [vForm, setVForm] = useState({
    sizeName: "",
    colorName: "",
    colorHex: "#f48721",
    price: "",
    regularPrice: "",
    costPrice: "",
    stock: "25",
    sku: "",
  });
  const [comboRows, setComboRows] = useState<{ componentProductId: number; quantity: number }[]>([]);

  // CSV Modal
  const [csvOpen, setCsvOpen] = useState(false);
  const [csvText, setCsvText] = useState(
    "name,slug,sku,categorySlug,price,regularPrice,costPrice,stock,unitLabel\nPure Sundarban Raw Honey 250g,pure-sundarban-250g,GB-HNY-250,honey-2,650,700,450,40,250g"
  );

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [pRes, cRes, bRes] = await Promise.all([
        apiRequest<{ success: boolean; products: Product[] }>("/api/admin/products"),
        apiRequest<{ success: boolean; categories: Category[] }>("/api/admin/categories"),
        apiRequest<{ success: boolean; brands: Brand[] }>("/api/admin/brands"),
      ]);
      setProducts(pRes.products || []);
      setCategories(cRes.categories || []);
      setBrands(bRes.brands || []);
      if (cRes.categories?.[0]) setBulkCatId((cur) => cur || cRes.categories[0].id);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const topCategories = categories.filter((c) => !c.parentId);
  const subCategories = categories.filter((c) => c.parentId === form.categoryId);

  const filteredRows = useMemo(
    () =>
      products.filter((p) => {
        if (catFilter && p.categoryId !== catFilter && p.subcategoryId !== catFilter) return false;
        if (stockFilter === "low" && p.stock > 15) return false;
        if (stockFilter === "out" && p.stock > 0) return false;
        if (stockFilter === "inactive" && p.isActive) return false;
        if (flagFilter === "flash" && !p.isFlashSale) return false;
        if (flagFilter === "best" && !p.isBestSelling) return false;
        if (flagFilter === "organic" && !p.isOrganicCertified) return false;
        if (flagFilter === "combo" && !p.isCombo) return false;
        return true;
      }),
    [products, catFilter, stockFilter, flagFilter]
  );

  const kpis = useMemo(() => {
    const retailValue = products.reduce((s, p) => s + p.price * Math.max(0, p.stock), 0);
    const margins = products.filter((p) => p.costPrice && p.price > 0).map((p) => ((p.price - p.costPrice!) / p.price) * 100);
    const avgMargin = margins.length ? Math.round(margins.reduce((a, b) => a + b, 0) / margins.length) : 28;
    const lowStock = products.filter((p) => p.stock <= 15).length;
    const totalVariants = products.reduce((s, p) => s + (p.variants?.length || 0), 0);
    return { retailValue, avgMargin, lowStock, totalVariants };
  }, [products]);

  const commitInlineEdit = async () => {
    if (!inlineCell) return;
    const { id, field, value } = inlineCell;
    setInlineCell(null);
    const num = Number(value);
    if (!Number.isFinite(num) || num < 0) return;
    const target = products.find((p) => p.id === id);
    if (!target || target[field] === num) return;

    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, [field]: num } : p)));
    try {
      await apiRequest(`/api/admin/products/${id}`, {
        method: "PUT",
        body: JSON.stringify({ [field]: num }),
      });
      showToast(`Updated ${target.name} ${field} → ${field === "price" ? formatTaka(num) : num}`, "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Inline update failed", "error");
      loadAll();
    }
  };

  const runBulk = async (
    ids: number[],
    body: Record<string, unknown>,
    clear: () => void,
    confirmPrompt?: { title: string; description: string; tone?: "danger" | "primary" }
  ) => {
    if (confirmPrompt && !(await confirm({ ...confirmPrompt, confirmText: "Proceed" }))) return;
    try {
      const res = await apiRequest<{ success: boolean; affected: number; archived?: number[] }>("/api/admin/products/bulk", {
        method: "POST",
        body: JSON.stringify({ productIds: ids, ...body }),
      });
      showToast(
        `Bulk action applied to ${res.affected} SKU(s)${res.archived?.length ? ` (${res.archived.length} archived)` : ""}`,
        "success"
      );
      clear();
      loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Bulk operation failed", "error");
    }
  };

  const openAdd = () => {
    setEditingProduct(null);
    setDrawerTab("basic");
    setComboRows([]);
    setForm({ ...EMPTY_FORM, categoryId: topCategories[0]?.id || 0, brandId: brands[0]?.id || 0 });
    setDrawerOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditingProduct(p);
    setDrawerTab("basic");
    setComboRows((p.comboComponents || []).map((c) => ({ componentProductId: c.componentProductId, quantity: c.quantity })));
    setForm({
      name: p.name,
      slug: p.slug,
      sku: p.sku || "",
      barcode: p.barcode || "",
      batchNo: p.batchNo || "",
      expiryDate: p.expiryDate ? p.expiryDate.slice(0, 10) : "",
      categoryId: p.categoryId,
      subcategoryId: p.subcategoryId || 0,
      brandId: p.brandId || 0,
      price: String(p.price),
      regularPrice: p.regularPrice ? String(p.regularPrice) : "",
      costPrice: p.costPrice ? String(p.costPrice) : "",
      stock: String(p.stock),
      maxOrderQty: String(p.maxOrderQty || 20),
      thumbnail: p.thumbnail,
      videoUrl: p.videoUrl || "",
      shortDesc: p.shortDesc || "",
      description: p.description || "",
      unitLabel: p.unitLabel || "",
      homeSections: Array.isArray(p.homeSections) ? p.homeSections : [],
      isTopSelling: p.isTopSelling,
      isBestSelling: p.isBestSelling,
      isNewArrival: p.isNewArrival,
      isOffered: p.isOffered,
      isOrganicCertified: p.isOrganicCertified,
      isFlashSale: p.isFlashSale,
      isPreOrder: p.isPreOrder,
      preOrderExclusive: p.preOrderExclusive,
      isRecommended: p.isRecommended,
      isCombo: p.isCombo,
      isActive: p.isActive,
      sortOrder: String(p.sortOrder || 0),
    });
    setDrawerOpen(true);
  };

  const handleSave = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name: form.name.trim(),
        slug: form.slug.trim() || form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        sku: form.sku.trim() || null,
        barcode: form.barcode.trim() || null,
        batchNo: form.batchNo.trim() || null,
        expiryDate: form.expiryDate ? new Date(form.expiryDate).toISOString() : null,
        categoryId: Number(form.categoryId),
        subcategoryId: form.subcategoryId ? Number(form.subcategoryId) : null,
        brandId: form.brandId ? Number(form.brandId) : null,
        price: Number(form.price),
        regularPrice: form.regularPrice ? Number(form.regularPrice) : null,
        costPrice: form.costPrice ? Number(form.costPrice) : null,
        stock: Number(form.stock) || 0,
        maxOrderQty: Number(form.maxOrderQty) || 20,
        thumbnail: form.thumbnail.trim(),
        videoUrl: form.videoUrl.trim() || null,
        shortDesc: form.shortDesc || null,
        description: form.description || null,
        unitLabel: form.unitLabel || null,
        homeSections: form.homeSections,
        isTopSelling: form.isTopSelling,
        isBestSelling: form.isBestSelling,
        isNewArrival: form.isNewArrival,
        isOffered: form.isOffered,
        isOrganicCertified: form.isOrganicCertified,
        isFlashSale: form.isFlashSale,
        isPreOrder: form.isPreOrder,
        preOrderExclusive: form.preOrderExclusive,
        isRecommended: form.isRecommended,
        isCombo: form.isCombo,
        isActive: form.isActive,
        sortOrder: Number(form.sortOrder) || 0,
      };
      if (editingProduct) {
        await apiRequest(`/api/admin/products/${editingProduct.id}`, { method: "PUT", body: JSON.stringify(payload) });
        showToast("Product updated!", "success");
      } else {
        await apiRequest("/api/admin/products", { method: "POST", body: JSON.stringify(payload) });
        showToast("Product created!", "success");
      }
      setDrawerOpen(false);
      loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Save failed", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleAddVariant = async () => {
    if (!editingProduct || !vForm.price) return;
    try {
      const nextIdx = (editingProduct.variants?.length || 0) + 1;
      await apiRequest(`/api/admin/products/${editingProduct.id}/variants`, {
        method: "POST",
        body: JSON.stringify({
          colorId: nextIdx,
          sizeId: nextIdx,
          sizeName: vForm.sizeName || null,
          colorName: vForm.colorName || null,
          colorHex: vForm.colorHex || null,
          price: Number(vForm.price),
          regularPrice: vForm.regularPrice ? Number(vForm.regularPrice) : null,
          costPrice: vForm.costPrice ? Number(vForm.costPrice) : null,
          stock: Number(vForm.stock) || 25,
          sku: vForm.sku || null,
        }),
      });
      setVForm({ sizeName: "", colorName: "", colorHex: "#f48721", price: "", regularPrice: "", costPrice: "", stock: "25", sku: "" });
      showToast("Variant added!", "success");
      const refreshed = await apiRequest<{ success: boolean; products: Product[] }>("/api/admin/products");
      setProducts(refreshed.products || []);
      const found = refreshed.products.find((p) => p.id === editingProduct.id);
      if (found) setEditingProduct(found);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to add variant", "error");
    }
  };

  const handleDeleteVariant = async (variantId: number) => {
    if (!editingProduct) return;
    if (!(await confirm({ title: "Delete this variant SKU?", tone: "danger", confirmText: "Delete" }))) return;
    await apiRequest(`/api/admin/variants/${variantId}`, { method: "DELETE" });
    const refreshed = await apiRequest<{ success: boolean; products: Product[] }>("/api/admin/products");
    setProducts(refreshed.products || []);
    const found = refreshed.products.find((p) => p.id === editingProduct.id);
    if (found) setEditingProduct(found);
  };

  const handleSaveCombo = async () => {
    if (!editingProduct) return;
    try {
      await apiRequest(`/api/admin/products/${editingProduct.id}/combo-items`, {
        method: "PUT",
        body: JSON.stringify({ items: comboRows }),
      });
      showToast("Combo bundle components saved!", "success");
      loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Combo save failed", "error");
    }
  };

  const handleServerExportCsv = async () => {
    const token = getStoredToken();
    const res = await fetch(`${API_BASE}/api/admin/export/products.csv`, {
      credentials: "include",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    const text = await res.text();
    const blob = new Blob([text], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ghorerbazar-products.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportCsv = async () => {
    try {
      const res = await apiRequest<{ success: boolean; upserted: number }>("/api/admin/import/products.csv", {
        method: "POST",
        body: JSON.stringify({ csvText }),
      });
      showToast(`Imported/Updated ${res.upserted} products from CSV!`, "success");
      setCsvOpen(false);
      loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "CSV import failed", "error");
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Product Catalog, Variants & Merchandising"
        description="Inline price/stock editing, bulk merchandising & % repricing, EAN-13 barcodes, pack-size variants, and multi-SKU combo bundles."
        icon={Package}
        actions={
          <>
            <Link href="/admin/barcodes">
              <Button variant="secondary" icon={Barcode}>
                Barcode Stickers
              </Button>
            </Link>
            <Button variant="secondary" icon={Download} onClick={handleServerExportCsv}>
              Server CSV
            </Button>
            <Button variant="dark" icon={FileSpreadsheet} onClick={() => setCsvOpen(true)}>
              Import CSV
            </Button>
            <Button variant="primary" icon={Plus} onClick={openAdd}>
              Add Product
            </Button>
          </>
        }
      />

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        <StatCard label="Total SKUs" value={products.length.toLocaleString()} icon={Package} hint={`${products.filter((p) => p.isActive).length} published`} />
        <StatCard label="Retail Stock Value" value={formatTaka(kpis.retailValue)} icon={DollarSign} hint="On-hand units × price" />
        <StatCard label="Avg Gross Margin" value={`${kpis.avgMargin}%`} icon={Percent} hint="Sale vs. COGS" />
        <StatCard label="Low Stock (≤15)" value={String(kpis.lowStock)} icon={AlertTriangle} hint="Needs replenishment" />
        <StatCard label="Pack Variants" value={String(kpis.totalVariants)} icon={Layers} hint="Active child SKUs" />
      </div>

      <DataTable
        rows={filteredRows}
        rowKey={(p) => p.id}
        loading={loading}
        storageKey="products_v5"
        exportFileName="ghorerbazar-catalog"
        searchPlaceholder="Search product name, SKU, EAN-13 barcode… (/)"
        searchFn={(p, q) =>
          p.name.toLowerCase().includes(q) ||
          (p.sku || "").toLowerCase().includes(q) ||
          (p.barcode || "").includes(q) ||
          (p.category?.name || "").toLowerCase().includes(q)
        }
        toolbar={
          <>
            <select
              value={catFilter}
              onChange={(e) => setCatFilter(Number(e.target.value))}
              className="border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold bg-white"
            >
              <option value={0}>All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.parentId ? `↳ ${c.name}` : c.name}
                </option>
              ))}
            </select>
            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value as typeof stockFilter)}
              className="border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold bg-white"
            >
              <option value="all">All Stock</option>
              <option value="low">Low Stock (≤15)</option>
              <option value="out">Out of Stock (0)</option>
              <option value="inactive">Archived / Hidden</option>
            </select>
            <select
              value={flagFilter}
              onChange={(e) => setFlagFilter(e.target.value)}
              className="border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold bg-white"
            >
              <option value="">All Flags</option>
              <option value="flash">Flash Sale</option>
              <option value="best">Best Selling</option>
              <option value="organic">Organic Certified</option>
              <option value="combo">Combo Bundles</option>
            </select>
          </>
        }
        bulkActions={(selected, clear) => {
          const ids = selected.map((p) => p.id);
          return (
            <>
              <Button variant="secondary" size="sm" onClick={() => runBulk(ids, { action: "activate" }, clear)}>
                Publish
              </Button>
              <Button variant="secondary" size="sm" onClick={() => runBulk(ids, { action: "deactivate" }, clear)}>
                Hide
              </Button>
              <select
                value={bulkFlag}
                onChange={(e) => setBulkFlag(e.target.value)}
                className="bg-white text-[#222831] rounded-md px-2 py-1 text-xs font-bold"
              >
                <option value="isFlashSale">Flag: Flash Sale</option>
                <option value="isBestSelling">Flag: Best Selling</option>
                <option value="isOffered">Flag: Offered</option>
                <option value="isOrganicCertified">Flag: Organic</option>
              </select>
              <Button
                variant="primary"
                size="sm"
                icon={Sparkles}
                onClick={() => runBulk(ids, { action: "flag", flag: bulkFlag, value: true }, clear)}
              >
                Set Flag
              </Button>
              <select
                value={bulkPct}
                onChange={(e) => setBulkPct(e.target.value)}
                className="bg-white text-[#222831] rounded-md px-2 py-1 text-xs font-bold"
              >
                <option value="-15">Price -15%</option>
                <option value="-10">Price -10%</option>
                <option value="-5">Price -5%</option>
                <option value="5">Price +5%</option>
                <option value="10">Price +10%</option>
              </select>
              <Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  runBulk(ids, { action: "price_adjust", percent: Number(bulkPct) }, clear, {
                    title: `Adjust price by ${bulkPct}% on ${ids.length} SKU(s)?`,
                    description: "Prices will be rounded to whole Bangladeshi Taka (৳).",
                  })
                }
              >
                Reprice
              </Button>
              {bulkCatId > 0 && (
                <select
                  value={bulkCatId}
                  onChange={(e) => {
                    const cid = Number(e.target.value);
                    setBulkCatId(cid);
                    runBulk(ids, { action: "set_category", categoryId: cid }, clear);
                  }}
                  className="bg-white text-[#222831] rounded-md px-2 py-1 text-xs font-bold"
                >
                  {topCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      Move → {c.name}
                    </option>
                  ))}
                </select>
              )}
              <Button
                variant="danger"
                size="sm"
                icon={Trash2}
                onClick={() =>
                  runBulk(ids, { action: "delete" }, clear, {
                    title: `Delete ${ids.length} product(s)?`,
                    description: "SKUs referenced by historical orders are safely archived instead of breaking foreign keys.",
                    tone: "danger",
                  })
                }
              >
                Delete
              </Button>
            </>
          );
        }}
        columns={[
          {
            key: "product",
            header: "Product & EAN",
            hideable: false,
            sortValue: (p) => p.name,
            cell: (p) => (
              <div className="flex items-center gap-3">
                <SafeImage src={p.thumbnail} alt="" className="w-10 h-10 rounded-lg object-cover border shrink-0" />
                <div className="min-w-0">
                  <div className="font-bold text-[#222831] max-w-[250px] truncate flex items-center gap-1.5">
                    {p.name}
                    {!p.isActive && <Badge tone="gray">Hidden</Badge>}
                  </div>
                  <div className="text-[10px] font-mono text-gray-400">
                    {p.sku || p.slug} {p.barcode ? `• ${p.barcode}` : ""}
                  </div>
                </div>
              </div>
            ),
          },
          {
            key: "category",
            header: "Category / Brand",
            sortValue: (p) => p.category?.name || "",
            cell: (p) => (
              <div>
                <div className="font-semibold text-[#222831]">{p.category?.name || "—"}</div>
                <div className="text-[10.5px] text-gray-400">{p.brand?.name || ""}</div>
              </div>
            ),
          },
          {
            key: "price",
            header: "Sale ৳ (Click to Edit)",
            align: "right",
            sortValue: (p) => p.price,
            cell: (p) =>
              inlineCell?.id === p.id && inlineCell.field === "price" ? (
                <input
                  autoFocus
                  type="number"
                  value={inlineCell.value}
                  onChange={(e) => setInlineCell({ ...inlineCell, value: e.target.value })}
                  onBlur={commitInlineEdit}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") commitInlineEdit();
                    if (e.key === "Escape") setInlineCell(null);
                  }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-24 border-2 border-[#f48721] rounded px-2 py-1 text-right font-extrabold"
                />
              ) : (
                <button
                  type="button"
                  title="Click to edit price inline"
                  onClick={(e) => {
                    e.stopPropagation();
                    setInlineCell({ id: p.id, field: "price", value: String(p.price) });
                  }}
                  className="font-extrabold text-[#f48721] hover:underline"
                >
                  {formatTaka(p.price)}
                </button>
              ),
          },
          {
            key: "margin",
            header: "COGS / Margin",
            align: "right",
            sortValue: (p) => (p.costPrice && p.price ? ((p.price - p.costPrice) / p.price) * 100 : 0),
            cell: (p) => {
              const m = p.costPrice && p.price > 0 ? Math.round(((p.price - p.costPrice) / p.price) * 100) : null;
              return (
                <div className="text-[11px]">
                  <span className="text-gray-500">{p.costPrice ? formatTaka(p.costPrice) : "auto"}</span>
                  {m !== null && (
                    <span className="ml-1.5 font-extrabold text-emerald-700">({m}%)</span>
                  )}
                </div>
              );
            },
          },
          {
            key: "stock",
            header: "Stock (Click)",
            align: "center",
            sortValue: (p) => p.stock,
            cell: (p) =>
              inlineCell?.id === p.id && inlineCell.field === "stock" ? (
                <input
                  autoFocus
                  type="number"
                  value={inlineCell.value}
                  onChange={(e) => setInlineCell({ ...inlineCell, value: e.target.value })}
                  onBlur={commitInlineEdit}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") commitInlineEdit();
                    if (e.key === "Escape") setInlineCell(null);
                  }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-16 border-2 border-[#f48721] rounded px-1.5 py-0.5 text-center font-extrabold"
                />
              ) : (
                <button
                  type="button"
                  title="Click to edit stock inline"
                  onClick={(e) => {
                    e.stopPropagation();
                    setInlineCell({ id: p.id, field: "stock", value: String(p.stock) });
                  }}
                >
                  <Badge tone={p.stock <= 0 ? "red" : p.stock <= 15 ? "amber" : "green"}>{p.stock} units</Badge>
                </button>
              ),
          },
          {
            key: "flags",
            header: "Structure & Flags",
            cell: (p) => (
              <div className="flex flex-wrap gap-1">
                {p.variants && p.variants.length > 0 && <Badge tone="blue">{p.variants.length} Variants</Badge>}
                {p.isCombo && <Badge tone="indigo">Combo ({p.comboComponents?.length || 0})</Badge>}
                {p.isFlashSale && <Badge tone="red">Flash</Badge>}
                {p.isOrganicCertified && <Badge tone="green">Organic</Badge>}
              </div>
            ),
          },
          {
            key: "actions",
            header: "",
            align: "right",
            hideable: false,
            cell: (p) => (
              <div className="inline-flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                <Button variant="secondary" size="sm" icon={Edit} onClick={() => openEdit(p)}>
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  icon={Trash2}
                  onClick={() =>
                    runBulk([p.id], { action: "delete" }, () => {}, {
                      title: `Delete "${p.name}"?`,
                      description: "If linked to past orders, it will be safely archived.",
                      tone: "danger",
                    })
                  }
                />
              </div>
            ),
          },
        ]}
      />

      {/* ==================== PRODUCT EDITOR SLIDE-OVER DRAWER ==================== */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        width="xl"
        title={editingProduct ? `Edit SKU: ${editingProduct.name}` : "Create New Catalog Product"}
        subtitle={editingProduct ? `ID #${editingProduct.id} • /products/${editingProduct.slug}` : "Publish to live storefront & POS"}
        footer={
          drawerTab === "basic" || drawerTab === "pricing" ? (
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setDrawerOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" disabled={saving} onClick={() => handleSave()}>
                {saving ? "Saving..." : "Save Product"}
              </Button>
            </div>
          ) : undefined
        }
      >
        <div className="space-y-4 text-xs">
          <SegmentedControl
            size="sm"
            value={drawerTab}
            onChange={setDrawerTab}
            options={[
              { value: "basic", label: "General & Merchandising" },
              { value: "pricing", label: "Pricing, Barcode & Expiry" },
              ...(editingProduct
                ? [
                    { value: "variants" as const, label: "Variants Matrix", count: editingProduct.variants?.length || 0 },
                    { value: "combo" as const, label: "Combo Bundle", count: comboRows.length },
                  ]
                : []),
            ]}
          />

          {drawerTab === "basic" && (
            <form onSubmit={handleSave} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field label="Product Name *">
                  <input
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        name: e.target.value,
                        slug: editingProduct ? f.slug : e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
                      }))
                    }
                    className={inputClass}
                  />
                </Field>
                <Field label="URL Slug *">
                  <input
                    required
                    value={form.slug}
                    onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                    className={`${inputClass} font-mono`}
                  />
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Field label="Primary Category *">
                  <select
                    required
                    value={form.categoryId}
                    onChange={(e) => setForm((f) => ({ ...f, categoryId: Number(e.target.value), subcategoryId: 0 }))}
                    className={inputClass}
                  >
                    <option value={0}>Select Category *</option>
                    {topCategories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Subcategory">
                  <select
                    value={form.subcategoryId}
                    onChange={(e) => setForm((f) => ({ ...f, subcategoryId: Number(e.target.value) }))}
                    className={inputClass}
                  >
                    <option value={0}>None</option>
                    {subCategories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Brand">
                  <select
                    value={form.brandId}
                    onChange={(e) => setForm((f) => ({ ...f, brandId: Number(e.target.value) }))}
                    className={inputClass}
                  >
                    <option value={0}>None</option>
                    {brands.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field label="Product Thumbnail">
                <div className="flex items-center gap-2.5">
                  <SafeImage src={form.thumbnail} alt="" className="w-12 h-12 rounded-xl border object-cover shrink-0" />
                  <input
                    required
                    value={form.thumbnail}
                    onChange={(e) => setForm((f) => ({ ...f, thumbnail: e.target.value }))}
                    className={inputClass}
                  />
                  <label className="px-3 py-2 rounded-lg bg-[#041f1e] text-white font-bold cursor-pointer inline-flex items-center gap-1 shrink-0">
                    <Upload className="w-3.5 h-3.5" /> {uploading ? "..." : "Upload"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setUploading(true);
                        try {
                          const url = await uploadAdminImage(file, "products");
                          setForm((f) => ({ ...f, thumbnail: url }));
                        } finally {
                          setUploading(false);
                        }
                      }}
                    />
                  </label>
                </div>
              </Field>

              <Field label="Short Pitch">
                <input value={form.shortDesc} onChange={(e) => setForm((f) => ({ ...f, shortDesc: e.target.value }))} className={inputClass} />
              </Field>
              <Field label="Full Description (HTML supported)">
                <textarea rows={3} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} className={inputClass} />
              </Field>

              <div>
                <div className="text-[11px] font-bold text-gray-700 mb-1.5">Homepage Curated Shelves</div>
                <div className="flex flex-wrap gap-2">
                  {HOME_SECTIONS.map((s) => (
                    <label key={s.id} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        className="accent-[#f48721]"
                        checked={form.homeSections.includes(s.id)}
                        onChange={(e) =>
                          setForm((f) => ({
                            ...f,
                            homeSections: e.target.checked
                              ? [...f.homeSections, s.id]
                              : f.homeSections.filter((x) => x !== s.id),
                          }))
                        }
                      />
                      <span>{s.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2 border-t">
                {(
                  [
                    ["isActive", "Published Live"],
                    ["isTopSelling", "Top Selling"],
                    ["isBestSelling", "Best Selling"],
                    ["isNewArrival", "New Arrival"],
                    ["isOffered", "Special Offer"],
                    ["isOrganicCertified", "Organic Certified"],
                    ["isFlashSale", "Flash Sale"],
                    ["isCombo", "Combo Bundle"],
                    ["isPreOrder", "Pre-Order"],
                  ] as const
                ).map(([key, label]) => (
                  <Toggle
                    key={key}
                    checked={Boolean(form[key])}
                    onChange={(v) => setForm((f) => ({ ...f, [key]: v }))}
                    label={label}
                  />
                ))}
              </div>
            </form>
          )}

          {drawerTab === "pricing" && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <Field label="Sale Price (৳) *">
                  <input type="number" required value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} className={inputClass} />
                </Field>
                <Field label="Regular Compare Price (৳)">
                  <input type="number" value={form.regularPrice} onChange={(e) => setForm((f) => ({ ...f, regularPrice: e.target.value }))} className={inputClass} />
                </Field>
                <Field label="Unit COGS Cost (৳)">
                  <input type="number" value={form.costPrice} onChange={(e) => setForm((f) => ({ ...f, costPrice: e.target.value }))} className={inputClass} />
                </Field>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <Field label="Warehouse Stock *">
                  <input type="number" value={form.stock} onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))} className={inputClass} />
                </Field>
                <Field label="Max Qty Per Order">
                  <input type="number" value={form.maxOrderQty} onChange={(e) => setForm((f) => ({ ...f, maxOrderQty: e.target.value }))} className={inputClass} />
                </Field>
                <Field label="Pack Unit Label">
                  <input value={form.unitLabel} onChange={(e) => setForm((f) => ({ ...f, unitLabel: e.target.value }))} placeholder="1 kg / 5 Litre" className={inputClass} />
                </Field>
              </div>
              <div className="grid grid-cols-3 gap-3 pt-2 border-t">
                <Field label="Internal SKU">
                  <input value={form.sku} onChange={(e) => setForm((f) => ({ ...f, sku: e.target.value }))} className={`${inputClass} font-mono`} />
                </Field>
                <Field label="EAN-13 / POS Barcode">
                  <input value={form.barcode} onChange={(e) => setForm((f) => ({ ...f, barcode: e.target.value }))} className={`${inputClass} font-mono`} />
                </Field>
                <Field label="Food Batch No.">
                  <input value={form.batchNo} onChange={(e) => setForm((f) => ({ ...f, batchNo: e.target.value }))} placeholder="GB-B26-101" className={`${inputClass} font-mono`} />
                </Field>
              </div>
              <Field label="Food Batch Expiry Date (Triggers Operational Shelf-Life Alerts)">
                <input type="date" value={form.expiryDate} onChange={(e) => setForm((f) => ({ ...f, expiryDate: e.target.value }))} className={inputClass} />
              </Field>
            </div>
          )}

          {drawerTab === "variants" && editingProduct && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-gray-50 border space-y-3">
                <div className="font-extrabold text-[#222831]">Add Pack Weight / Container Variant</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <input value={vForm.sizeName} onChange={(e) => setVForm((v) => ({ ...v, sizeName: e.target.value }))} placeholder="Size (e.g. 500g)" className={inputClass} />
                  <input value={vForm.colorName} onChange={(e) => setVForm((v) => ({ ...v, colorName: e.target.value }))} placeholder="Container (Glass Jar)" className={inputClass} />
                  <input value={vForm.sku} onChange={(e) => setVForm((v) => ({ ...v, sku: e.target.value }))} placeholder="Variant SKU" className={inputClass} />
                  <input type="number" value={vForm.price} onChange={(e) => setVForm((v) => ({ ...v, price: e.target.value }))} placeholder="Sale ৳ *" className={inputClass} />
                  <input type="number" value={vForm.regularPrice} onChange={(e) => setVForm((v) => ({ ...v, regularPrice: e.target.value }))} placeholder="Regular ৳" className={inputClass} />
                  <input type="number" value={vForm.costPrice} onChange={(e) => setVForm((v) => ({ ...v, costPrice: e.target.value }))} placeholder="COGS ৳" className={inputClass} />
                  <input type="number" value={vForm.stock} onChange={(e) => setVForm((v) => ({ ...v, stock: e.target.value }))} placeholder="Stock" className={inputClass} />
                  <Button variant="primary" icon={Plus} onClick={handleAddVariant}>
                    Add Variant
                  </Button>
                </div>
              </div>

              <div className="divide-y border rounded-xl overflow-hidden">
                {(editingProduct.variants || []).length === 0 ? (
                  <div className="p-6 text-center text-gray-400">No child variants configured.</div>
                ) : (
                  editingProduct.variants!.map((v) => (
                    <div key={v.id} className="p-3 flex items-center justify-between gap-3">
                      <div>
                        <div className="font-bold text-[#222831]">
                          {[v.sizeName, v.colorName].filter(Boolean).join(" • ") || `Variant #${v.id}`}
                        </div>
                        <div className="text-[10px] font-mono text-gray-400">
                          SKU: {v.sku || "—"} • EAN: {v.barcode || "auto"} • Stock: {v.stock}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-[#f48721]">{formatTaka(v.price)}</span>
                        <Button variant="danger" size="sm" icon={Trash2} onClick={() => handleDeleteVariant(v.id)} />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {drawerTab === "combo" && editingProduct && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-extrabold text-[#222831]">Multi-SKU Combo Composition</div>
                  <div className="text-gray-500">Selling this bundle automatically deducts stock from each child SKU.</div>
                </div>
                <Button
                  variant="dark"
                  size="sm"
                  icon={Plus}
                  onClick={() => {
                    const first = products.find((p) => p.id !== editingProduct.id);
                    if (first) setComboRows((r) => [...r, { componentProductId: first.id, quantity: 1 }]);
                  }}
                >
                  Add Component
                </Button>
              </div>
              <div className="space-y-2">
                {comboRows.map((row, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <select
                      value={row.componentProductId}
                      onChange={(e) =>
                        setComboRows((prev) =>
                          prev.map((r, i) => (i === idx ? { ...r, componentProductId: Number(e.target.value) } : r))
                        )
                      }
                      className={inputClass}
                    >
                      {products
                        .filter((p) => p.id !== editingProduct.id)
                        .map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name} ({formatTaka(p.price)})
                          </option>
                        ))}
                    </select>
                    <input
                      type="number"
                      min={1}
                      value={row.quantity}
                      onChange={(e) =>
                        setComboRows((prev) =>
                          prev.map((r, i) => (i === idx ? { ...r, quantity: Number(e.target.value) || 1 } : r))
                        )
                      }
                      className="w-20 border rounded-lg px-2 py-2 text-center font-bold"
                    />
                    <Button variant="danger" size="sm" icon={Trash2} onClick={() => setComboRows((prev) => prev.filter((_, i) => i !== idx))} />
                  </div>
                ))}
              </div>
              <Button variant="primary" onClick={handleSaveCombo}>
                Save Combo Bundle Composition
              </Button>
            </div>
          )}
        </div>
      </Drawer>

      {/* Bulk CSV Import Modal */}
      <Modal
        open={csvOpen}
        onClose={() => setCsvOpen(false)}
        size="lg"
        title="Bulk Upsert Products via CSV"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setCsvOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleImportCsv}>
              Run Bulk Upsert
            </Button>
          </div>
        }
      >
        <div className="space-y-3 text-xs">
          <p className="text-gray-500">
            Header format: <code>name,slug,sku,categorySlug,price,regularPrice,costPrice,stock,unitLabel</code>. Matching slugs update in place.
          </p>
          <textarea
            rows={8}
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
            className={`${inputClass} font-mono`}
          />
        </div>
      </Modal>
    </div>
  );
}
