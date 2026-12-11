"use client";

import React from "react";
import Link from "next/link";
import { Camera, Mail, MapPin, Pencil, Phone, Facebook, Instagram, Twitter, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { resolveImageUrl, uploadAdminImage } from "@/lib/api";
import { BRAND, getFooterLogoUrl } from "@/lib/brand";
import type { StoreSettings } from "@/types/store";

function FooterInlineText({
  value,
  editable,
  onChange,
  as: Tag = "span",
  className = "",
}: {
  value: string;
  editable?: boolean;
  onChange?: (v: string) => void;
  as?: "span" | "p" | "h3";
  className?: string;
}) {
  if (!editable || !onChange) return <Tag className={className}>{value}</Tag>;
  return (
    <Tag
      contentEditable
      suppressContentEditableWarning
      onClick={(e) => e.stopPropagation()}
      onBlur={(e) => {
        const next = e.currentTarget.innerText.trim();
        if (next !== value) onChange(next);
      }}
      className={`${className} outline-none rounded px-1 -mx-1 hover:ring-1 hover:ring-[#ff9149] focus:ring-2 focus:ring-[#ff9149] cursor-text`}
    >
      {value}
    </Tag>
  );
}

export default function Footer({
  settingsOverride,
  editable = false,
  selected = false,
  onSelect,
  onUpdateSettings,
}: {
  settingsOverride?: StoreSettings;
  editable?: boolean;
  selected?: boolean;
  onSelect?: () => void;
  onUpdateSettings?: (patch: Partial<StoreSettings>) => void;
} = {}) {
  const { bootstrap, settings: ctxSettings } = useStore();
  const settings = settingsOverride || ctxSettings;
  const cmsPages = bootstrap?.cmsPages || [];
  const footerCategories = bootstrap?.footerCategories || [];

  const infoPages = cmsPages.filter((p) => p.groupName === "Information");
  const supportPages = cmsPages.filter((p) => p.groupName === "Support");
  const policyPages = cmsPages.filter((p) => p.groupName === "Consumer Policy");

  const isDarkFooter = settings.footerStyle !== "style-3";

  return (
    <footer
      onClick={(e) => {
        if (!editable) return;
        e.stopPropagation();
        onSelect?.();
      }}
      className={`relative mt-16 pb-20 lg:pb-0 group/ftr ${
        isDarkFooter
          ? "bg-[#1e1e1e] text-[#e7e1da] border-t-4 border-[#ff9149]"
          : "bg-white border-t border-[#e8ddd2]"
      } ${editable ? "cursor-pointer" : ""}`}
    >
      {editable && (
        <>
          <div
            className={`pointer-events-none absolute inset-1 rounded-xl border-2 z-20 transition ${
              selected ? "border-[#0d99ff] ring-2 ring-[#0d99ff]/20" : "border-transparent group-hover/ftr:border-[#ff9149]/75"
            }`}
          />
          <div
            className={`absolute top-2 left-4 z-30 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1e1e1e] text-white text-[11px] font-extrabold shadow-lg transition ${
              selected ? "opacity-100" : "opacity-0 group-hover/ftr:opacity-100"
            }`}
          >
            <Pencil className="w-3 h-3 text-[#ff9149]" /> Global Footer — Click any text or logo to edit
          </div>
        </>
      )}

      <div className="gb-container py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Column 1: Brand & Contact (Bengali আদি স্বাদ logo in footer) */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-3.5">
            <div className="relative inline-block group/flogo">
              <Link href="/" onClick={(e) => editable && e.preventDefault()} className="inline-block">
                <img
                  src={resolveImageUrl(getFooterLogoUrl(settings.logoUrl, isDarkFooter))}
                  alt={`${settings.storeName} (${BRAND.bengaliName})`}
                  className="h-14 w-auto object-contain"
                />
              </Link>
              {editable && onUpdateSettings && (
                <label
                  onClick={(e) => e.stopPropagation()}
                  className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded bg-black/80 hover:bg-[#ff9149] text-white text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer opacity-0 group-hover/flogo:opacity-100 transition shadow"
                >
                  <Camera className="w-3 h-3" /> Logo
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await uploadAdminImage(f, "logos");
                      onUpdateSettings({ logoUrl: url });
                    }}
                  />
                </label>
              )}
            </div>
            <FooterInlineText
              as="p"
              value={settings.aboutText}
              editable={editable}
              onChange={(v) => onUpdateSettings?.({ aboutText: v })}
              className={`text-xs leading-relaxed ${isDarkFooter ? "text-gray-300" : "text-gray-600"}`}
            />
            <div className={`space-y-2 text-xs pt-1 ${isDarkFooter ? "text-gray-200" : "text-gray-700"}`}>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[var(--primary-color)] shrink-0 mt-0.5" />
                <FooterInlineText
                  value={settings.address}
                  editable={editable}
                  onChange={(v) => onUpdateSettings?.({ address: v })}
                />
              </div>
              <a
                href={editable ? undefined : `tel:${settings.hotline}`}
                onClick={(e) => editable && e.preventDefault()}
                className="flex items-center gap-2 hover:text-[var(--primary-color)]"
              >
                <Phone className="w-4 h-4 text-[var(--primary-color)] shrink-0" />
                <FooterInlineText
                  value={settings.hotline}
                  editable={editable}
                  onChange={(v) => onUpdateSettings?.({ hotline: v })}
                />
              </a>
              <a
                href={editable ? undefined : `mailto:${settings.email}`}
                onClick={(e) => editable && e.preventDefault()}
                className="flex items-center gap-2 hover:text-[var(--primary-color)]"
              >
                <Mail className="w-4 h-4 text-[var(--primary-color)] shrink-0" />
                <FooterInlineText
                  value={settings.email}
                  editable={editable}
                  onChange={(v) => onUpdateSettings?.({ email: v })}
                />
              </a>
            </div>
            {/* Social Icons */}
            <div className="flex items-center gap-2 pt-2">
              {settings.facebookUrl ? (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => editable && e.preventDefault()}
                  className="w-8 h-8 rounded-full bg-[#FDF6EE] border border-[#e8ddd2] flex items-center justify-center text-[#2a2725] hover:bg-[var(--primary-color)] hover:text-white transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              ) : null}
              {settings.instagramUrl ? (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => editable && e.preventDefault()}
                  className="w-8 h-8 rounded-full bg-[#FDF6EE] border border-[#e8ddd2] flex items-center justify-center text-[#2a2725] hover:bg-[var(--primary-color)] hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              ) : null}
              {settings.twitterUrl ? (
                <a
                  href={settings.twitterUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => editable && e.preventDefault()}
                  className="w-8 h-8 rounded-full bg-[#FDF6EE] border border-[#e8ddd2] flex items-center justify-center text-[#2a2725] hover:bg-[var(--primary-color)] hover:text-white transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              ) : null}
            </div>
            {/* Mobile App Badges */}
            <div className="flex items-center gap-2 pt-1">
              <a href={settings.playStoreUrl || "#"} target="_blank" rel="noreferrer" onClick={(e) => editable && e.preventDefault()}>
                <img src="/media/ui/google-play.svg" alt="Google Play" className="h-8 w-auto" />
              </a>
              <a href={settings.appStoreUrl || "#"} target="_blank" rel="noreferrer" onClick={(e) => editable && e.preventDefault()}>
                <img src="/media/ui/app-store.svg" alt="App Store" className="h-8 w-auto" />
              </a>
            </div>
          </div>

          {/* Column 2: Information */}
          <div>
            <FooterInlineText
              as="h3"
              value={settings.footerCol1Title || "Information"}
              editable={editable}
              onChange={(v) => onUpdateSettings?.({ footerCol1Title: v })}
              className={`text-sm font-bold mb-4 uppercase tracking-wide ${isDarkFooter ? "text-white" : "text-[#1e1e1e]"}`}
            />
            <ul className={`space-y-2.5 text-xs ${isDarkFooter ? "text-gray-300" : "text-gray-600"}`}>
              {infoPages.map((p) => (
                <li key={p.slug}>
                  <Link href={`/page/${p.slug}`} onClick={(e) => editable && e.preventDefault()} className="hover:text-[var(--primary-color)] transition-colors">
                    {p.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/faq" onClick={(e) => editable && e.preventDefault()} className="hover:text-[var(--primary-color)] transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/track/order" onClick={(e) => editable && e.preventDefault()} className="hover:text-[var(--primary-color)] transition-colors">
                  Track Your Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Shop By */}
          <div>
            <FooterInlineText
              as="h3"
              value={settings.footerCol2Title || "Shop By"}
              editable={editable}
              onChange={(v) => onUpdateSettings?.({ footerCol2Title: v })}
              className={`text-sm font-bold mb-4 uppercase tracking-wide ${isDarkFooter ? "text-white" : "text-[#1e1e1e]"}`}
            />
            <ul className={`space-y-2.5 text-xs ${isDarkFooter ? "text-gray-300" : "text-gray-600"}`}>
              {footerCategories.slice(0, 7).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/collections/${cat.slug}`}
                    onClick={(e) => editable && e.preventDefault()}
                    className="hover:text-[var(--primary-color)] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/all-brands" onClick={(e) => editable && e.preventDefault()} className="hover:text-[var(--primary-color)] transition-colors">
                  Our Purity &amp; Craft
                </Link>
              </li>
              <li>
                <Link href="/offered/product" onClick={(e) => editable && e.preventDefault()} className="hover:text-[var(--primary-color)] font-semibold">
                  Offer Zone &amp; Flash Sale
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Support */}
          <div>
            <FooterInlineText
              as="h3"
              value={settings.footerCol3Title || "Support"}
              editable={editable}
              onChange={(v) => onUpdateSettings?.({ footerCol3Title: v })}
              className={`text-sm font-bold mb-4 uppercase tracking-wide ${isDarkFooter ? "text-white" : "text-[#1e1e1e]"}`}
            />
            <ul className={`space-y-2.5 text-xs ${isDarkFooter ? "text-gray-300" : "text-gray-600"}`}>
              {supportPages.map((p) => (
                <li key={p.slug}>
                  <Link href={`/page/${p.slug}`} onClick={(e) => editable && e.preventDefault()} className="hover:text-[var(--primary-color)] transition-colors">
                    {p.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/account" onClick={(e) => editable && e.preventDefault()} className="hover:text-[var(--primary-color)] transition-colors">
                  My Account
                </Link>
              </li>
              <li>
                <Link href="/my/wishlists" onClick={(e) => editable && e.preventDefault()} className="hover:text-[var(--primary-color)] transition-colors">
                  My Wishlist
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  onClick={(e) => editable && e.preventDefault()}
                  className={`inline-flex items-center gap-1.5 font-bold hover:text-[var(--primary-color)] ${isDarkFooter ? "text-[#ff9149]" : "text-[#1e1e1e]"}`}
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[var(--primary-color)]" />
                  Business Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Consumer Policy */}
          <div>
            <FooterInlineText
              as="h3"
              value={settings.footerCol4Title || "Consumer Policy"}
              editable={editable}
              onChange={(v) => onUpdateSettings?.({ footerCol4Title: v })}
              className={`text-sm font-bold mb-4 uppercase tracking-wide ${isDarkFooter ? "text-white" : "text-[#1e1e1e]"}`}
            />
            <ul className={`space-y-2.5 text-xs ${isDarkFooter ? "text-gray-300" : "text-gray-600"}`}>
              {policyPages.map((p) => (
                <li key={p.slug}>
                  <Link href={`/page/${p.slug}`} onClick={(e) => editable && e.preventDefault()} className="hover:text-[var(--primary-color)] transition-colors">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Payment Strip & Copyright */}
      <div className={`border-t ${isDarkFooter ? "border-white/10 bg-black/25" : "border-[#e8ddd2] bg-[#FDF6EE]"}`}>
        <div className="gb-container py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <FooterInlineText
            as="p"
            value={settings.copyright}
            editable={editable}
            onChange={(v) => onUpdateSettings?.({ copyright: v })}
            className={`text-xs ${isDarkFooter ? "text-gray-300" : "text-gray-600"}`}
          />
          {settings.paymentBannerUrl ? (
            <div className="relative group/pbanner">
              <img
                src={resolveImageUrl(settings.paymentBannerUrl)}
                alt="Supported Payment Methods"
                className="h-7 sm:h-8 w-auto object-contain"
              />
              {editable && onUpdateSettings && (
                <label
                  onClick={(e) => e.stopPropagation()}
                  className="absolute inset-0 bg-black/70 text-white text-[10px] font-bold rounded flex items-center justify-center gap-1 cursor-pointer opacity-0 group-hover/pbanner:opacity-100 transition"
                >
                  <Camera className="w-3 h-3" /> Change Payment Strip
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await uploadAdminImage(f, "logos");
                      onUpdateSettings({ paymentBannerUrl: url });
                    }}
                  />
                </label>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
