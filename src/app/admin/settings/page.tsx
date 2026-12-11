"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  CreditCard,
  Globe,
  Palette,
  RotateCcw,
  Save,
  Settings,
  ShieldCheck,
  Store,
  Truck,
} from "lucide-react";
import { apiRequest } from "@/lib/api";
import { BRAND, normalizeBrandSettings } from "@/lib/brand";
import type { StoreSettings } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import { Badge, Button, Card, Field, PageHeader, Toggle, inputClass, useConfirm } from "@/components/admin/ui";

type SectionId = "brand" | "identity" | "shipping" | "payments" | "couriers" | "marketing";

export default function AdminSettingsPage() {
  const { settings: ctxSettings, refreshBootstrap, showToast } = useStore();
  const confirm = useConfirm();

  const [savedSnapshot, setSavedSnapshot] = useState<StoreSettings>(ctxSettings);
  const [form, setForm] = useState<StoreSettings>(ctxSettings);
  const [section, setSection] = useState<SectionId>("brand");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiRequest<{ success: boolean; settings: StoreSettings }>("/api/admin/settings")
      .then((res) => {
        const normalized = normalizeBrandSettings(res.settings);
        setSavedSnapshot(normalized);
        setForm(normalized);
      })
      .catch(() => {
        setSavedSnapshot(ctxSettings);
        setForm(ctxSettings);
      });
  }, [ctxSettings]);

  const isDirty = useMemo(() => JSON.stringify(form) !== JSON.stringify(savedSnapshot), [form, savedSnapshot]);

  const handleSave = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setSaving(true);
    try {
      const res = await apiRequest<{ success: boolean; settings: StoreSettings }>("/api/admin/settings", {
        method: "PUT",
        body: JSON.stringify(form),
      });
      setSavedSnapshot(res.settings);
      setForm(res.settings);
      await refreshBootstrap();
      showToast("Store settings published & live storefront updated!", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to save settings", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDiscard = async () => {
    if (!(await confirm({ title: "Discard unsaved configuration changes?", confirmText: "Discard", tone: "danger" }))) {
      return;
    }
    setForm(savedSnapshot);
  };

  const NAV: { id: SectionId; label: string; desc: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "brand", label: "Theme & Color Tokens", desc: "Live CSS variables & custom CSS", icon: Palette },
    { id: "identity", label: "Store Identity & Contact", desc: "Name, hotline, WhatsApp, address", icon: Store },
    { id: "shipping", label: "Shipping & Cart Bar", desc: "Dhaka/Nationwide fees & free threshold", icon: Truck },
    { id: "payments", label: "Payment Gateways & UX", desc: "COD, bKash, Nagad, SSLCommerz", icon: CreditCard },
    { id: "couriers", label: "Couriers & SMS OTP", desc: "Steadfast, Pathao, RedX, OTP gateway", icon: ShieldCheck },
    { id: "marketing", label: "Pixels, CAPI & Security", desc: "GTM, GA4, Meta CAPI, REVE, Age Gate", icon: Globe },
  ];

  return (
    <div className="space-y-5 pb-16">
      <PageHeader
        title="Enterprise Storefront & Integration Settings"
        description="Additive, live-synced configuration for Adi Swad theme tokens, Bangladesh couriers, gateways, and server-side CAPI."
        icon={Settings}
        meta={isDirty ? <Badge tone="amber" dot>Unsaved Changes</Badge> : <Badge tone="green" dot>Synced</Badge>}
        actions={
          <>
            {isDirty && (
              <Button variant="secondary" icon={RotateCcw} onClick={handleDiscard}>
                Discard
              </Button>
            )}
            <Button variant="primary" icon={Save} disabled={saving} onClick={() => handleSave()}>
              {saving ? "Saving..." : "Save All Settings"}
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Section Navigation */}
        <div className="lg:col-span-3 bg-white border border-gray-200 rounded-2xl p-2 space-y-1 shadow-xs">
          {NAV.map((n) => {
            const active = section === n.id;
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => setSection(n.id)}
                className={`w-full p-3 rounded-xl text-left flex items-start gap-2.5 transition ${
                  active ? "bg-[#FFF4EB] text-[#b84e0a] ring-1 ring-[#ff9149]/40" : "hover:bg-gray-50 text-gray-700"
                }`}
              >
                <n.icon className={`w-4 h-4 mt-0.5 shrink-0 ${active ? "text-[#ff9149]" : "text-gray-400"}`} />
                <div className="min-w-0">
                  <div className="text-xs font-extrabold truncate">{n.label}</div>
                  <div className="text-[10.5px] text-gray-500 truncate">{n.desc}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Active Configuration Panel */}
        <form onSubmit={handleSave} className="lg:col-span-9 space-y-5 text-xs">
          {section === "brand" && (
            <Card
              title="Live Brand Color Tokens & Custom CSS"
              description="Updates CSS variables (--primary-color, --secondary-color, --canvas-color) globally."
              actions={
                <Button
                  variant="secondary"
                  size="sm"
                  icon={RotateCcw}
                  onClick={() =>
                    setForm((f) => ({
                      ...f,
                      primaryColor: BRAND.colors.primary,
                      secondaryColor: BRAND.colors.secondary,
                      canvasColor: BRAND.colors.canvas,
                      titleColor: BRAND.colors.title,
                      successColor: BRAND.colors.success,
                      alertColor: BRAND.colors.alert,
                      warningColor: BRAND.colors.warning,
                    }))
                  }
                >
                  Reset Adi Swad Palette
                </Button>
              }
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {(
                  [
                    ["primaryColor", "Primary Accent"],
                    ["secondaryColor", "Dark Header/Nav"],
                    ["canvasColor", "Page Canvas"],
                    ["titleColor", "Typography Title"],
                    ["successColor", "Success Badge"],
                    ["alertColor", "Sale / Alert"],
                    ["warningColor", "Star / Warning"],
                  ] as const
                ).map(([key, label]) => (
                  <div key={key} className="p-3 rounded-xl border bg-gray-50 space-y-1.5">
                    <div className="font-bold text-[11px]">{label}</div>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={form[key]}
                        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                        className="w-8 h-8 rounded cursor-pointer bg-transparent"
                      />
                      <span className="font-mono text-[11px] uppercase">{form[key]}</span>
                    </div>
                  </div>
                ))}
              </div>
              <Field label="Custom Storefront CSS Override">
                <textarea
                  rows={4}
                  value={form.customCss}
                  onChange={(e) => setForm((f) => ({ ...f, customCss: e.target.value }))}
                  placeholder="/* Optional storefront CSS rules */"
                  className={`${inputClass} font-mono`}
                />
              </Field>
            </Card>
          )}

          {section === "identity" && (
            <Card title="Store Identity, Hotline & Footer Metadata">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Store Name">
                  <input value={form.storeName} onChange={(e) => setForm((f) => ({ ...f, storeName: e.target.value }))} className={inputClass} />
                </Field>
                <Field label="Customer Hotline">
                  <input value={form.hotline} onChange={(e) => setForm((f) => ({ ...f, hotline: e.target.value }))} className={inputClass} />
                </Field>
                <Field label="WhatsApp Order Desk">
                  <input value={form.whatsapp} onChange={(e) => setForm((f) => ({ ...f, whatsapp: e.target.value }))} className={inputClass} />
                </Field>
                <Field label="Support Email">
                  <input type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className={inputClass} />
                </Field>
                <Field label="Headquarters / Warehouse Address" className="sm:col-span-2">
                  <input value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} className={inputClass} />
                </Field>
                <Field label="Footer Brand Bio" className="sm:col-span-2">
                  <textarea rows={3} value={form.aboutText} onChange={(e) => setForm((f) => ({ ...f, aboutText: e.target.value }))} className={inputClass} />
                </Field>
              </div>
            </Card>
          )}

          {section === "shipping" && (
            <Card title="Delivery Zones, Free Shipping Threshold & Side-Cart Promo">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                <Field label="Inside Dhaka Fee (৳)">
                  <input
                    type="number"
                    value={form.insideDhakaShipping}
                    onChange={(e) => setForm((f) => ({ ...f, insideDhakaShipping: Number(e.target.value) || 0 }))}
                    className={inputClass}
                  />
                </Field>
                <Field label="Outside Dhaka Fee (৳)">
                  <input
                    type="number"
                    value={form.outsideDhakaShipping}
                    onChange={(e) => setForm((f) => ({ ...f, outsideDhakaShipping: Number(e.target.value) || 0 }))}
                    className={inputClass}
                  />
                </Field>
                <Field label="Free Delivery Unlock ≥ (৳)">
                  <input
                    type="number"
                    value={form.freeDeliveryThreshold}
                    onChange={(e) => setForm((f) => ({ ...f, freeDeliveryThreshold: Number(e.target.value) || 0 }))}
                    className={inputClass}
                  />
                </Field>
              </div>
              <div className="space-y-3 pt-3 border-t">
                <Toggle
                  checked={form.promoAlertEnabled}
                  onChange={(v) => setForm((f) => ({ ...f, promoAlertEnabled: v }))}
                  label="Display Free-Delivery Progress Banner inside Side Cart"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field label="Cart Promo Title">
                    <input value={form.promoAlertTitle} onChange={(e) => setForm((f) => ({ ...f, promoAlertTitle: e.target.value }))} className={inputClass} />
                  </Field>
                  <Field label="Cart Promo Message">
                    <input value={form.promoAlertText} onChange={(e) => setForm((f) => ({ ...f, promoAlertText: e.target.value }))} className={inputClass} />
                  </Field>
                </div>
              </div>
            </Card>
          )}

          {section === "payments" && (
            <Card title="Checkout Payment Gateways & Storefront UX">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-4">
                {(
                  [
                    ["codEnabled", "Cash on Delivery (COD)"],
                    ["bkashEnabled", "bKash Tokenized Checkout"],
                    ["nagadEnabled", "Nagad MFS Checkout"],
                    ["sslcommerzEnabled", "SSLCommerz (Cards & MFS)"],
                    ["sslcommerzSandbox", "SSLCommerz Sandbox Mode"],
                    ["bkashSandbox", "bKash Sandbox Mode"],
                    ["sideCartAutoOpen", "Auto-Open Drawer on Add to Cart"],
                    ["showFlashSaleBtn", "Header Flash Sale Pill"],
                    ["showRecentPurchaseToast", "Live Recent-Purchase Social Proof"],
                    ["signupPopupEnabled", "First-Order Welcome Coupon Modal"],
                  ] as const
                ).map(([k, lbl]) => (
                  <div key={k} className="p-3 rounded-xl border bg-gray-50/70">
                    <Toggle checked={Boolean(form[k])} onChange={(v) => setForm((f) => ({ ...f, [k]: v }))} label={lbl} />
                  </div>
                ))}
              </div>
              <Field
                label="SSLCommerz Store ID"
                hint="Store passwords & bKash app secrets remain strictly in server .env and are never exposed to the browser."
              >
                <input
                  value={form.sslcommerzStoreId || ""}
                  onChange={(e) => setForm((f) => ({ ...f, sslcommerzStoreId: e.target.value }))}
                  placeholder="adisw66f123456sandbox"
                  className={`${inputClass} font-mono`}
                />
              </Field>
            </Card>
          )}

          {section === "couriers" && (
            <Card title="Bangladesh Carrier Integrations & SMS OTP">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <Field label="Default Dispatch Carrier">
                  <select
                    value={form.defaultCourier || "STEADFAST"}
                    onChange={(e) => setForm((f) => ({ ...f, defaultCourier: e.target.value as StoreSettings["defaultCourier"] }))}
                    className={inputClass}
                  >
                    <option value="STEADFAST">Steadfast Courier</option>
                    <option value="PATHAO">Pathao Parcel</option>
                    <option value="REDX">RedX Logistics</option>
                    <option value="OWN_RIDER">Own Dhaka Rider</option>
                  </select>
                </Field>
                <Field label="SMS OTP Gateway">
                  <select
                    value={form.smsProvider || "DEV"}
                    onChange={(e) => setForm((f) => ({ ...f, smsProvider: e.target.value as StoreSettings["smsProvider"] }))}
                    className={inputClass}
                  >
                    <option value="DEV">DEV Fallback (Labeled Sandbox OTP)</option>
                    <option value="BULKSMSBD">BulkSMSBD HTTP</option>
                    <option value="SSLWIRELESS">SSL Wireless</option>
                    <option value="GREENWEB">GreenWeb BD</option>
                  </select>
                </Field>
              </div>
              <div className="flex flex-wrap gap-6 pt-2 border-t">
                <Toggle checked={Boolean(form.steadfastEnabled)} onChange={(v) => setForm((f) => ({ ...f, steadfastEnabled: v }))} label="Steadfast Enabled" />
                <Toggle checked={Boolean(form.pathaoEnabled)} onChange={(v) => setForm((f) => ({ ...f, pathaoEnabled: v }))} label="Pathao Enabled" />
                <Toggle checked={Boolean(form.redxEnabled)} onChange={(v) => setForm((f) => ({ ...f, redxEnabled: v }))} label="RedX Enabled" />
              </div>
            </Card>
          )}

          {section === "marketing" && (
            <Card title="Analytics Pixels, Server-Side Meta CAPI, REVE Chat & Age Gate">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <Field label="Google Tag Manager ID">
                  <input value={form.gtmId} onChange={(e) => setForm((f) => ({ ...f, gtmId: e.target.value }))} className={`${inputClass} font-mono`} />
                </Field>
                <Field label="GA4 Measurement ID">
                  <input value={form.ga4Id} onChange={(e) => setForm((f) => ({ ...f, ga4Id: e.target.value }))} className={`${inputClass} font-mono`} />
                </Field>
                <Field label="Meta Pixel ID">
                  <input value={form.metaPixelId} onChange={(e) => setForm((f) => ({ ...f, metaPixelId: e.target.value }))} className={`${inputClass} font-mono`} />
                </Field>
                <Field label="REVE Live Chat Account ID">
                  <input value={form.reveChatAccountId} onChange={(e) => setForm((f) => ({ ...f, reveChatAccountId: e.target.value }))} className={`${inputClass} font-mono`} />
                </Field>
                <Field label="Google OAuth Client ID">
                  <input value={form.googleOAuthClientId || ""} onChange={(e) => setForm((f) => ({ ...f, googleOAuthClientId: e.target.value }))} className={`${inputClass} font-mono`} />
                </Field>
                <Field label="reCAPTCHA v3 Site Key">
                  <input value={form.recaptchaSiteKey || ""} onChange={(e) => setForm((f) => ({ ...f, recaptchaSiteKey: e.target.value }))} className={`${inputClass} font-mono`} />
                </Field>
              </div>
              <div className="flex flex-wrap gap-6 pt-3 border-t">
                <Toggle checked={Boolean(form.capiEnabled)} onChange={(v) => setForm((f) => ({ ...f, capiEnabled: v }))} label="Meta Server-Side CAPI Relay" />
                <Toggle checked={Boolean(form.reveChatEnabled)} onChange={(v) => setForm((f) => ({ ...f, reveChatEnabled: v }))} label="Mount REVE Live Chat" />
                <Toggle checked={Boolean(form.ageVerificationEnabled)} onChange={(v) => setForm((f) => ({ ...f, ageVerificationEnabled: v }))} label="18+ Age Verification Gate" />
              </div>
            </Card>
          )}
        </form>
      </div>

      {/* Sticky Unsaved Changes Bar */}
      {isDirty && (
        <div className="fixed bottom-4 right-6 z-40 bg-[#1e1e1e] text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-4 text-xs">
          <span className="font-bold">You have unsaved configuration changes</span>
          <Button variant="secondary" size="sm" onClick={handleDiscard}>
            Discard
          </Button>
          <Button variant="primary" size="sm" icon={Save} disabled={saving} onClick={() => handleSave()}>
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      )}
    </div>
  );
}
