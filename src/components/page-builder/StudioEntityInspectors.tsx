"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  Image as ImageIcon,
  Plus,
  Save,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { apiRequest, formatTaka, uploadAdminImage } from "@/lib/api";
import type { Brand, Category, CustomNavLinkItem, Product, StoreSettings, Testimonial } from "@/types/store";
import SafeImage from "@/components/storefront/SafeImage";
import { Badge, Button, Field, Toggle, inputClass } from "@/components/admin/ui";

/* ==================== 1. GLOBAL HEADER INSPECTOR ==================== */
export function GlobalHeaderInspector({
  settings,
  categories,
  quickLinks,
  onChangeSettings,
  onToggleCategoryNav,
  onOpenMediaPicker,
}: {
  settings: StoreSettings;
  categories: Category[];
  quickLinks: { label: string; url: string }[];
  onChangeSettings: (patch: Partial<StoreSettings>) => void;
  onToggleCategoryNav: (cat: Category, showInNav: boolean) => void;
  onOpenMediaPicker: (cb: (url: string) => void) => void;
}) {
  const customLinks = settings.customNavLinks || [];

  const updateCustomLinks = (next: CustomNavLinkItem[]) => {
    onChangeSettings({ customNavLinks: next });
  };

  return (
    <div className="space-y-3.5 text-xs">
      <div className="flex items-center justify-between pb-2 border-b">
        <Badge tone="blue">GLOBAL HEADER</Badge>
        <span className="text-[11px] text-gray-500">Applies across entire site</span>
      </div>

      <Field label="Store Brand Logo">
        <div className="flex items-center gap-2">
          <div className="h-12 px-3 rounded-xl border bg-gray-50 flex items-center justify-center shrink-0">
            <SafeImage src={settings.logoUrl} alt={settings.storeName} className="h-8 w-auto object-contain" />
          </div>
          <label className="flex-1 py-2 px-2.5 rounded-lg bg-[#1e1e1e] text-white font-bold cursor-pointer inline-flex items-center justify-center gap-1">
            <Upload className="w-3.5 h-3.5" /> Upload
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                const url = await uploadAdminImage(f, "logos");
                onChangeSettings({ logoUrl: url });
              }}
            />
          </label>
          <Button
            variant="secondary"
            size="sm"
            icon={ImageIcon}
            onClick={() => onOpenMediaPicker((url) => onChangeSettings({ logoUrl: url }))}
          >
            Pick
          </Button>
        </div>
      </Field>

      <div className="grid grid-cols-2 gap-2">
        <Field label="Store Name">
          <input
            value={settings.storeName}
            onChange={(e) => onChangeSettings({ storeName: e.target.value })}
            className={inputClass}
          />
        </Field>
        <Field label="Header Style">
          <select
            value={settings.headerStyle || "style-7"}
            onChange={(e) => onChangeSettings({ headerStyle: e.target.value })}
            className={inputClass}
          >
            <option value="style-7">Dark Teal Nav Bar</option>
            <option value="style-5">Light Cream Nav Bar</option>
            <option value="style-3">Minimal Single Bar</option>
          </select>
        </Field>
      </div>

      <Field label="Top Header Announcement Strip (Optional)">
        <input
          value={settings.topHeaderAnnouncement || ""}
          onChange={(e) => onChangeSettings({ topHeaderAnnouncement: e.target.value })}
          placeholder="e.g. Free Delivery Nationwide on Orders ৳2,000+"
          className={inputClass}
        />
      </Field>

      <Field label="Search Box Placeholder">
        <input
          value={settings.searchPlaceholder || "Search in..."}
          onChange={(e) => onChangeSettings({ searchPlaceholder: e.target.value })}
          className={inputClass}
        />
      </Field>

      <Toggle
        checked={settings.stickyHeader !== false}
        onChange={(v) => onChangeSettings({ stickyHeader: v })}
        label="Keep Header Sticky at Top When Scrolling"
      />

      {/* Flash Sale Button */}
      <div className="p-3 rounded-xl bg-[#FFF4EB]/60 border border-[#ff9149]/30 space-y-2">
        <Toggle
          checked={settings.showFlashSaleBtn}
          onChange={(v) => onChangeSettings({ showFlashSaleBtn: v })}
          label="Show Right-Side Flash Sale Button"
        />
        {settings.showFlashSaleBtn && (
          <div className="grid grid-cols-2 gap-2">
            <Field label="Button Text">
              <input
                value={settings.flashSaleText || "Flash Sale"}
                onChange={(e) => onChangeSettings({ flashSaleText: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Link Destination">
              <select
                value={settings.flashSaleHref || "/offered/product"}
                onChange={(e) => onChangeSettings({ flashSaleHref: e.target.value })}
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
        )}
      </div>

      {/* Navigation Links Builder */}
      <div className="pt-2 border-t space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-extrabold text-[#1e1e1e]">Navigation Menu Links</span>
          {customLinks.length === 0 ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={() =>
                updateCustomLinks(
                  categories
                    .filter((c) => !c.parentId && c.showInNav)
                    .slice(0, 10)
                    .map((c) => ({
                      id: `nav-${c.id}`,
                      label: c.name,
                      href: c.externalUrl || `/collections/${c.slug}`,
                    }))
                )
              }
            >
              Customize Menu Links
            </Button>
          ) : (
            <button
              type="button"
              onClick={() => updateCustomLinks([])}
              className="text-[11px] font-bold text-rose-600 hover:underline"
            >
              Reset to Auto Categories
            </button>
          )}
        </div>

        {customLinks.length > 0 ? (
          <div className="space-y-1.5">
            {customLinks.map((lnk, i) => (
              <div key={lnk.id || i} className="p-2 rounded-lg bg-gray-50 border space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <input
                    value={lnk.label}
                    onChange={(e) => {
                      const next = [...customLinks];
                      next[i] = { ...lnk, label: e.target.value };
                      updateCustomLinks(next);
                    }}
                    placeholder="Menu Label"
                    className="flex-1 border rounded px-2 py-1 bg-white font-bold"
                  />
                  <input
                    value={lnk.badge || ""}
                    onChange={(e) => {
                      const next = [...customLinks];
                      next[i] = { ...lnk, badge: e.target.value || undefined };
                      updateCustomLinks(next);
                    }}
                    placeholder="Badge"
                    className="w-16 border rounded px-1.5 py-1 bg-white text-[10px]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (i === 0) return;
                      const next = [...customLinks];
                      [next[i - 1], next[i]] = [next[i], next[i - 1]];
                      updateCustomLinks(next);
                    }}
                    className="p-1 text-gray-500 hover:text-[#1e1e1e]"
                  >
                    <ArrowUp className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (i >= customLinks.length - 1) return;
                      const next = [...customLinks];
                      [next[i + 1], next[i]] = [next[i], next[i + 1]];
                      updateCustomLinks(next);
                    }}
                    className="p-1 text-gray-500 hover:text-[#1e1e1e]"
                  >
                    <ArrowDown className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => updateCustomLinks(customLinks.filter((_, idx) => idx !== i))}
                    className="p-1 text-rose-500"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
                <div className="flex gap-1.5">
                  <select
                    value={lnk.href}
                    onChange={(e) => {
                      const next = [...customLinks];
                      next[i] = { ...lnk, href: e.target.value };
                      updateCustomLinks(next);
                    }}
                    className="flex-1 border rounded px-2 py-1 bg-white text-[11px]"
                  >
                    {quickLinks.map((ql) => (
                      <option key={ql.url} value={ql.url}>
                        {ql.label}
                      </option>
                    ))}
                  </select>
                  <input
                    value={lnk.href}
                    onChange={(e) => {
                      const next = [...customLinks];
                      next[i] = { ...lnk, href: e.target.value };
                      updateCustomLinks(next);
                    }}
                    className="w-28 border rounded px-2 py-1 bg-white font-mono text-[10px]"
                  />
                </div>
              </div>
            ))}
            <Button
              variant="secondary"
              size="sm"
              icon={Plus}
              className="w-full"
              onClick={() =>
                updateCustomLinks([
                  ...customLinks,
                  { id: `nav-${Date.now()}`, label: "New Link", href: "/shop" },
                ])
              }
            >
              Add Menu Link
            </Button>
          </div>
        ) : (
          <div className="space-y-1 max-h-48 overflow-y-auto p-2 rounded-xl bg-gray-50 border">
            <div className="text-[10px] text-gray-500 mb-1">
              Check categories to show in the top navbar (or click &ldquo;Customize Menu Links&rdquo; above for custom links):
            </div>
            {categories
              .filter((c) => !c.parentId)
              .map((c) => (
                <label key={c.id} className="flex items-center justify-between py-1 px-1.5 rounded hover:bg-white cursor-pointer">
                  <span className="font-semibold text-[#1e1e1e]">{c.name}</span>
                  <input
                    type="checkbox"
                    checked={c.showInNav}
                    onChange={(e) => onToggleCategoryNav(c, e.target.checked)}
                    className="accent-[#ff9149]"
                  />
                </label>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ==================== 2. GLOBAL FOOTER INSPECTOR ==================== */
export function GlobalFooterInspector({
  settings,
  onChangeSettings,
  onOpenMediaPicker,
}: {
  settings: StoreSettings;
  onChangeSettings: (patch: Partial<StoreSettings>) => void;
  onOpenMediaPicker: (cb: (url: string) => void) => void;
}) {
  return (
    <div className="space-y-3.5 text-xs">
      <div className="flex items-center justify-between pb-2 border-b">
        <Badge tone="blue">GLOBAL FOOTER</Badge>
        <span className="text-[11px] text-gray-500">Click any footer text to edit</span>
      </div>

      <Field label="Footer Color Theme">
        <select
          value={settings.footerStyle || "style-3"}
          onChange={(e) => onChangeSettings({ footerStyle: e.target.value })}
          className={inputClass}
        >
          <option value="style-3">Light Clean 5-Column Footer</option>
          <option value="style-1">Dark Teal Enterprise Footer</option>
        </select>
      </Field>

      <Field label="About Brand Description">
        <textarea
          rows={3}
          value={settings.aboutText}
          onChange={(e) => onChangeSettings({ aboutText: e.target.value })}
          className={inputClass}
        />
      </Field>

      <div className="grid grid-cols-2 gap-2">
        <Field label="Hotline Phone">
          <input
            value={settings.hotline}
            onChange={(e) => onChangeSettings({ hotline: e.target.value })}
            className={inputClass}
          />
        </Field>
        <Field label="WhatsApp Number">
          <input
            value={settings.whatsapp}
            onChange={(e) => onChangeSettings({ whatsapp: e.target.value })}
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Store / Office Address">
        <input
          value={settings.address}
          onChange={(e) => onChangeSettings({ address: e.target.value })}
          className={inputClass}
        />
      </Field>

      <Field label="Support Email">
        <input
          value={settings.email}
          onChange={(e) => onChangeSettings({ email: e.target.value })}
          className={inputClass}
        />
      </Field>

      <div className="grid grid-cols-2 gap-2 pt-2 border-t">
        <Field label="Column 2 Heading">
          <input
            value={settings.footerCol1Title || "Information"}
            onChange={(e) => onChangeSettings({ footerCol1Title: e.target.value })}
            className={inputClass}
          />
        </Field>
        <Field label="Column 3 Heading">
          <input
            value={settings.footerCol2Title || "Shop By"}
            onChange={(e) => onChangeSettings({ footerCol2Title: e.target.value })}
            className={inputClass}
          />
        </Field>
        <Field label="Column 4 Heading">
          <input
            value={settings.footerCol3Title || "Support"}
            onChange={(e) => onChangeSettings({ footerCol3Title: e.target.value })}
            className={inputClass}
          />
        </Field>
        <Field label="Column 5 Heading">
          <input
            value={settings.footerCol4Title || "Consumer Policy"}
            onChange={(e) => onChangeSettings({ footerCol4Title: e.target.value })}
            className={inputClass}
          />
        </Field>
      </div>

      <div className="space-y-2 pt-2 border-t">
        <Field label="Facebook Page URL">
          <input
            value={settings.facebookUrl}
            onChange={(e) => onChangeSettings({ facebookUrl: e.target.value })}
            className={inputClass}
          />
        </Field>
        <Field label="Instagram URL">
          <input
            value={settings.instagramUrl}
            onChange={(e) => onChangeSettings({ instagramUrl: e.target.value })}
            className={inputClass}
          />
        </Field>
        <div className="grid grid-cols-2 gap-2">
          <Field label="Google Play App Link">
            <input
              value={settings.playStoreUrl}
              onChange={(e) => onChangeSettings({ playStoreUrl: e.target.value })}
              className={inputClass}
            />
          </Field>
          <Field label="Apple App Store Link">
            <input
              value={settings.appStoreUrl}
              onChange={(e) => onChangeSettings({ appStoreUrl: e.target.value })}
              className={inputClass}
            />
          </Field>
        </div>
      </div>

      <Field label="Bottom Copyright Notice">
        <input
          value={settings.copyright}
          onChange={(e) => onChangeSettings({ copyright: e.target.value })}
          className={inputClass}
        />
      </Field>

      <Field label="Payment Gateways Strip Banner">
        <div className="flex gap-2 items-center">
          <Button
            variant="secondary"
            size="sm"
            icon={ImageIcon}
            onClick={() => onOpenMediaPicker((url) => onChangeSettings({ paymentBannerUrl: url }))}
          >
            Choose From Gallery / Upload
          </Button>
        </div>
      </Field>
    </div>
  );
}

/* ==================== 3. LIVE PRODUCT QUICK-EDITOR (SAVES DIRECTLY TO DB!) ==================== */
export function QuickProductEditor({
  product,
  onClose,
  onSaved,
  onOpenMediaPicker,
}: {
  product: Product;
  onClose: () => void;
  onSaved: (updated: Product) => void;
  onOpenMediaPicker: (cb: (url: string) => void) => void;
}) {
  const [form, setForm] = useState({
    name: product.name,
    price: product.price,
    regularPrice: product.regularPrice ?? "",
    stock: product.stock,
    unitLabel: product.unitLabel || "",
    thumbnail: product.thumbnail,
    isBestSelling: product.isBestSelling,
    isFlashSale: product.isFlashSale,
    isNewArrival: product.isNewArrival,
    isOffered: product.isOffered,
    isOrganicCertified: product.isOrganicCertified,
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm({
      name: product.name,
      price: product.price,
      regularPrice: product.regularPrice ?? "",
      stock: product.stock,
      unitLabel: product.unitLabel || "",
      thumbnail: product.thumbnail,
      isBestSelling: product.isBestSelling,
      isFlashSale: product.isFlashSale,
      isNewArrival: product.isNewArrival,
      isOffered: product.isOffered,
      isOrganicCertified: product.isOrganicCertified,
    });
  }, [product]);

  const saveProduct = async () => {
    setSaving(true);
    try {
      const res = await apiRequest<{ success: boolean; product: Product }>(`/api/admin/products/${product.id}`, {
        method: "PUT",
        body: JSON.stringify({
          name: form.name,
          price: Number(form.price) || product.price,
          regularPrice: form.regularPrice === "" ? null : Number(form.regularPrice),
          stock: Number(form.stock) || 0,
          unitLabel: form.unitLabel || null,
          thumbnail: form.thumbnail,
          isBestSelling: form.isBestSelling,
          isFlashSale: form.isFlashSale,
          isNewArrival: form.isNewArrival,
          isOffered: form.isOffered,
          isOrganicCertified: form.isOrganicCertified,
        }),
      });
      onSaved(res.product);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-3.5 rounded-2xl bg-blue-50/70 border-2 border-[#0d99ff] space-y-3 text-xs">
      <div className="flex items-center justify-between">
        <span className="font-extrabold text-blue-950">Quick Edit Product #{product.id}</span>
        <button type="button" onClick={onClose} className="p-1 rounded hover:bg-blue-100 text-blue-900">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex items-center gap-2.5">
        <SafeImage src={form.thumbnail} alt={form.name} className="w-16 h-16 rounded-xl object-cover border bg-white shrink-0" />
        <div className="space-y-1.5 flex-1">
          <label className="w-full py-1.5 px-2.5 rounded-lg bg-[#1e1e1e] text-white font-bold cursor-pointer inline-flex items-center justify-center gap-1">
            <Upload className="w-3.5 h-3.5" /> Upload Photo
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                const url = await uploadAdminImage(f, "products");
                setForm((p) => ({ ...p, thumbnail: url }));
              }}
            />
          </label>
          <Button
            variant="secondary"
            size="sm"
            icon={ImageIcon}
            className="w-full"
            onClick={() => onOpenMediaPicker((url) => setForm((p) => ({ ...p, thumbnail: url })))}
          >
            From Gallery
          </Button>
        </div>
      </div>

      <Field label="Product Title">
        <input
          value={form.name}
          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
          className={inputClass}
        />
      </Field>

      <div className="grid grid-cols-3 gap-2">
        <Field label="Sale Price (৳)">
          <input
            type="number"
            value={form.price}
            onChange={(e) => setForm((p) => ({ ...p, price: Number(e.target.value) }))}
            className={inputClass}
          />
        </Field>
        <Field label="Old Price (৳)">
          <input
            type="number"
            value={form.regularPrice}
            onChange={(e) => setForm((p) => ({ ...p, regularPrice: e.target.value === "" ? "" : Number(e.target.value) }))}
            placeholder="Optional"
            className={inputClass}
          />
        </Field>
        <Field label="Stock">
          <input
            type="number"
            value={form.stock}
            onChange={(e) => setForm((p) => ({ ...p, stock: Number(e.target.value) }))}
            className={inputClass}
          />
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-1.5 pt-1">
        {(
          [
            ["isBestSelling", "Best Selling"],
            ["isFlashSale", "Flash Sale"],
            ["isOffered", "Discount / Offer"],
            ["isNewArrival", "New Arrival"],
            ["isOrganicCertified", "Organic"],
          ] as const
        ).map(([k, lbl]) => (
          <label key={k} className="flex items-center gap-1.5 bg-white px-2 py-1.5 rounded-lg border cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(form[k])}
              onChange={(e) => setForm((p) => ({ ...p, [k]: e.target.checked }))}
              className="accent-[#ff9149]"
            />
            <span className="font-semibold text-[11px]">{lbl}</span>
          </label>
        ))}
      </div>

      <div className="flex items-center justify-between gap-2 pt-1">
        <button type="button" onClick={onClose} className="text-[11px] font-bold text-blue-800 underline">
          ← Section Settings
        </button>
        <Button variant="primary" size="sm" icon={Save} disabled={saving} onClick={saveProduct}>
          {saving ? "Saving..." : "Save Product Live"}
        </Button>
      </div>
    </div>
  );
}

/* ==================== 4. HANDPICKED PRODUCTS SELECTOR & ORDERER ==================== */
export function HandpickedProductsPicker({
  products,
  selectedIds,
  onChangeIds,
}: {
  products: Product[];
  selectedIds: number[];
  onChangeIds: (next: number[]) => void;
}) {
  const [search, setSearch] = useState("");
  const pMap = new Map(products.map((p) => [p.id, p]));
  const pinned = selectedIds.map((id) => pMap.get(id)).filter((p): p is Product => Boolean(p));

  const filtered = products
    .filter((p) => !search.trim() || p.name.toLowerCase().includes(search.toLowerCase()))
    .slice(0, 20);

  const togglePin = (id: number) => {
    if (selectedIds.includes(id)) {
      onChangeIds(selectedIds.filter((x) => x !== id));
    } else {
      onChangeIds([...selectedIds, id]);
    }
  };

  return (
    <div className="space-y-2.5 p-2.5 rounded-xl bg-gray-50 border text-xs">
      <div className="flex items-center justify-between">
        <span className="font-extrabold text-[#1e1e1e]">Handpicked Products ({pinned.length})</span>
        {pinned.length > 0 && (
          <button type="button" onClick={() => onChangeIds([])} className="text-[10px] font-bold text-rose-600 underline">
            Clear (Use Auto Filter)
          </button>
        )}
      </div>

      {pinned.length > 0 && (
        <div className="space-y-1 max-h-40 overflow-y-auto">
          {pinned.map((p, i) => (
            <div key={p.id} className="p-1.5 rounded-lg bg-white border flex items-center gap-1.5">
              <SafeImage src={p.thumbnail} alt="" className="w-7 h-7 rounded object-cover shrink-0" />
              <span className="flex-1 font-semibold truncate text-[11px]">{p.name}</span>
              <button
                type="button"
                onClick={() => {
                  if (i === 0) return;
                  const next = [...selectedIds];
                  [next[i - 1], next[i]] = [next[i], next[i - 1]];
                  onChangeIds(next);
                }}
                className="p-0.5 text-gray-500 hover:text-[#1e1e1e]"
              >
                <ArrowUp className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (i >= pinned.length - 1) return;
                  const next = [...selectedIds];
                  [next[i + 1], next[i]] = [next[i], next[i + 1]];
                  onChangeIds(next);
                }}
                className="p-0.5 text-gray-500 hover:text-[#1e1e1e]"
              >
                <ArrowDown className="w-3 h-3" />
              </button>
              <button type="button" onClick={() => togglePin(p.id)} className="p-0.5 text-rose-500">
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search catalog to pin exact products..."
        className={`${inputClass} bg-white`}
      />

      <div className="max-h-36 overflow-y-auto space-y-1">
        {filtered.map((p) => {
          const active = selectedIds.includes(p.id);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => togglePin(p.id)}
              className={`w-full p-1.5 rounded-lg border text-left flex items-center gap-2 transition ${
                active ? "border-[#ff9149] bg-[#FFF4EB]" : "border-transparent bg-white hover:border-gray-200"
              }`}
            >
              <SafeImage src={p.thumbnail} alt="" className="w-6 h-6 rounded object-cover shrink-0" />
              <span className="flex-1 truncate font-medium text-[11px]">{p.name}</span>
              <span className="font-bold text-[10px] text-[#ff9149]">{formatTaka(p.price)}</span>
              {active && <Check className="w-3.5 h-3.5 text-[#ff9149] shrink-0" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== 5. QUICK CATEGORY / BRAND / TESTIMONIAL EDITORS ==================== */
export function QuickCategoryEditor({
  category,
  onClose,
  onSaved,
}: {
  category: Category;
  onClose: () => void;
  onSaved: (c: Category) => void;
}) {
  const [name, setName] = useState(category.name);
  const [slug, setSlug] = useState(category.slug);
  const [image, setImage] = useState(category.image || "");
  const [isFeatured, setIsFeatured] = useState(category.isFeatured);
  const [showInNav, setShowInNav] = useState(category.showInNav);

  useEffect(() => {
    setName(category.name);
    setSlug(category.slug);
    setImage(category.image || "");
    setIsFeatured(category.isFeatured);
    setShowInNav(category.showInNav);
  }, [category]);

  return (
    <div className="p-3 rounded-2xl bg-blue-50/70 border-2 border-[#0d99ff] space-y-2.5 text-xs">
      <div className="flex items-center justify-between">
        <span className="font-extrabold text-blue-950">Edit Category: {category.name}</span>
        <button type="button" onClick={onClose}>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="flex items-center gap-2">
        <SafeImage src={image} alt="" className="w-12 h-12 rounded-xl object-cover border bg-white" />
        <label className="flex-1 py-1.5 px-2.5 rounded-lg bg-[#1e1e1e] text-white font-bold cursor-pointer inline-flex items-center justify-center gap-1">
          <Upload className="w-3.5 h-3.5" /> Upload Category Photo
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              const url = await uploadAdminImage(f, "categories");
              setImage(url);
            }}
          />
        </label>
      </div>
      <Field label="Category Name">
        <input value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
      </Field>
      <Field label="URL Slug">
        <input value={slug} onChange={(e) => setSlug(e.target.value)} className={`${inputClass} font-mono`} />
      </Field>
      <Toggle checked={isFeatured} onChange={setIsFeatured} label="Featured on Home Page" />
      <Toggle checked={showInNav} onChange={setShowInNav} label="Show in Top Navigation Bar" />
      <Button
        variant="primary"
        size="sm"
        icon={Save}
        className="w-full"
        onClick={async () => {
          const res = await apiRequest<{ success: boolean; category: Category }>(`/api/admin/categories/${category.id}`, {
            method: "PUT",
            body: JSON.stringify({ name, slug, image: image || null, isFeatured, showInNav }),
          });
          onSaved(res.category);
        }}
      >
        Save Category Live
      </Button>
    </div>
  );
}

export function QuickBrandEditor({
  brand,
  onClose,
  onSaved,
}: {
  brand: Brand;
  onClose: () => void;
  onSaved: (b: Brand) => void;
}) {
  const [name, setName] = useState(brand.name);
  const [logo, setLogo] = useState(brand.logo || "");
  useEffect(() => {
    setName(brand.name);
    setLogo(brand.logo || "");
  }, [brand]);

  return (
    <div className="p-3 rounded-2xl bg-blue-50/70 border-2 border-[#0d99ff] space-y-2.5 text-xs">
      <div className="flex items-center justify-between">
        <span className="font-extrabold text-blue-950">Edit Brand: {brand.name}</span>
        <button type="button" onClick={onClose}>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="flex items-center gap-2">
        <SafeImage src={logo} alt="" className="w-12 h-12 rounded-xl object-contain border bg-white p-1" />
        <label className="flex-1 py-1.5 px-2.5 rounded-lg bg-[#1e1e1e] text-white font-bold cursor-pointer inline-flex items-center justify-center gap-1">
          <Upload className="w-3.5 h-3.5" /> Upload Logo
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              const url = await uploadAdminImage(f, "logos");
              setLogo(url);
            }}
          />
        </label>
      </div>
      <Field label="Brand Name">
        <input value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
      </Field>
      <Button
        variant="primary"
        size="sm"
        icon={Save}
        className="w-full"
        onClick={async () => {
          const res = await apiRequest<{ success: boolean; brand: Brand }>(`/api/admin/brands/${brand.id}`, {
            method: "PUT",
            body: JSON.stringify({ name, logo: logo || null }),
          });
          onSaved(res.brand);
        }}
      >
        Save Brand Live
      </Button>
    </div>
  );
}

export function QuickTestimonialEditor({
  testimonial,
  onClose,
  onSaved,
}: {
  testimonial: Testimonial;
  onClose: () => void;
  onSaved: (t: Testimonial) => void;
}) {
  const [authorName, setAuthorName] = useState(testimonial.authorName);
  const [designation, setDesignation] = useState(testimonial.designation);
  const [quote, setQuote] = useState(testimonial.quote);
  const [rating, setRating] = useState(testimonial.rating || 5);
  const [avatar, setAvatar] = useState(testimonial.avatar || "");

  useEffect(() => {
    setAuthorName(testimonial.authorName);
    setDesignation(testimonial.designation);
    setQuote(testimonial.quote);
    setRating(testimonial.rating || 5);
    setAvatar(testimonial.avatar || "");
  }, [testimonial]);

  return (
    <div className="p-3 rounded-2xl bg-blue-50/70 border-2 border-[#0d99ff] space-y-2.5 text-xs">
      <div className="flex items-center justify-between">
        <span className="font-extrabold text-blue-950">Edit Customer Review</span>
        <button type="button" onClick={onClose}>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="flex items-center gap-2">
        <SafeImage src={avatar} alt="" className="w-11 h-11 rounded-full object-cover border bg-white" />
        <label className="flex-1 py-1.5 px-2.5 rounded-lg bg-[#1e1e1e] text-white font-bold cursor-pointer inline-flex items-center justify-center gap-1">
          <Upload className="w-3.5 h-3.5" /> Upload Customer Photo
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              const url = await uploadAdminImage(f, "avatars");
              setAvatar(url);
            }}
          />
        </label>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Field label="Customer Name">
          <input value={authorName} onChange={(e) => setAuthorName(e.target.value)} className={inputClass} />
        </Field>
        <Field label="Location / Role">
          <input value={designation} onChange={(e) => setDesignation(e.target.value)} className={inputClass} />
        </Field>
      </div>
      <div className="flex items-center gap-1">
        <span className="font-bold mr-2">Stars:</span>
        {[1, 2, 3, 4, 5].map((st) => (
          <button key={st} type="button" onClick={() => setRating(st)} className="text-[#f8b400]">
            <Star className={`w-4 h-4 ${st <= rating ? "fill-current" : "text-gray-300"}`} />
          </button>
        ))}
      </div>
      <Field label="Review Quote">
        <textarea rows={3} value={quote} onChange={(e) => setQuote(e.target.value)} className={inputClass} />
      </Field>
      <Button
        variant="primary"
        size="sm"
        icon={Save}
        className="w-full"
        onClick={async () => {
          const res = await apiRequest<{ success: boolean; testimonial: Testimonial }>(
            `/api/admin/testimonials/${testimonial.id}`,
            {
              method: "PUT",
              body: JSON.stringify({ authorName, designation, quote, rating, avatar: avatar || null }),
            }
          );
          onSaved(res.testimonial);
        }}
      >
        Save Review Live
      </Button>
    </div>
  );
}
