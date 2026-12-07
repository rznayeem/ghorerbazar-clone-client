"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Dices, Image as ImageIcon, Megaphone, Plus, Sparkles, Tag, Trash2, Upload } from "lucide-react";
import { apiRequest, formatTaka, resolveImageUrl, uploadAdminImage } from "@/lib/api";
import type { Banner, WebPopup } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import {
  Badge,
  Button,
  DataTable,
  Drawer,
  Field,
  PageHeader,
  SegmentedControl,
  Toggle,
  inputClass,
  useConfirm,
} from "@/components/admin/ui";

interface CouponRecord {
  id: number;
  code: string;
  description?: string | null;
  type: "PERCENT" | "FIXED";
  value: number;
  minOrderAmount: number;
  maxDiscount?: number | null;
  usageLimit?: number | null;
  usedCount: number;
  expiresAt?: string | null;
  isActive: boolean;
}

export default function AdminMarketingPage() {
  const { showToast, refreshBootstrap } = useStore();
  const confirm = useConfirm();

  const [tab, setTab] = useState<"banners" | "coupons" | "popups">("banners");
  const [banners, setBanners] = useState<Banner[]>([]);
  const [coupons, setCoupons] = useState<CouponRecord[]>([]);
  const [popups, setPopups] = useState<WebPopup[]>([]);
  const [loading, setLoading] = useState(true);

  const [drawerOpen, setDrawerOpen] = useState<"banner" | "coupon" | "popup" | null>(null);

  const [bForm, setBForm] = useState({
    slot: "HERO_MAIN" as Banner["slot"],
    title: "",
    desktopImage: "/media/banners/v4WL81794205199-dark-1000x400.png",
    mobileImage: "",
    linkUrl: "/shop",
    sortOrder: "1",
  });

  const [cForm, setCForm] = useState({
    code: "",
    description: "",
    type: "PERCENT" as "PERCENT" | "FIXED",
    value: "10",
    minOrderAmount: "500",
    maxDiscount: "300",
    usageLimit: "200",
  });

  const [pForm, setPForm] = useState({
    name: "",
    image: "/media/banners/IVSLi1794206372-500x410.jpg",
    link: "/offered/product",
    popupStyle: "2",
    firstTimeOnly: false,
    sessionTime: "60",
  });

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [bRes, cRes, pRes] = await Promise.all([
        apiRequest<{ success: boolean; banners: Banner[] }>("/api/admin/banners"),
        apiRequest<{ success: boolean; coupons: CouponRecord[] }>("/api/admin/coupons"),
        apiRequest<{ success: boolean; popups: WebPopup[] }>("/api/admin/popups"),
      ]);
      setBanners(bRes.banners || []);
      setCoupons(cRes.coupons || []);
      setPopups(pRes.popups || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll().catch(() => {});
  }, [loadAll]);

  const addBanner = async (e?: React.FormEvent) => {
    e?.preventDefault();
    try {
      await apiRequest("/api/admin/banners", {
        method: "POST",
        body: JSON.stringify({
          ...bForm,
          mobileImage: bForm.mobileImage || null,
          sortOrder: Number(bForm.sortOrder) || 1,
        }),
      });
      setDrawerOpen(null);
      setBForm((f) => ({ ...f, title: "" }));
      showToast("Banner published!", "success");
      await loadAll();
      refreshBootstrap();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed", "error");
    }
  };

  const addCoupon = async (e?: React.FormEvent) => {
    e?.preventDefault();
    try {
      await apiRequest("/api/admin/coupons", {
        method: "POST",
        body: JSON.stringify({
          code: cForm.code.trim().toUpperCase(),
          description: cForm.description || null,
          type: cForm.type,
          value: Number(cForm.value),
          minOrderAmount: Number(cForm.minOrderAmount) || 0,
          maxDiscount: cForm.maxDiscount ? Number(cForm.maxDiscount) : null,
          usageLimit: cForm.usageLimit ? Number(cForm.usageLimit) : null,
        }),
      });
      setDrawerOpen(null);
      setCForm((f) => ({ ...f, code: "", description: "" }));
      showToast("Coupon created!", "success");
      await loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed", "error");
    }
  };

  const addPopup = async (e?: React.FormEvent) => {
    e?.preventDefault();
    try {
      await apiRequest("/api/admin/popups", {
        method: "POST",
        body: JSON.stringify({
          name: pForm.name,
          image: pForm.image,
          link: pForm.link || null,
          popupStyle: Number(pForm.popupStyle) || 1,
          firstTimeOnly: pForm.firstTimeOnly,
          sessionTime: Number(pForm.sessionTime) || 60,
        }),
      });
      setDrawerOpen(null);
      setPForm((f) => ({ ...f, name: "" }));
      showToast("Promotional popup created!", "success");
      await loadAll();
      refreshBootstrap();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed", "error");
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Growth, Banners, Promo Coupons & Popups"
        description="Manage hero carousel slots, capped promo codes, and behavior-triggered conversion popups."
        icon={Megaphone}
        actions={
          <Button
            variant="primary"
            icon={Plus}
            onClick={() => setDrawerOpen(tab === "banners" ? "banner" : tab === "coupons" ? "coupon" : "popup")}
          >
            {tab === "banners" ? "New Banner" : tab === "coupons" ? "New Coupon" : "New Popup"}
          </Button>
        }
      />

      <SegmentedControl
        value={tab}
        onChange={setTab}
        options={[
          { value: "banners", label: "Hero & Promo Banners", icon: ImageIcon, count: banners.length },
          { value: "coupons", label: "Discount Coupons", icon: Tag, count: coupons.length },
          { value: "popups", label: "Web Popups", icon: Sparkles, count: popups.length },
        ]}
      />

      {tab === "banners" && (
        <DataTable
          rows={banners}
          rowKey={(b) => b.id}
          loading={loading}
          selectable={false}
          searchFn={(b, q) => b.title.toLowerCase().includes(q) || b.slot.toLowerCase().includes(q)}
          columns={[
            {
              key: "preview",
              header: "Creative",
              cell: (b) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={resolveImageUrl(b.desktopImage)} alt={b.title} className="w-36 h-16 object-cover rounded-xl border" />
              ),
            },
            {
              key: "title",
              header: "Title & Destination",
              sortValue: (b) => b.title,
              cell: (b) => (
                <div>
                  <div className="font-bold text-[#222831]">{b.title}</div>
                  <div className="text-[11px] font-mono text-gray-400">{b.linkUrl || "/"}</div>
                </div>
              ),
            },
            { key: "slot", header: "Placement Slot", sortValue: (b) => b.slot, cell: (b) => <Badge tone="teal">{b.slot}</Badge> },
            {
              key: "active",
              header: "Live",
              align: "center",
              cell: (b) => (
                <Toggle
                  checked={b.isActive}
                  onChange={async (v) => {
                    await apiRequest(`/api/admin/banners/${b.id}`, { method: "PUT", body: JSON.stringify({ isActive: v }) });
                    await loadAll();
                    refreshBootstrap();
                  }}
                />
              ),
            },
            {
              key: "del",
              header: "",
              align: "right",
              cell: (b) => (
                <Button
                  variant="ghost"
                  size="sm"
                  icon={Trash2}
                  onClick={async () => {
                    if (!(await confirm({ title: `Delete banner "${b.title}"?`, tone: "danger" }))) return;
                    await apiRequest(`/api/admin/banners/${b.id}`, { method: "DELETE" });
                    await loadAll();
                    refreshBootstrap();
                  }}
                />
              ),
            },
          ]}
        />
      )}

      {tab === "coupons" && (
        <DataTable
          rows={coupons}
          rowKey={(c) => c.id}
          loading={loading}
          selectable={false}
          exportFileName="promo-coupons"
          searchFn={(c, q) => c.code.toLowerCase().includes(q) || (c.description || "").toLowerCase().includes(q)}
          columns={[
            {
              key: "code",
              header: "Promo Code",
              sortValue: (c) => c.code,
              cell: (c) => (
                <div>
                  <div className="font-mono font-extrabold text-[#041f1e]">{c.code}</div>
                  <div className="text-[11px] text-gray-400">{c.description}</div>
                </div>
              ),
            },
            {
              key: "value",
              header: "Discount",
              sortValue: (c) => c.value,
              cell: (c) => (
                <Badge tone="orange">{c.type === "PERCENT" ? `${c.value}% OFF` : `${formatTaka(c.value)} OFF`}</Badge>
              ),
            },
            {
              key: "min",
              header: "Min Cart / Cap",
              cell: (c) => (
                <span className="text-gray-600">
                  Min {formatTaka(c.minOrderAmount)}
                  {c.maxDiscount ? ` • Cap ${formatTaka(c.maxDiscount)}` : ""}
                </span>
              ),
            },
            {
              key: "usage",
              header: "Redemptions",
              sortValue: (c) => c.usedCount,
              cell: (c) => (
                <div>
                  <div className="font-bold">
                    {c.usedCount} / {c.usageLimit || "∞"}
                  </div>
                  {c.usageLimit ? (
                    <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden mt-1">
                      <div
                        className="h-full bg-[#f48721]"
                        style={{ width: `${Math.min(100, Math.round((c.usedCount / c.usageLimit) * 100))}%` }}
                      />
                    </div>
                  ) : null}
                </div>
              ),
            },
            {
              key: "active",
              header: "Active",
              align: "center",
              cell: (c) => (
                <Toggle
                  checked={c.isActive}
                  onChange={async (v) => {
                    await apiRequest(`/api/admin/coupons/${c.id}`, { method: "PUT", body: JSON.stringify({ isActive: v }) });
                    loadAll();
                  }}
                />
              ),
            },
            {
              key: "del",
              header: "",
              align: "right",
              cell: (c) => (
                <Button
                  variant="ghost"
                  size="sm"
                  icon={Trash2}
                  onClick={async () => {
                    if (!(await confirm({ title: `Delete coupon ${c.code}?`, tone: "danger" }))) return;
                    await apiRequest(`/api/admin/coupons/${c.id}`, { method: "DELETE" });
                    loadAll();
                  }}
                />
              ),
            },
          ]}
        />
      )}

      {tab === "popups" && (
        <DataTable
          rows={popups}
          rowKey={(p) => p.id}
          loading={loading}
          selectable={false}
          columns={[
            {
              key: "img",
              header: "Creative",
              cell: (p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={resolveImageUrl(p.image)} alt={p.name} className="w-20 h-16 object-cover rounded-xl border" />
              ),
            },
            { key: "name", header: "Campaign", cell: (p) => <span className="font-bold text-[#222831]">{p.name}</span> },
            {
              key: "style",
              header: "Trigger & Cooldown",
              cell: (p) => (
                <span>
                  Style #{p.popupStyle ?? p.popup_style ?? 1} • {p.sessionTime ?? p.session_time ?? 60}m cooldown
                </span>
              ),
            },
            {
              key: "active",
              header: "Live",
              align: "center",
              cell: (p) => (
                <Toggle
                  checked={Boolean(p.isActive)}
                  onChange={async (v) => {
                    await apiRequest(`/api/admin/popups/${p.id}`, { method: "PUT", body: JSON.stringify({ isActive: v }) });
                    await loadAll();
                    refreshBootstrap();
                  }}
                />
              ),
            },
            {
              key: "del",
              header: "",
              align: "right",
              cell: (p) => (
                <Button
                  variant="ghost"
                  size="sm"
                  icon={Trash2}
                  onClick={async () => {
                    if (!(await confirm({ title: `Delete popup "${p.name}"?`, tone: "danger" }))) return;
                    await apiRequest(`/api/admin/popups/${p.id}`, { method: "DELETE" });
                    await loadAll();
                    refreshBootstrap();
                  }}
                />
              ),
            },
          ]}
        />
      )}

      {/* Banner Drawer */}
      <Drawer
        open={drawerOpen === "banner"}
        onClose={() => setDrawerOpen(null)}
        title="Publish Storefront Banner"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setDrawerOpen(null)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => addBanner()}>
              Publish Banner
            </Button>
          </div>
        }
      >
        <form onSubmit={addBanner} className="space-y-3.5 text-xs">
          <Field label="Placement Slot">
            <select value={bForm.slot} onChange={(e) => setBForm((f) => ({ ...f, slot: e.target.value as Banner["slot"] }))} className={inputClass}>
              <option value="HERO_MAIN">Hero Main Slider (8-col)</option>
              <option value="HERO_SIDE">Hero Side Promo (4-col)</option>
              <option value="MID_FULL">Mid-Page Full Width</option>
            </select>
          </Field>
          <Field label="Banner Title *">
            <input required value={bForm.title} onChange={(e) => setBForm((f) => ({ ...f, title: e.target.value }))} className={inputClass} />
          </Field>
          <Field label="Desktop Image *">
            <div className="flex gap-2">
              <input required value={bForm.desktopImage} onChange={(e) => setBForm((f) => ({ ...f, desktopImage: e.target.value }))} className={inputClass} />
              <label className="px-3 py-2 rounded-lg bg-[#041f1e] text-white font-bold cursor-pointer inline-flex items-center shrink-0">
                <Upload className="w-3.5 h-3.5" />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const url = await uploadAdminImage(file, "banners");
                    setBForm((f) => ({ ...f, desktopImage: url }));
                  }}
                />
              </label>
            </div>
          </Field>
          <Field label="Mobile Image (Optional)">
            <input value={bForm.mobileImage} onChange={(e) => setBForm((f) => ({ ...f, mobileImage: e.target.value }))} className={inputClass} />
          </Field>
          <Field label="Click Destination URL">
            <input value={bForm.linkUrl} onChange={(e) => setBForm((f) => ({ ...f, linkUrl: e.target.value }))} className={`${inputClass} font-mono`} />
          </Field>
        </form>
      </Drawer>

      {/* Coupon Drawer */}
      <Drawer
        open={drawerOpen === "coupon"}
        onClose={() => setDrawerOpen(null)}
        title="Create Promotional Coupon"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setDrawerOpen(null)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => addCoupon()}>
              Create Coupon
            </Button>
          </div>
        }
      >
        <form onSubmit={addCoupon} className="space-y-3.5 text-xs">
          <Field label="Coupon Code *">
            <div className="flex gap-2">
              <input
                required
                value={cForm.code}
                onChange={(e) => setCForm((f) => ({ ...f, code: e.target.value.toUpperCase() }))}
                placeholder="HARVEST15"
                className={`${inputClass} font-mono font-extrabold uppercase`}
              />
              <Button
                variant="secondary"
                icon={Dices}
                onClick={() =>
                  setCForm((f) => ({
                    ...f,
                    code: `GB${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
                  }))
                }
              >
                Generate
              </Button>
            </div>
          </Field>
          <Field label="Offer Description">
            <input value={cForm.description} onChange={(e) => setCForm((f) => ({ ...f, description: e.target.value }))} className={inputClass} />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Discount Type">
              <select value={cForm.type} onChange={(e) => setCForm((f) => ({ ...f, type: e.target.value as "PERCENT" | "FIXED" }))} className={inputClass}>
                <option value="PERCENT">Percentage (%)</option>
                <option value="FIXED">Flat Taka (৳)</option>
              </select>
            </Field>
            <Field label="Value *">
              <input type="number" required value={cForm.value} onChange={(e) => setCForm((f) => ({ ...f, value: e.target.value }))} className={inputClass} />
            </Field>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <Field label="Min Order (৳)">
              <input type="number" value={cForm.minOrderAmount} onChange={(e) => setCForm((f) => ({ ...f, minOrderAmount: e.target.value }))} className={inputClass} />
            </Field>
            <Field label="Max Cap (৳)">
              <input type="number" value={cForm.maxDiscount} onChange={(e) => setCForm((f) => ({ ...f, maxDiscount: e.target.value }))} className={inputClass} />
            </Field>
            <Field label="Usage Limit">
              <input type="number" value={cForm.usageLimit} onChange={(e) => setCForm((f) => ({ ...f, usageLimit: e.target.value }))} className={inputClass} />
            </Field>
          </div>
        </form>
      </Drawer>

      {/* Popup Drawer with Live Simulator */}
      <Drawer
        open={drawerOpen === "popup"}
        onClose={() => setDrawerOpen(null)}
        title="Create Conversion Web Popup"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setDrawerOpen(null)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => addPopup()}>
              Publish Popup
            </Button>
          </div>
        }
      >
        <form onSubmit={addPopup} className="space-y-3.5 text-xs">
          <Field label="Campaign Name *">
            <input required value={pForm.name} onChange={(e) => setPForm((f) => ({ ...f, name: e.target.value }))} className={inputClass} />
          </Field>
          <Field label="Creative Image *">
            <input required value={pForm.image} onChange={(e) => setPForm((f) => ({ ...f, image: e.target.value }))} className={inputClass} />
          </Field>
          <Field label="Destination URL">
            <input value={pForm.link} onChange={(e) => setPForm((f) => ({ ...f, link: e.target.value }))} className={`${inputClass} font-mono`} />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Display Style">
              <select value={pForm.popupStyle} onChange={(e) => setPForm((f) => ({ ...f, popupStyle: e.target.value }))} className={inputClass}>
                <option value="1">Style 1 — Center Modal</option>
                <option value="2">Style 2 — Corner Flyout</option>
                <option value="3">Style 3 — Full Promo Card</option>
              </select>
            </Field>
            <Field label="Cooldown (Minutes)">
              <input type="number" value={pForm.sessionTime} onChange={(e) => setPForm((f) => ({ ...f, sessionTime: e.target.value }))} className={inputClass} />
            </Field>
          </div>
          <Toggle checked={pForm.firstTimeOnly} onChange={(v) => setPForm((f) => ({ ...f, firstTimeOnly: v }))} label="Show only to first-time visitors" />

          <div className="pt-3 border-t space-y-1.5">
            <div className="text-[10px] font-extrabold uppercase text-gray-400">Live Storefront Simulator</div>
            <div className="relative h-44 rounded-xl bg-gray-900/80 overflow-hidden p-3 flex items-center justify-center">
              <div
                className={`bg-white rounded-xl overflow-hidden shadow-2xl border ${
                  pForm.popupStyle === "2" ? "w-36 absolute bottom-2 right-2" : "w-48"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={resolveImageUrl(pForm.image)} alt="" className="w-full h-24 object-cover" />
                <div className="p-2 text-center">
                  <div className="font-extrabold text-[10px] truncate">{pForm.name || "Campaign Offer"}</div>
                  <div className="text-[9px] text-[#f48721] font-bold">Shop Now →</div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </Drawer>
    </div>
  );
}
