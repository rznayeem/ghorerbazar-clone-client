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
    cartSubtotal,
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

  // Debounced Live Search (300ms) + Search Analytics Log (2s)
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
    // Search URL parameter: ?keyword=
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
              selected ? "border-[#0d99ff] ring-2 ring-[#0d99ff]/20" : "border-transparent group-hover/hdr:border-[#ff9149]/75"
            }`}
          />
          <div
            className={`absolute top-1.5 right-4 z-50 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1e1e1e] text-white text-[11px] font-extrabold shadow-lg transition ${
              selected ? "opacity-100" : "opacity-0 group-hover/hdr:opacity-100"
            }`}
          >
            <Pencil className="w-3 h-3 text-[#ff9149]" /> Global Header — Click Logo, Menu or Flash Sale to customize
          </div>
        </>
      )}

      {/* Signature Adi Swad Dark Heritage Top Strip */}
      <div className="bg-[#1e1e1e] text-[#fdf6ee] border-b border-white/10">
        <div className="gb-container py-1.5 flex items-center justify-between gap-4 text-[11px] sm:text-xs">
          <div className="flex items-center gap-2 truncate">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#ff9149] shrink-0" />
            {editable && onUpdateSettings ? (
              <span
                contentEditable
                suppressContentEditableWarning
                onClick={(e) => e.stopPropagation()}
                onBlur={(e) => onUpdateSettings({ topHeaderAnnouncement: e.currentTarget.innerText.trim() })}
                className="outline-none rounded px-1 hover:ring-1 hover:ring-[#ff9149] cursor-text font-medium"
              >
                {settings.topHeaderAnnouncement ||
                  `খাঁটি ঐতিহ্যের স্বাদ • Free Delivery on orders ৳${(settings.freeDeliveryThreshold || 2000).toLocaleString()}+`}
              </span>
            ) : (
              <span className="font-medium truncate">
                {settings.topHeaderAnnouncement ||
                  `খাঁটি ঐতিহ্যের স্বাদ • Free Nationwide Delivery on orders ৳${(settings.freeDeliveryThreshold || 2000).toLocaleString()}+`}
              </span>
            )}
          </div>
          <div className="hidden md:flex items-center gap-4 shrink-0 text-[11px] text-[#d6cfc7]">
            <a href={`tel:${settings.hotline}`} className="hover:text-[#ff9149] transition-colors font-semibold">
              Hotline: {settings.hotline}
            </a>
            <span className="opacity-30">|</span>
            <Link href="/track/order" className="hover:text-[#ff9149] transition-colors font-semibold inline-flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#ff9149]" /> Track Order
            </Link>
            <span className="opacity-30">|</span>
            <Link href="/all-brands" className="hover:text-[#ff9149] transition-colors font-semibold">
              Our Purity Promise
            </Link>
          </div>
        </div>
      </div>

      {/* Main Warm Ivory-White Brand & Search Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-[#efe6dc]">
        <div className="gb-container py-2.5 md:py-3.5 flex items-center justify-between gap-4">
          {/* Left: Mobile menu + Adi Swad Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => !editable && setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-full text-[var(--title-color)] hover:bg-[#FDF6EE]"
              aria-label="menu-toggle"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="relative shrink-0 group/hlogo">
              <Link href="/" onClick={(e) => editable && e.preventDefault()} className="block">
                <img
                  src={resolveImageUrl(settings.logoUrl)}
                  alt={settings.storeName}
                  className="h-11 sm:h-14 max-w-[195px] w-auto object-contain"
                />
              </Link>
              {editable && onUpdateSettings && (
                <label
                  onClick={(e) => e.stopPropagation()}
                  className="absolute -bottom-2 -right-2 z-50 px-2 py-0.5 rounded bg-black/80 hover:bg-[#ff9149] text-white text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer opacity-0 group-hover/hlogo:opacity-100 transition shadow"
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
          </div>

          {/* Center: Pill-Shaped Artisanal Search Bar */}
          <div ref={searchBoxRef} className="hidden md:block flex-1 max-w-[500px] mx-auto relative">
            <form onSubmit={(e) => (editable ? e.preventDefault() : handleSearchSubmit(e))} className="relative">
              <input
                type="text"
                value={editable ? settings.searchPlaceholder || "Search honey, mustard oil, desi ghee, spices..." : query}
                onFocus={() => !editable && results.length > 0 && setShowDropdown(true)}
                onChange={(e) => {
                  if (editable && onUpdateSettings) {
                    onUpdateSettings({ searchPlaceholder: e.target.value });
                  } else {
                    setQuery(e.target.value);
                  }
                }}
                onClick={(e) => editable && e.stopPropagation()}
                placeholder={settings.searchPlaceholder || "Search honey, mustard oil, desi ghee, spices..."}
                className="w-full h-[44px] pl-5 pr-12 rounded-full bg-[#FDF6EE] border border-[#e8ddd2] text-[13.5px] text-[var(--title-color)] placeholder:text-[#8c8279] focus:outline-none focus:border-[var(--primary-color)] focus:bg-white focus:ring-2 focus:ring-[#ff9149]/20 transition-all"
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[var(--primary-color)] hover:bg-[#e6762e] text-white flex items-center justify-center transition-colors shadow-xs"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {showDropdown && query.trim().length >= 2 ? (
              <div className="absolute left-0 right-0 top-[50px] bg-white border border-[#e8ddd2] rounded-2xl shadow-2xl z-50 overflow-hidden max-h-[420px] overflow-y-auto">
                {searching ? (
                  <div className="p-4 text-center text-xs text-gray-500">Searching...</div>
                ) : results.length === 0 ? (
                  <div className="p-4 text-center text-xs text-gray-500">
                    No products found for &ldquo;{query}&rdquo;
                  </div>
                ) : (
                  <>
                    <div className="divide-y divide-[#f3ece4]">
                      {results.map((hit) => (
                        <Link
                          key={hit.id}
                          href={`/products/${hit.slug}`}
                          onClick={() => setShowDropdown(false)}
                          className="flex items-center gap-3 p-3 hover:bg-[#FFF4EB] transition-colors"
                        >
                          <SafeImage
                            src={hit.thumbnail}
                            alt={hit.name}
                            className="w-[50px] h-[50px] rounded-xl object-cover border border-[#ede2d6] shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="text-[13px] font-semibold text-[var(--title-color)] line-clamp-2">
                              {hit.name}
                            </div>
                            {hit.category?.name ? (
                              <div className="text-[11px] text-[#8c8279]">{hit.category.name}</div>
                            ) : null}
                          </div>
                          <div className="text-right shrink-0">
                            <div className="text-sm font-bold text-[#b84e0a]">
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
                      className="block text-center py-2.5 text-xs font-bold bg-[#FDF6EE] text-[#b84e0a] hover:underline border-t border-[#e8ddd2]"
                    >
                      View all results for &ldquo;{query}&rdquo;
                    </Link>
                  </>
                )}
              </div>
            ) : null}
          </div>

          {/* Right Action Pills & Signature Obsidian Cart Button */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileSearchOpen(true)}
              className="md:hidden w-9 h-9 rounded-full bg-[#FDF6EE] border border-[#e8ddd2] flex items-center justify-center text-[#1e1e1e]"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            <Link
              href={user ? "/account" : "/login"}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-full border border-[#e8ddd2] bg-[#FDF6EE]/70 hover:border-[#ff9149] hover:bg-[#FFF4EB] text-[#1e1e1e] text-xs font-bold transition-colors"
            >
              <User className="w-4 h-4 text-[#e6762e]" />
              <span className="hidden xl:inline max-w-[85px] truncate">
                {user ? user.name.split(" ")[0] : "Sign In"}
              </span>
            </Link>

            <Link
              href="/my/wishlists"
              aria-label="Wishlist"
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#e8ddd2] bg-[#FDF6EE]/70 hover:border-[#ff9149] hover:bg-[#FFF4EB] text-[#1e1e1e] flex items-center justify-center transition-colors"
            >
              <Heart className="w-4 h-4" />
              {wishlistIds.length > 0 ? (
                <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] rounded-full bg-[#ff9149] text-[#1e1e1e] text-[10px] font-extrabold flex items-center justify-center px-1 shadow-xs">
                  {wishlistIds.length}
                </span>
              ) : null}
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className={`relative inline-flex items-center gap-2 pl-3 pr-3.5 py-2 rounded-full bg-[#1e1e1e] hover:bg-[#2d2b29] text-white transition-all shadow-sm ${
                cartBounce ? "cart-bounce-active" : ""
              }`}
              aria-label="Open Cart"
            >
              <div className="relative">
                <ShoppingCart className="w-4 h-4 text-[#ff9149]" />
              </div>
              <span className="text-xs font-extrabold hidden sm:inline">
                {formatTaka(cartSubtotal)}
              </span>
              <span
                className="min-w-[20px] h-[20px] rounded-full text-[#1e1e1e] text-[10.5px] font-extrabold flex items-center justify-center px-1.5"
                style={{ backgroundColor: "var(--primary-color)" }}
              >
                {cartCount}
              </span>
            </button>

            {/* More Dropdown */}
            <div className="relative group hidden lg:block">
              <button
                type="button"
                aria-label="More options"
                className="w-10 h-10 rounded-full border border-[#e8ddd2] bg-white hover:border-[#ff9149] hover:bg-[#FFF4EB] text-[#1e1e1e] flex items-center justify-center transition-colors"
              >
                <AlignRight className="w-4 h-4" />
              </button>
              <div className="absolute right-0 top-full pt-2 w-[230px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <ul className="bg-white border border-[#e8ddd2] rounded-2xl shadow-xl divide-y divide-[#f3ece4] text-[13.5px] overflow-hidden">
                  <li>
                    <Link href="/all-brands" className="flex items-center gap-3 px-4 py-2.5 text-[#1e1e1e] hover:bg-[#FFF4EB] hover:text-[#b84e0a] font-medium">
                      <img src="/media/icons/6jGR91756875288.svg" alt="" className="w-[20px] h-[20px] object-contain" />
                      Our Purity &amp; Craft
                    </Link>
                  </li>
                  <li>
                    <Link href="/track/order" className="flex items-center gap-3 px-4 py-2.5 text-[#1e1e1e] hover:bg-[#FFF4EB] hover:text-[#b84e0a] font-medium">
                      <MapPin className="w-[18px] h-[18px] text-[#ff9149]" />
                      Track Order
                    </Link>
                  </li>
                  <li>
                    <Link href="/faq" className="flex items-center gap-3 px-4 py-2.5 text-[#1e1e1e] hover:bg-[#FFF4EB] hover:text-[#b84e0a] font-medium">
                      <img src="/media/icons/1q1j81756875332.svg" alt="" className="w-[20px] h-[20px] object-contain" />
                      FAQs
                    </Link>
                  </li>
                  <li>
                    <a
                      href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 px-4 py-2.5 text-[#1e1e1e] hover:bg-[#FFF4EB] hover:text-[#b84e0a] font-medium"
                    >
                      <img src="/media/ui/whatsapp.svg" alt="" className="w-[20px] h-[20px] object-contain" />
                      WhatsApp Order Desk
                    </a>
                  </li>
                  <li>
                    <Link
                      href="/admin"
                      className="flex items-center gap-3 px-4 py-3 bg-[#FFF4EB] font-bold text-[#1e1e1e] hover:text-[#b84e0a]"
                    >
                      <LayoutDashboard className="w-[18px] h-[18px] text-[#e6762e]" />
                      Admin Dashboard
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Adi Swad Warm Ivory Category Strip (clean light aesthetic, distinct from dark-bar clones) */}
      {settings.headerStyle !== "style-3" ? (
      <nav className="hidden lg:block bg-[#FDF6EE] text-[#1e1e1e] border-b border-[#e8ddd2]">
        <div className="gb-container flex items-center justify-between gap-4 min-h-[48px]">
          <div className="flex items-center gap-1.5 flex-wrap py-1.5">
            {customNavLinks.length > 0
              ? customNavLinks.map((lnk, idx) => (
                  <Link
                    key={lnk.id || idx}
                    href={lnk.href || "/shop"}
                    onClick={(e) => editable && e.preventDefault()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13.5px] font-semibold text-[#1e1e1e] hover:bg-white hover:text-[#b84e0a] hover:shadow-xs transition-all whitespace-nowrap"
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
                        className="outline-none rounded px-1 hover:ring-1 hover:ring-[#ff9149] cursor-text"
                      >
                        {lnk.label}
                      </span>
                    ) : (
                      <span>{lnk.label}</span>
                    )}
                    {lnk.badge ? (
                      <span className="px-1.5 py-0.5 rounded-full bg-[var(--primary-color)] text-[#1e1e1e] text-[9px] font-extrabold uppercase">
                        {lnk.badge}
                      </span>
                    ) : null}
                  </Link>
                ))
              : navCategories.slice(0, 11).map((cat) => {
                  const hasChildren = cat.children && cat.children.length > 0;
                  const href = cat.externalUrl || `/collections/${cat.slug}`;
                  return (
                    <div key={cat.id} className="relative group">
                      <Link
                        href={href}
                        onClick={(e) => editable && e.preventDefault()}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[13.5px] font-semibold text-[#1e1e1e] hover:bg-white hover:text-[#b84e0a] hover:shadow-xs transition-all whitespace-nowrap"
                      >
                        <span>{cat.name}</span>
                        {hasChildren ? <ChevronDown className="w-3.5 h-3.5 opacity-70" /> : null}
                      </Link>

                      {hasChildren && !editable ? (
                        <div className="absolute left-0 top-full pt-1.5 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                          <div className="bg-white text-[var(--title-color)] rounded-2xl shadow-xl border border-[#e8ddd2] py-1.5 overflow-hidden">
                            <Link
                              href={href}
                              className="block px-4 py-2 text-[13px] font-bold text-[#b84e0a] border-b border-[#f3ece4] hover:bg-[#FFF4EB]"
                            >
                              All {cat.name}
                            </Link>
                            {cat.children!.map((sub) => (
                              <Link
                                key={sub.id}
                                href={`/collections/${sub.slug}`}
                                className="block px-4 py-2 text-[13.5px] font-medium hover:bg-[#FFF4EB] hover:text-[#b84e0a]"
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
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1e1e1e] text-white text-[12px] font-extrabold uppercase tracking-wider shadow-xs hover:bg-[#2d2b29] transition-colors"
            >
              <Zap className="w-3.5 h-3.5 text-[#ff9149] fill-current" />
              {editable && onUpdateSettings ? (
                <span
                  contentEditable
                  suppressContentEditableWarning
                  onClick={(e) => e.stopPropagation()}
                  onBlur={(e) => onUpdateSettings({ flashSaleText: e.currentTarget.innerText.trim() || "Flash Sale" })}
                  className="outline-none rounded px-0.5 hover:ring-1 hover:ring-[#ff9149] cursor-text"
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
