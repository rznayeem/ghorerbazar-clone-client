"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Barcode,
  CheckCircle2,
  ClipboardList,
  Layers,
  Plus,
  Printer,
  RefreshCw,
  Save,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import { apiRequest, formatTaka } from "@/lib/api";
import type { Product, ProductVariant } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import BarcodeSvg from "@/components/admin/BarcodeSvg";

interface BarcodeTemplateRecord {
  id: number;
  name: string;
  format: "CODE128" | "EAN13" | "CODE39";
  widthMm: number;
  heightMm: number;
  columns: number;
  showName: boolean;
  showPrice: boolean;
  showSku: boolean;
  showBatch: boolean;
  showExpiry: boolean;
  showLogo: boolean;
  fontSize: number;
  accentColor: string;
  isDefault: boolean;
}

interface PrintQueueItem {
  key: string;
  productId: number;
  variantId?: number;
  name: string;
  variantLabel?: string | null;
  barcode: string;
  sku?: string | null;
  price: number;
  batchNo?: string | null;
  expiryDate?: string | null;
  copies: number;
}

interface PurchaseOrderSummary {
  id: number;
  poNumber: string;
  items: { productId: number; productName: string; quantity: number }[];
}

export default function AdminBarcodesStudioPage() {
  const { settings, showToast } = useStore();
  const [templates, setTemplates] = useState<BarcodeTemplateRecord[]>([]);
  const [activeTpl, setActiveTpl] = useState<BarcodeTemplateRecord>({
    id: 0,
    name: "50×25mm Standard Retail Jar",
    format: "EAN13",
    widthMm: 50,
    heightMm: 25,
    columns: 2,
    showName: true,
    showPrice: true,
    showSku: true,
    showBatch: true,
    showExpiry: true,
    showLogo: true,
    fontSize: 10,
    accentColor: "#1e1e1e",
    isDefault: true,
  });

  const [products, setProducts] = useState<Product[]>([]);
  const [posList, setPosList] = useState<PurchaseOrderSummary[]>([]);
  const [search, setSearch] = useState("");
  const [queue, setQueue] = useState<PrintQueueItem[]>([]);
  const [savingTpl, setSavingTpl] = useState(false);
  const [generatingAll, setGeneratingAll] = useState(false);

  const loadAll = useCallback(async () => {
    try {
      const [tRes, pRes, poRes] = await Promise.all([
        apiRequest<{ success: boolean; templates: BarcodeTemplateRecord[] }>("/api/admin/barcodes/templates"),
        apiRequest<{ success: boolean; products: Product[] }>("/api/admin/products"),
        apiRequest<{ success: boolean; purchaseOrders: PurchaseOrderSummary[] }>("/api/admin/purchase-orders").catch(
          () => ({ purchaseOrders: [] })
        ),
      ]);
      setTemplates(tRes.templates || []);
      if (tRes.templates?.length) {
        setActiveTpl((cur) => (cur.id ? cur : tRes.templates[0]));
      }
      setProducts(pRes.products || []);
      setPosList(poRes.purchaseOrders || []);
      if (pRes.products?.length && queue.length === 0) {
        const first = pRes.products[0];
        setQueue([
          {
            key: `p-${first.id}`,
            productId: first.id,
            name: first.name,
            barcode: first.barcode || "8809641000017",
            sku: first.sku,
            price: first.price,
            batchNo: first.batchNo,
            expiryDate: first.expiryDate,
            copies: 4,
          },
        ]);
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to load barcode studio", "error");
    }
  }, [showToast, queue.length]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const addToQueue = (prod: Product, variant?: ProductVariant) => {
    const key = variant ? `v-${variant.id}` : `p-${prod.id}`;
    const barcode = variant?.barcode || prod.barcode || `8809641${String(prod.id).padStart(5, "0")}0`;
    setQueue((prev) => {
      const ex = prev.find((q) => q.key === key);
      if (ex) return prev.map((q) => (q.key === key ? { ...q, copies: q.copies + 2 } : q));
      return [
        ...prev,
        {
          key,
          productId: prod.id,
          variantId: variant?.id,
          name: prod.name,
          variantLabel: variant ? [variant.colorName, variant.sizeName].filter(Boolean).join(" / ") : null,
          barcode,
          sku: variant?.sku || prod.sku,
          price: variant ? variant.price : prod.price,
          batchNo: prod.batchNo,
          expiryDate: prod.expiryDate,
          copies: 4,
        },
      ];
    });
  };

  const handleImportFromPo = (poId: string) => {
    const po = posList.find((x) => String(x.id) === poId);
    if (!po) return;
    const pMap = new Map(products.map((p) => [p.id, p]));
    const imported: PrintQueueItem[] = [];
    for (const item of po.items) {
      const p = pMap.get(item.productId);
      if (!p) continue;
      imported.push({
        key: `p-${p.id}`,
        productId: p.id,
        name: p.name,
        barcode: p.barcode || `8809641${String(p.id).padStart(5, "0")}0`,
        sku: p.sku,
        price: p.price,
        batchNo: p.batchNo,
        expiryDate: p.expiryDate,
        copies: Math.min(40, item.quantity),
      });
    }
    if (imported.length) {
      setQueue(imported);
      showToast(`Loaded ${imported.length} SKU(s) from ${po.poNumber} into print queue`, "success");
    }
  };

  const handleBulkGenerateBarcodes = async () => {
    setGeneratingAll(true);
    try {
      const res = await apiRequest<{ success: boolean; generatedProducts: number; generatedVariants: number }>(
        "/api/admin/barcodes/generate",
        { method: "POST", body: JSON.stringify({ bulkFillMissing: true }) }
      );
      showToast(
        `Synced ISO EAN-13 barcodes (${res.generatedProducts} products, ${res.generatedVariants} variants generated)`,
        "success"
      );
      loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Barcode generation failed", "error");
    } finally {
      setGeneratingAll(false);
    }
  };

  const handleRegenerateSingle = async (productId?: number, variantId?: number) => {
    try {
      const res = await apiRequest<{ success: boolean; barcode: string }>("/api/admin/barcodes/generate", {
        method: "POST",
        body: JSON.stringify({ productId, variantId }),
      });
      showToast(`Generated new EAN-13: ${res.barcode}`, "success");
      loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed", "error");
    }
  };

  const handleSaveTemplate = async (asNew = false) => {
    setSavingTpl(true);
    try {
      const payload = {
        name: asNew ? `${activeTpl.name} (${Date.now().toString().slice(-3)})` : activeTpl.name,
        format: activeTpl.format,
        widthMm: Number(activeTpl.widthMm),
        heightMm: Number(activeTpl.heightMm),
        columns: Number(activeTpl.columns),
        showName: activeTpl.showName,
        showPrice: activeTpl.showPrice,
        showSku: activeTpl.showSku,
        showBatch: activeTpl.showBatch,
        showExpiry: activeTpl.showExpiry,
        showLogo: activeTpl.showLogo,
        fontSize: Number(activeTpl.fontSize),
        accentColor: activeTpl.accentColor,
        isDefault: activeTpl.isDefault,
      };
      if (!asNew && activeTpl.id) {
        const res = await apiRequest<{ success: boolean; template: BarcodeTemplateRecord }>(
          `/api/admin/barcodes/templates/${activeTpl.id}`,
          { method: "PUT", body: JSON.stringify(payload) }
        );
        setActiveTpl(res.template);
        showToast("Barcode design template updated!", "success");
      } else {
        const res = await apiRequest<{ success: boolean; template: BarcodeTemplateRecord }>(
          "/api/admin/barcodes/templates",
          { method: "POST", body: JSON.stringify(payload) }
        );
        setActiveTpl(res.template);
        showToast("New barcode template saved!", "success");
      }
      loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to save template", "error");
    } finally {
      setSavingTpl(false);
    }
  };

  const filteredProducts = products.filter((p) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      (p.sku || "").toLowerCase().includes(q) ||
      (p.barcode || "").toLowerCase().includes(q) ||
      (p.variants || []).some((v) => (v.barcode || "").includes(q) || (v.sku || "").toLowerCase().includes(q))
    );
  });

  const expandedLabels: PrintQueueItem[] = queue.flatMap((q) => Array.from({ length: Math.max(1, q.copies) }, () => q));
  const previewItem = queue[0] || {
    key: "sample",
    productId: 0,
    name: "Sundarban Honey 1kg",
    variantLabel: "1 kg Jar",
    barcode: "8809641000017",
    sku: "AS-SUN-1KG",
    price: 2300,
    batchNo: "AS-B26-101",
    expiryDate: new Date(Date.now() + 180 * 86400000).toISOString(),
    copies: 1,
  };

  const renderStickerCard = (item: PrintQueueItem, idx: number, preview = false) => (
    <div
      key={`${item.key}-${idx}`}
      style={{
        width: preview ? `${Math.max(210, activeTpl.widthMm * 5)}px` : `${activeTpl.widthMm}mm`,
        minHeight: preview ? `${Math.max(115, activeTpl.heightMm * 4.5)}px` : `${activeTpl.heightMm}mm`,
        borderColor: activeTpl.accentColor,
      }}
      className="bg-white border-2 rounded-lg p-2 flex flex-col justify-between text-black break-inside-avoid shadow-xs"
    >
      <div className="flex items-center justify-between gap-1 border-b pb-1" style={{ borderColor: `${activeTpl.accentColor}30` }}>
        {activeTpl.showLogo ? (
          <span
            className="font-extrabold uppercase tracking-wider truncate"
            style={{ color: activeTpl.accentColor, fontSize: `${Math.max(8, activeTpl.fontSize - 1)}px` }}
          >
            {settings.storeName}
          </span>
        ) : (
          <span />
        )}
        {activeTpl.showPrice && (
          <span
            className="font-extrabold px-1.5 py-0.5 rounded text-white shrink-0"
            style={{ backgroundColor: activeTpl.accentColor, fontSize: `${activeTpl.fontSize}px` }}
          >
            MRP {formatTaka(item.price)}
          </span>
        )}
      </div>

      {activeTpl.showName && (
        <div
          className="font-bold text-center leading-tight line-clamp-1 mt-0.5"
          style={{ fontSize: `${activeTpl.fontSize}px` }}
        >
          {item.name}
          {item.variantLabel ? ` (${item.variantLabel})` : ""}
        </div>
      )}

      <div className="flex justify-center my-0.5 overflow-hidden">
        <BarcodeSvg
          value={item.barcode}
          format={activeTpl.format}
          height={preview ? 46 : Math.max(24, Math.round(activeTpl.heightMm * 1.1))}
          width={preview ? 1.7 : 1.25}
          fontSize={Math.max(8, activeTpl.fontSize - 1)}
          lineColor="#000000"
        />
      </div>

      {(activeTpl.showSku || activeTpl.showBatch || activeTpl.showExpiry) && (
        <div
          className="flex items-center justify-between gap-1 text-gray-700 font-mono border-t pt-0.5"
          style={{ fontSize: `${Math.max(7, activeTpl.fontSize - 2)}px` }}
        >
          <span>{activeTpl.showSku && item.sku ? item.sku : ""}</span>
          <span>{activeTpl.showBatch && item.batchNo ? `B:${item.batchNo}` : ""}</span>
          <span>
            {activeTpl.showExpiry && item.expiryDate
              ? `EXP:${new Date(item.expiryDate).toLocaleDateString("en-GB", { month: "2-digit", year: "2-digit" })}`
              : ""}
          </span>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-5">
      {/* Header Bar */}
      <div className="bg-[#1e1e1e] text-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 no-print">
        <div>
          <h1 className="text-lg font-extrabold flex items-center gap-2">
            <Barcode className="w-5 h-5 text-[#ff9149]" />
            Enterprise Barcode Generator &amp; Thermal Label Design Studio
          </h1>
          <p className="text-xs text-orange-200/80 mt-0.5">
            Design custom thermal &amp; A4 sticker templates (ISO EAN-13 / CODE-128 / CODE-39), auto-sync SKU &amp; variant barcodes with POS and Scan-to-Pack.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            disabled={generatingAll}
            onClick={handleBulkGenerateBarcodes}
            className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 font-bold inline-flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#ff9149]" />
            {generatingAll ? "Generating..." : "Auto-Fill Missing EAN-13"}
          </button>
          <button
            type="button"
            disabled={expandedLabels.length === 0}
            onClick={() => window.print()}
            className="px-4 py-2 rounded-xl bg-[#ff9149] text-white font-extrabold inline-flex items-center gap-1.5 shadow hover:opacity-95 disabled:opacity-40"
          >
            <Printer className="w-4 h-4" /> Print {expandedLabels.length} Sticker(s)
          </button>
        </div>
      </div>

      {/* 3-Column Studio Workspace */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 no-print items-start">
        {/* LEFT: Saved Templates & Visual Sticker Designer */}
        <div className="xl:col-span-4 bg-white border border-gray-200 rounded-2xl p-4 space-y-4 text-xs">
          <div className="flex items-center justify-between pb-2 border-b">
            <span className="font-extrabold text-sm text-[#1e1e1e] flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#ff9149]" /> Label Design Templates
            </span>
            <span className="text-[10px] font-bold text-gray-400">{templates.length} saved</span>
          </div>

          <div className="grid grid-cols-1 gap-1.5 max-h-44 overflow-y-auto">
            {templates.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTpl(t)}
                className={`p-2.5 rounded-xl border text-left flex items-center justify-between transition ${
                  activeTpl.id === t.id ? "border-[#ff9149] bg-[#FFF4EB]" : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div>
                  <div className="font-bold text-[#1e1e1e]">{t.name}</div>
                  <div className="text-[10px] text-gray-500">
                    {t.widthMm}×{t.heightMm}mm • {t.format} • {t.columns} col
                  </div>
                </div>
                {t.isDefault && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t space-y-3">
            <div className="font-extrabold text-[#1e1e1e]">Customize Active Template</div>
            <div>
              <label className="block font-bold mb-1">Template Name</label>
              <input
                type="text"
                value={activeTpl.name}
                onChange={(e) => setActiveTpl((t) => ({ ...t, name: e.target.value }))}
                className="w-full border rounded-lg px-2.5 py-1.5 font-semibold"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block font-bold mb-1">Symbology</label>
                <select
                  value={activeTpl.format}
                  onChange={(e) => setActiveTpl((t) => ({ ...t, format: e.target.value as BarcodeTemplateRecord["format"] }))}
                  className="w-full border rounded-lg px-2 py-1.5 font-bold"
                >
                  <option value="EAN13">EAN-13</option>
                  <option value="CODE128">CODE-128</option>
                  <option value="CODE39">CODE-39</option>
                </select>
              </div>
              <div>
                <label className="block font-bold mb-1">Width (mm)</label>
                <input
                  type="number"
                  min={25}
                  max={120}
                  value={activeTpl.widthMm}
                  onChange={(e) => setActiveTpl((t) => ({ ...t, widthMm: Number(e.target.value) || 50 }))}
                  className="w-full border rounded-lg px-2 py-1.5 font-bold"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Height (mm)</label>
                <input
                  type="number"
                  min={18}
                  max={80}
                  value={activeTpl.heightMm}
                  onChange={(e) => setActiveTpl((t) => ({ ...t, heightMm: Number(e.target.value) || 25 }))}
                  className="w-full border rounded-lg px-2 py-1.5 font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block font-bold mb-1">Sheet Cols</label>
                <input
                  type="number"
                  min={1}
                  max={4}
                  value={activeTpl.columns}
                  onChange={(e) => setActiveTpl((t) => ({ ...t, columns: Number(e.target.value) || 2 }))}
                  className="w-full border rounded-lg px-2 py-1.5 font-bold"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Font (px)</label>
                <input
                  type="number"
                  min={7}
                  max={16}
                  value={activeTpl.fontSize}
                  onChange={(e) => setActiveTpl((t) => ({ ...t, fontSize: Number(e.target.value) || 10 }))}
                  className="w-full border rounded-lg px-2 py-1.5 font-bold"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Accent</label>
                <input
                  type="color"
                  value={activeTpl.accentColor}
                  onChange={(e) => setActiveTpl((t) => ({ ...t, accentColor: e.target.value }))}
                  className="w-full h-8 rounded border cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  ["showLogo", "Brand Header"],
                  ["showName", "Product Name"],
                  ["showPrice", "MRP Price (৳)"],
                  ["showSku", "SKU Code"],
                  ["showBatch", "Food Batch #"],
                  ["showExpiry", "Expiry Date"],
                ] as const
              ).map(([k, label]) => (
                <label key={k} className="inline-flex items-center gap-1.5 p-2 rounded-lg border cursor-pointer font-semibold">
                  <input
                    type="checkbox"
                    checked={Boolean(activeTpl[k])}
                    onChange={(e) => setActiveTpl((t) => ({ ...t, [k]: e.target.checked }))}
                    className="accent-[#ff9149]"
                  />
                  {label}
                </label>
              ))}
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                disabled={savingTpl}
                onClick={() => handleSaveTemplate(false)}
                className="flex-1 py-2 rounded-xl bg-[#1e1e1e] text-white font-extrabold inline-flex items-center justify-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" /> Save Template
              </button>
              <button
                type="button"
                disabled={savingTpl}
                onClick={() => handleSaveTemplate(true)}
                className="px-3 py-2 rounded-xl border font-bold hover:bg-gray-50"
              >
                Save As New
              </button>
            </div>
          </div>
        </div>

        {/* CENTER: Live WYSIWYG Sticker Canvas + Bulk Print Queue */}
        <div className="xl:col-span-4 space-y-4">
          <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between text-xs border-b pb-2">
              <span className="font-extrabold text-[#1e1e1e]">Live Thermal Sticker Preview (Scannable SVG)</span>
              <span className="font-mono text-[10px] text-[#ff9149] font-bold">
                {activeTpl.widthMm}×{activeTpl.heightMm}mm • {activeTpl.format}
              </span>
            </div>
            <div className="p-6 rounded-xl bg-gray-100 border border-dashed border-gray-300 flex items-center justify-center overflow-x-auto">
              {renderStickerCard(previewItem, 0, true)}
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-4 space-y-3 text-xs">
            <div className="flex items-center justify-between border-b pb-2 flex-wrap gap-2">
              <span className="font-extrabold text-sm text-[#1e1e1e]">
                Print Queue ({expandedLabels.length} total labels)
              </span>
              {posList.length > 0 && (
                <select
                  defaultValue=""
                  onChange={(e) => {
                    if (e.target.value) handleImportFromPo(e.target.value);
                    e.target.value = "";
                  }}
                  className="border rounded-lg px-2 py-1 text-[11px] font-bold bg-[#FDF6EE]"
                >
                  <option value="">Import from PO...</option>
                  {posList.map((po) => (
                    <option key={po.id} value={po.id}>
                      {po.poNumber} ({po.items.length} SKUs)
                    </option>
                  ))}
                </select>
              )}
            </div>

            {queue.length === 0 ? (
              <div className="py-8 text-center text-gray-400">
                <ClipboardList className="w-7 h-7 mx-auto mb-1 opacity-40" />
                Add products or pack variants from the catalog on the right to print labels.
              </div>
            ) : (
              <div className="space-y-2 max-h-72 overflow-y-auto">
                {queue.map((item) => (
                  <div key={item.key} className="p-2.5 rounded-xl border bg-[#FDF6EE] flex items-center justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-[#1e1e1e] truncate">
                        {item.name} {item.variantLabel ? `(${item.variantLabel})` : ""}
                      </div>
                      <div className="text-[10px] font-mono text-gray-500">
                        {item.barcode} • {formatTaka(item.price)}
                      </div>
                    </div>
                    <input
                      type="number"
                      min={1}
                      max={100}
                      value={item.copies}
                      onChange={(e) =>
                        setQueue((prev) =>
                          prev.map((q) => (q.key === item.key ? { ...q, copies: Math.max(1, Number(e.target.value) || 1) } : q))
                        )
                      }
                      className="w-14 border rounded-lg px-2 py-1 text-center font-extrabold bg-white"
                      title="Sticker copies"
                    />
                    <button
                      type="button"
                      onClick={() => setQueue((prev) => prev.filter((q) => q.key !== item.key))}
                      className="p-1 text-gray-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Product & Variant Barcode Catalog Picker */}
        <div className="xl:col-span-4 bg-white border border-gray-200 rounded-2xl p-4 space-y-3 text-xs">
          <div className="font-extrabold text-sm text-[#1e1e1e] pb-2 border-b">
            Product &amp; Variant Barcodes ({products.length} SKUs)
          </div>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search SKU, product, or EAN-13 barcode..."
              className="w-full pl-8 pr-3 py-2 border rounded-xl"
            />
          </div>
          <div className="space-y-2 max-h-[540px] overflow-y-auto pr-0.5">
            {filteredProducts.map((p) => (
              <div key={p.id} className="p-2.5 rounded-xl border border-gray-200 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-bold text-[#1e1e1e] truncate">{p.name}</div>
                    <div className="text-[10px] font-mono text-gray-500">
                      EAN: {p.barcode || "Missing"} • {formatTaka(p.price)} • Stock {p.stock}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleRegenerateSingle(p.id, undefined)}
                      title="Generate new EAN-13"
                      className="p-1.5 rounded-lg border text-gray-500 hover:text-[#ff9149]"
                    >
                      <RefreshCw className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => addToQueue(p)}
                      className="px-2.5 py-1.5 rounded-lg bg-[#ff9149] text-white font-bold inline-flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" /> Queue
                    </button>
                  </div>
                </div>

                {p.variants && p.variants.length > 0 && (
                  <div className="pl-2.5 border-l-2 border-orange-200 space-y-1">
                    {p.variants.map((v) => (
                      <div key={v.id} className="flex items-center justify-between gap-2 text-[11px] bg-gray-50 rounded-lg px-2 py-1">
                        <div className="min-w-0">
                          <span className="font-bold text-gray-800">{v.sizeName || v.colorName}</span>{" "}
                          <span className="font-mono text-[10px] text-gray-500">({v.barcode || "no barcode"})</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => addToQueue(p, v)}
                          className="px-2 py-0.5 rounded bg-[#1e1e1e] text-white font-bold text-[10px] shrink-0"
                        >
                          + Pack
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PRINT-ONLY ACTUAL THERMAL / A4 BARCODE STICKER SHEET */}
      <div className="hidden print:block">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${activeTpl.columns || 2}, max-content)`,
            gap: "3mm",
          }}
        >
          {expandedLabels.map((item, idx) => renderStickerCard(item, idx, false))}
        </div>
      </div>
    </div>
  );
}
