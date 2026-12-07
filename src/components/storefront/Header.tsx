"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Camera,
  ChevronDown,
  Heart,
  LayoutDashboard,
  MapPin,
  Menu,
  Pencil,
  Search,
  ShoppingCart,
  User,
  Zap,
  AlignRight,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { apiRequest, formatTaka, resolveImageUrl, uploadAdminImage } from "@/lib/api";
import type { Category, StoreSettings } from "@/types/store";
import SafeImage from "./SafeImage";

interface SearchHit {
  id: number;
  name: string;
  slug: string;
  price: number;
  regularPrice?: number | null;
  thumbnail: string;
  category?: { name: string };
}

export default function Header({
  settingsOverride,
  navCategoriesOverride,
  editable = false,
  selected = false,
  onSelect,
  onUpdateSettings,
}: {
  settingsOverride?: StoreSettings;
  navCategoriesOverride?: Category[];
  editable?: boolean;
  selected?: boolean;
  onSelect?: () => void;
  onUpdateSettings?: (patch: Partial<StoreSettings>) => void;
} = {}) {
  const router = useRouter();
  const {
    bootstrap,
    settings: ctxSettings,
    cartCount,
    cartBounce,
    setCartOpen,
    setMobileMenuOpen,
    setMobileSearchOpen,
    wishlistIds,
    user,
  } = useStore();
  const settings = settingsOverride || ctxSettings;

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchHit[]>([]);
  const [searching, setSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Debounced Live Search (300ms) + Search Analytics Log (2s) matching GhorerBazar inline_09.js
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await apiRequest<{ success: boolean; results: SearchHit[]; count: number }>(
          `/api/products/live-search?keyword=${encodeURIComponent(trimmed)}`
        );
        setResults(res.results || []);
        setShowDropdown(true);
      } catch {
        setResults([]);
      } finally {
        setSearching(false);
      }
    }, 300);

    const logTimer = setTimeout(() => {
      if (trimmed.length < 3) return;
      apiRequest("/api/track/search", {
        method: "POST",
        body: JSON.stringify({ keyword: trimmed, resultCount: results.length }),
      }).catch(() => {});
    }, 2000);

    return () => {
      clearTimeout(timer);
      clearTimeout(logTimer);
    };
  }, [query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setShowDropdown(false);
    // Exact GhorerBazar search URL parameter: ?keyword=
    router.push(`/search/product?keyword=${encodeURIComponent(query.trim())}`);
  };

  const navCategories = navCategoriesOverride || bootstrap?.navCategories || [];
  const customNavLinks = settings.customNavLinks || [];

  return (
    <header
      onClick={(e) => {
        if (!editable) return;
        e.stopPropagation();
        onSelect?.();
      }}
      className={`${!editable && settings.stickyHeader !== false ? "sticky top-0" : "relative"} z-40 shadow-xs group/hdr ${
        editable ? "cursor-pointer" : ""
      }`}
    >
      {editable && (
        <>
          <div
            className={`pointer-events-none absolute inset-1 rounded-xl border-2 z-50 transition ${
              selected ? "border-[#0d99ff] ring-2 ring-[#0d99ff]/20" : "border-transparent group-hover/hdr:border-[#f48721]/75"
            }`}
          />
          <div
            className={`absolute top-1.5 right-4 z-50 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#041f1e] text-white text-[11px] font-extrabold shadow-lg transition ${
              selected ? "opacity-100" : "opacity-0 group-hover/hdr:opacity-100"
            }`}
          >
            <Pencil className="w-3 h-3 text-[#f48721]" /> Global Header — Click Logo, Menu or Flash Sale to customize
          </div>
        </>
      )}

      {/* Optional Global Top Announcement Strip */}
      {(settings.topHeaderAnnouncement || (editable && selected)) && (
        <div
          className="text-[11px] sm:text-xs font-bold py-1.5 px-4 text-center text-white"
          style={{ backgroundColor: settings.primaryColor }}
        >
          {editable && onUpdateSettings ? (
            <span
              contentEditable
              suppressContentEditableWarning
              onClick={(e) => e.stopPropagation()}
              onBlur={(e) => onUpdateSettings({ topHeaderAnnouncement: e.currentTarget.innerText.trim() })}
              className="outline-none rounded px-1 hover:ring-1 hover:ring-white cursor-text"
            >
              {settings.topHeaderAnnouncement || "Click to add an optional top header announcement..."}
            </span>
          ) : (
            settings.topHeaderAnnouncement
          )}
        </div>
      )}

      {/* Exact Header style-7 Middle White Bar (padding 16px 0, border-bottom #eee) */}
      <div className="bg-white border-b border-[#eeeeee]">
        <div className="gb-container py-3 md:py-4 flex items-center justify-between gap-4">
          {/* Left: Mobile menu + Logo + Exact #f5f5f5 446px Search Box */}
          <div className="flex items-center gap-3 md:gap-6 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => !editable && setMobileMenuOpen(true)}
              className="lg:hidden p-1.5 rounded-lg text-[var(--title-color)] hover:bg-gray-100"
              aria-label="menu-toggle"
            >
              <Menu className="w-6 h-6" />
            </button>

            <div className="relative shrink-0 group/hlogo">
              <Link href="/" onClick={(e) => editable && e.preventDefault()} className="block">
                <img
                  src={resolveImageUrl(settings.logoUrl)}
                  alt={settings.storeName}
                  className="h-8 sm:h-11 max-w-[170px] w-auto object-contain"
                />
              </Link>
              {editable && onUpdateSettings && (
                <label
                  onClick={(e) => e.stopPropagation()}
                  className="absolute -bottom-2 -right-2 z-50 px-2 py-0.5 rounded bg-black/80 hover:bg-[#f48721] text-white text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer opacity-0 group-hover/hlogo:opacity-100 transition shadow"
                >
                  <Camera className="w-3 h-3" /> Change Logo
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

            <div ref={searchBoxRef} className="hidden md:block flex-1 max-w-[446px] relative">
              <form onSubmit={(e) => (editable ? e.preventDefault() : handleSearchSubmit(e))} className="relative">
                <input
                  type="text"
                  value={editable ? settings.searchPlaceholder || "Search in..." : query}
                  onFocus={() => !editable && results.length > 0 && setShowDropdown(true)}
                  onChange={(e) => {
                    if (editable && onUpdateSettings) {
                      onUpdateSettings({ searchPlaceholder: e.target.value });
                    } else {
                      setQuery(e.target.value);
                    }
                  }}
                  onClick={(e) => editable && e.stopPropagation()}
                  placeholder={settings.searchPlaceholder || "Search in..."}
                  className="w-full h-[44px] pl-4 pr-11 rounded-[8px] bg-[#f5f5f5] border border-transparent text-[14px] text-[var(--title-color)] focus:outline-none focus:border-[var(--primary-color)] focus:bg-white transition-colors"
                />
                <button
                  type="submit"
                  aria-label="Search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--paragraph-color)] hover:text-[var(--primary-color)]"
                >
                  <Search className="w-5 h-5" />
                </button>
              </form>

              {showDropdown && query.trim().length >= 2 ? (
                <div className="absolute left-0 right-0 top-[48px] bg-white border border-gray-200 rounded-lg shadow-xl z-50 overflow-hidden max-h-[420px] overflow-y-auto">
                  {searching ? (
                    <div className="p-4 text-center text-xs text-gray-500">Searching...</div>
                  ) : results.length === 0 ? (
                    <div className="p-4 text-center text-xs text-gray-500">
                      No products found for &ldquo;{query}&rdquo;
                    </div>
                  ) : (
                    <>
                      <div className="divide-y divide-[#f0f0f0]">
                        {results.map((hit) => (
                          <Link
                            key={hit.id}
                            href={`/products/${hit.slug}`}
                            onClick={() => setShowDropdown(false)}
                            className="flex items-center gap-3 p-2.5 hover:bg-[#FFF2EA] transition-colors"
                          >
                            <SafeImage
                              src={hit.thumbnail}
                              alt={hit.name}
                              className="w-[50px] h-[50px] rounded object-cover border shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="text-[13px] font-semibold text-[var(--title-color)] line-clamp-2">
                                {hit.name}
                              </div>
                              {hit.category?.name ? (
                                <div className="text-[11px] text-gray-400">{hit.category.name}</div>
                              ) : null}
                            </div>
                            <div className="text-right shrink-0">
                              <div className="text-sm font-bold text-[var(--primary-color)]">
                                {formatTaka(hit.price)}
                              </div>
                              {hit.regularPrice && hit.regularPrice > hit.price ? (
                                <div className="text-[11px] text-gray-400 line-through">
                                  {formatTaka(hit.regularPrice)}
                                </div>
                              ) : null}
                            </div>
                          </Link>
                        ))}
                      </div>
                      <Link
                        href={`/search/product?keyword=${encodeURIComponent(query.trim())}`}
                        onClick={() => setShowDropdown(false)}
                        className="block text-center py-2.5 text-xs font-bold bg-[#FBF9F5] text-[var(--primary-color)] hover:underline border-t"
                      >
                        View all results for &ldquo;{query}&rdquo;
                      </Link>
                    </>
                  )}
                </div>
              ) : null}
            </div>
          </div>

          {/* Right Action Icons (Exact stacked icon + 14px label from header-style-7.css) */}
          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileSearchOpen(true)}
              className="md:hidden p-1.5 text-[var(--title-color)]"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              href="/track/order"
              className="hidden sm:flex flex-col items-center text-[var(--title-color)] hover:text-[var(--primary-color)] transition-colors"
            >
              <MapPin className="w-5 h-5" />
              <span className="hidden lg:block text-[13px] mt-1">Track Order</span>
            </Link>

            <Link
              href={user ? "/account" : "/login"}
              className="hidden sm:flex flex-col items-center text-[var(--title-color)] hover:text-[var(--primary-color)] transition-colors"
            >
              <User className="w-5 h-5" />
              <span className="hidden lg:block text-[13px] mt-1 max-w-[85px] truncate">
                {user ? user.name.split(" ")[0] : "Sign In"}
              </span>
            </Link>

            <Link
              href="/my/wishlists"
              className="relative flex flex-col items-center text-[var(--title-color)] hover:text-[var(--primary-color)] transition-colors"
            >
              <Heart className="w-5 h-5" />
              {wishlistIds.length > 0 ? (
                <span className="absolute -top-1.5 -right-2 min-w-[16px] h-[16px] rounded-full bg-[#ff3f33] text-white text-[10px] font-bold flex items-center justify-center px-1">
                  {wishlistIds.length}
                </span>
              ) : null}
              <span className="hidden lg:block text-[13px] mt-1">Wishlist</span>
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className={`relative flex flex-col items-center text-[var(--title-color)] hover:text-[var(--primary-color)] transition-colors ${
                cartBounce ? "cart-bounce-active" : ""
              }`}
              aria-label="Open Cart"
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5" />
                <span
                  className="absolute -top-2 -right-2.5 min-w-[17px] h-[17px] rounded-full text-white text-[10px] font-bold flex items-center justify-center px-1"
                  style={{ backgroundColor: "var(--primary-color)" }}
                >
                  {cartCount}
                </span>
              </div>
              <span className="hidden lg:block text-[13px] mt-1">Cart</span>
            </button>

            {/* Exact GhorerBazar More Hover Dropdown with real SVG menu icons */}
            <div className="relative group hidden lg:block">
              <button
                type="button"
                className="flex flex-col items-center text-[var(--title-color)] hover:text-[var(--primary-color)] transition-colors"
              >
                <AlignRight className="w-5 h-5" />
                <span className="text-[13px] mt-1">More</span>
              </button>
              <div className="absolute right-0 top-full pt-2 w-[225px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <ul className="bg-white border border-[#eeeeee] rounded-md shadow-xl divide-y divide-[#eeeeee] text-[14px]">
                  <li>
                    <Link href="/my/wishlists" className="flex items-center gap-3 px-3.5 py-2.5 text-[var(--title-color)] hover:text-[var(--primary-color)]">
                      <img src="/media/icons/J0tmp1756875304.svg" alt="" className="w-[22px] h-[22px] object-contain" />
                      Wishlists
                    </Link>
                  </li>
                  <li>
                    <Link href="/faq" className="flex items-center gap-3 px-3.5 py-2.5 text-[var(--title-color)] hover:text-[var(--primary-color)]">
                      <img src="/media/icons/1q1j81756875332.svg" alt="" className="w-[22px] h-[22px] object-contain" />
                      Faqs
                    </Link>
                  </li>
                  <li>
                    <Link href="/page/about-us" className="flex items-center gap-3 px-3.5 py-2.5 text-[var(--title-color)] hover:text-[var(--primary-color)]">
                      <img src="/media/icons/6jGR91756875288.svg" alt="" className="w-[22px] h-[22px] object-contain" />
                      About Us
                    </Link>
                  </li>
                  <li>
                    <a href={`tel:${settings.hotline}`} className="flex items-center gap-3 px-3.5 py-2.5 text-[var(--title-color)] hover:text-[var(--primary-color)]">
                      <img src="/media/ui/contact_us.svg" alt="" className="w-[22px] h-[22px] object-contain" />
                      Call Us
                    </a>
                  </li>
                  <li>
                    <a
                      href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 px-3.5 py-2.5 text-[var(--title-color)] hover:text-[var(--primary-color)]"
                    >
                      <img src="/media/ui/whatsapp.svg" alt="" className="w-[22px] h-[22px] object-contain" />
                      WhatsApp
                    </a>
                  </li>
                  <li>
                    <Link
                      href="/admin"
                      className="flex items-center gap-3 px-3.5 py-2.5 bg-amber-50 font-bold text-[#041f1e] hover:text-[var(--primary-color)]"
                    >
                      <LayoutDashboard className="w-[20px] h-[20px] text-[var(--primary-color)]" />
                      Admin Dashboard
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Exact Dark Teal Secondary Category Navbar (#041f1e, 16px medium links, 24px gap) — hidden in style-3 minimal mode */}
      {settings.headerStyle !== "style-3" ? (
      <nav
        className={`hidden lg:block ${settings.headerStyle === "style-5" ? "bg-[#FBF9F5] text-[#222831] border-b border-gray-200" : "text-white"}`}
        style={settings.headerStyle === "style-5" ? undefined : { backgroundColor: "var(--secondary-color)" }}
      >
        <div className="gb-container flex items-center justify-between gap-4 min-h-[48px]">
          <div className="flex items-center gap-5 flex-wrap py-1.5">
            {customNavLinks.length > 0
              ? customNavLinks.map((lnk, idx) => (
                  <Link
                    key={lnk.id || idx}
                    href={lnk.href || "/shop"}
                    onClick={(e) => editable && e.preventDefault()}
                    className={`inline-flex items-center gap-1.5 py-1 text-[15px] font-medium hover:text-[var(--primary-color)] transition-colors whitespace-nowrap ${
                      settings.headerStyle === "style-5" ? "text-[#222831]" : "text-white"
                    }`}
                  >
                    {editable && onUpdateSettings ? (
                      <span
                        contentEditable
                        suppressContentEditableWarning
                        onClick={(e) => e.stopPropagation()}
                        onBlur={(e) => {
                          const next = [...customNavLinks];
                          next[idx] = { ...lnk, label: e.currentTarget.innerText.trim() || lnk.label };
                          onUpdateSettings({ customNavLinks: next });
                        }}
                        className="outline-none rounded px-1 hover:ring-1 hover:ring-[#f48721] cursor-text"
                      >
                        {lnk.label}
                      </span>
                    ) : (
                      <span>{lnk.label}</span>
                    )}
                    {lnk.badge ? (
                      <span className="px-1.5 py-0.5 rounded bg-[var(--primary-color)] text-white text-[9px] font-extrabold uppercase">
                        {lnk.badge}
                      </span>
                    ) : null}
                  </Link>
                ))
              : navCategories.slice(0, 12).map((cat) => {
                  const hasChildren = cat.children && cat.children.length > 0;
                  const href = cat.externalUrl || `/collections/${cat.slug}`;
                  return (
                    <div key={cat.id} className="relative group">
                      <Link
                        href={href}
                        onClick={(e) => editable && e.preventDefault()}
                        className={`inline-flex items-center gap-1 py-1 text-[15px] font-medium hover:text-[var(--primary-color)] transition-colors whitespace-nowrap ${
                          settings.headerStyle === "style-5" ? "text-[#222831]" : "text-white"
                        }`}
                      >
                        <span>{cat.name}</span>
                        {hasChildren ? <ChevronDown className="w-3.5 h-3.5 opacity-80" /> : null}
                      </Link>

                      {hasChildren && !editable ? (
                        <div className="absolute left-0 top-full pt-1.5 w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                          <div className="bg-white text-[var(--title-color)] rounded-md shadow-xl border border-gray-100 py-1.5">
                            <Link
                              href={href}
                              className="block px-4 py-2 text-[13px] font-bold text-[var(--primary-color)] border-b border-gray-100 hover:bg-[#FFF2EA]"
                            >
                              All {cat.name}
                            </Link>
                            {cat.children!.map((sub) => (
                              <Link
                                key={sub.id}
                                href={`/collections/${sub.slug}`}
                                className="block px-4 py-2 text-[14px] font-medium hover:bg-[#FFF2EA] hover:text-[var(--primary-color)]"
                              >
                                {sub.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
          </div>

          {settings.showFlashSaleBtn ? (
            <Link
              href={settings.flashSaleHref || "/offered/product"}
              onClick={(e) => editable && e.preventDefault()}
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-white text-[13px] font-semibold uppercase tracking-wide shadow-xs hover:opacity-90"
              style={{ color: "var(--primary-color)" }}
            >
              <Zap className="w-4 h-4 fill-current" />
              {editable && onUpdateSettings ? (
                <span
                  contentEditable
                  suppressContentEditableWarning
                  onClick={(e) => e.stopPropagation()}
                  onBlur={(e) => onUpdateSettings({ flashSaleText: e.currentTarget.innerText.trim() || "Flash Sale" })}
                  className="outline-none rounded px-0.5 hover:ring-1 hover:ring-[#f48721] cursor-text"
                >
                  {settings.flashSaleText || "Flash Sale"}
                </span>
              ) : (
                <span>{settings.flashSaleText || "Flash Sale"}</span>
              )}
            </Link>
          ) : null}
        </div>
      </nav>
      ) : null}
    </header>
  );
}
