"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { BootstrapData, CartItem, Product, StoreSettings, UserProfile } from "@/types/store";
import { apiRequest } from "@/lib/api";
import { ADI_SWAD_PURITY_SECTION, BRAND, normalizeBootstrapBrandData } from "@/lib/brand";
import { attachGlobalTrackingManager, trackEcommerceEvent } from "@/lib/tracking";

export interface ToastItem {
  id: string;
  type: "success" | "error" | "warning" | "info";
  message: string;
}

const FALLBACK_SETTINGS: StoreSettings = {
  storeName: BRAND.name,
  tagline: BRAND.tagline,
  aboutText: BRAND.aboutText,
  address: "Rampura, Dhaka, Bangladesh",
  hotline: "+8809642922922",
  whatsapp: "8801321208940",
  email: BRAND.email,
  copyright: BRAND.copyright,
  logoUrl: BRAND.logos.enLight,
  faviconUrl: BRAND.logos.favicon,
  paymentBannerUrl: "/media/logos/faysy1756641916.png",
  facebookUrl: "https://www.facebook.com/adiswadbd",
  instagramUrl: "https://www.instagram.com/adiswad.bd",
  twitterUrl: "https://x.com",
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.adiswad.official",
  appStoreUrl: "https://apps.apple.com/app/adi-swad",
  primaryColor: BRAND.colors.primary,
  secondaryColor: BRAND.colors.secondary,
  canvasColor: BRAND.colors.canvas,
  titleColor: BRAND.colors.title,
  successColor: BRAND.colors.success,
  alertColor: BRAND.colors.alert,
  warningColor: BRAND.colors.warning,
  headerStyle: "style-7",
  cardStyle: "style-6",
  footerStyle: "style-1",
  homepageSections: [
    { id: "hero", type: "HERO", title: "Hero Banner Slider", enabled: true },
    { id: "categories", type: "CATEGORIES", title: "Shop by Category", enabled: true },
    { id: "top-selling", type: "TOP_SELLING", title: "Signature Bestsellers", enabled: true, viewAllHref: "/shop?flag=best-selling", limit: 4 },
    ADI_SWAD_PURITY_SECTION,
    { id: "all-natural-honey", type: "PRODUCT_SLIDER", title: "Pure Natural Honey", enabled: true, sectionKey: "all-natural-honey", viewAllHref: "/collections/honey-2", limit: 10 },
    { id: "premium-dates", type: "PRODUCT_SLIDER", title: "Premium Dates", enabled: true, sectionKey: "premium-dates", viewAllHref: "/collections/dates", limit: 10 },
    { id: "mid-banner", type: "MID_BANNER", title: "Adi Swad Heritage Manifesto", enabled: true },
    { id: "cooking-essentials", type: "PRODUCT_SLIDER", title: "Pure Oils, Ghee & Spices", enabled: true, sectionKey: "cooking-essentials", viewAllHref: "/collections/cooking-essentials", limit: 10 },
    { id: "organic-certified", type: "PRODUCT_SLIDER", title: "Organic Pantry", enabled: true, sectionKey: "organic-certified", viewAllHref: "/collections/organic-certified", limit: 10 },
    { id: "combo-deals", type: "COMBO_DEALS", title: "Family Kitchen Bundles", enabled: true, viewAllHref: "/shop?flag=combo", limit: 6 },
    { id: "just-for-you", type: "JUST_FOR_YOU", title: "Handpicked For Your Kitchen", enabled: true, viewAllHref: "/shop", limit: 10 },
    { id: "testimonials", type: "TESTIMONIALS", title: "Loved by Bangladeshi Families", enabled: true },
  ],
  insideDhakaShipping: 60,
  outsideDhakaShipping: 120,
  freeDeliveryThreshold: 2000,
  promoAlertEnabled: true,
  promoAlertTitle: "Free Delivery Offer!",
  promoAlertText: "Order ৳2,000 or more to unlock FREE delivery nationwide.",
  sideCartAutoOpen: true,
  showFlashSaleBtn: true,
  showRecentPurchaseToast: true,
  ageVerificationEnabled: false,
  ageVerificationTitle: "Age Confirmation Required",
  ageVerificationText: "Please confirm you are 18 years or older to continue browsing this storefront.",
  signupPopupEnabled: false,
  signupPopupTitle: "Welcome Gift: 10% OFF!",
  signupPopupText: "Enjoy 10% off your first order at Adi Swad.",
  signupCouponCode: "WELCOME10",
  codEnabled: true,
  bkashEnabled: true,
  nagadEnabled: true,
  sslcommerzEnabled: true,
  gtmId: "GTM-MZ35XKQV",
  ga4Id: "G-G0RFFMB1LS",
  metaPixelId: "2813877952276876",
  capiEnabled: true,
  reveChatAccountId: "10157502",
  reveChatEnabled: false,
  customCss: "",
};

interface StoreContextValue {
  bootstrap: BootstrapData | null;
  settings: StoreSettings;
  refreshBootstrap: () => Promise<void>;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartBounce: boolean;
  addToCart: (product: Product, qty?: number, variantKey?: string, variantLabel?: string | null) => boolean;
  updateCartQty: (key: string, qty: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  getCartQtyForProduct: (productId: number, variantKey?: string) => number;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (v: boolean) => void;
  mobileSearchOpen: boolean;
  setMobileSearchOpen: (v: boolean) => void;
  payNowOrderNo: string | null;
  openPayNowModal: (orderNo: string) => void;
  closePayNowModal: () => void;
  user: UserProfile | null;
  token: string | null;
  hasPermission: (perm: string) => boolean;
  setAuthSession: (token: string, user: UserProfile) => void;
  logout: () => void;
  wishlistIds: number[];
  toggleWishlist: (productId: number) => Promise<void>;
  toasts: ToastItem[];
  showToast: (message: string, type?: ToastItem["type"]) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bootstrap, setBootstrap] = useState<BootstrapData | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartBounce, setCartBounce] = useState(false);
  const [cartOpen, setCartOpenState] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [payNowOrderNo, setPayNowOrderNo] = useState<string | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const settings = bootstrap?.settings ?? FALLBACK_SETTINGS;

  const showToast = useCallback((message: string, type: ToastItem["type"] = "success") => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev.slice(-3), { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2600);
  }, []);

  const refreshBootstrap = useCallback(async () => {
    try {
      const data = await apiRequest<{ success: boolean } & BootstrapData>("/api/storefront/bootstrap");
      setBootstrap(normalizeBootstrapBrandData(data));
    } catch {
      // keep fallback theme if offline
    }
  }, []);

  // Apply dynamic CSS custom properties & attach window.TrackingManager
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--primary-color", settings.primaryColor || BRAND.colors.primary);
    root.style.setProperty("--secondary-color", settings.secondaryColor || BRAND.colors.secondary);
    root.style.setProperty("--canvas-color", settings.canvasColor || BRAND.colors.canvas);
    root.style.setProperty("--title-color", settings.titleColor || BRAND.colors.title);
    root.style.setProperty("--success-color", settings.successColor || BRAND.colors.success);
    root.style.setProperty("--alert-color", settings.alertColor || BRAND.colors.alert);
    root.style.setProperty("--warning-color", settings.warningColor || BRAND.colors.warning);
    attachGlobalTrackingManager(settings.capiEnabled !== false);

    // Live-inject custom CSS from Visual Studio / Settings
    let styleEl = document.getElementById("adiswad-custom-css") as HTMLStyleElement | null;
    if (settings.customCss?.trim()) {
      if (!styleEl) {
        styleEl = document.createElement("style");
        styleEl.id = "adiswad-custom-css";
        document.head.appendChild(styleEl);
      }
      styleEl.textContent = settings.customCss;
    } else if (styleEl) {
      styleEl.textContent = "";
    }
  }, [settings]);

  // Dynamically mount REVE Chat widget if explicitly enabled in Admin Settings
  useEffect(() => {
    if (!settings.reveChatEnabled || !settings.reveChatAccountId) return;
    if (document.getElementById("adiswad-revechat-script")) return;
    const w = window as unknown as Record<string, unknown>;
    w.__revechat_account = settings.reveChatAccountId;
    w.__revechat_version = 2;
    const rc = document.createElement("script");
    rc.id = "adiswad-revechat-script";
    rc.type = "text/javascript";
    rc.async = true;
    rc.src = `https://static.revechat.com/widget/scripts/new-livechat.js?${Date.now()}`;
    document.head.appendChild(rc);
  }, [settings.reveChatEnabled, settings.reveChatAccountId]);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("adiswad_cart_v1") || localStorage.getItem("gb_cart_v1");
      if (savedCart) setCart(JSON.parse(savedCart));
      const savedWish = localStorage.getItem("adiswad_wishlist_local") || localStorage.getItem("gb_wishlist_local");
      if (savedWish) setWishlistIds(JSON.parse(savedWish));
      const savedToken = localStorage.getItem("adiswad_auth_token") || localStorage.getItem("gb_auth_token");
      const savedUser = localStorage.getItem("adiswad_auth_user") || localStorage.getItem("gb_auth_user");
      if (savedToken && savedUser) {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      }
    } catch {
      // ignore
    }
    setHydrated(true);
    refreshBootstrap();
  }, [refreshBootstrap]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("adiswad_cart_v1", JSON.stringify(cart));
    } catch {}
  }, [cart, hydrated]);

  useEffect(() => {
    if (!token) return;
    apiRequest<{ success: boolean; user: UserProfile }>("/api/auth/me", { token })
      .then((res) => {
        setUser(res.user);
        localStorage.setItem("adiswad_auth_user", JSON.stringify(res.user));
        return apiRequest<{ success: boolean; items: Product[] }>("/api/wishlist", { token });
      })
      .then((w) => {
        if (w?.items) setWishlistIds(w.items.map((p) => p.id));
      })
      .catch(() => {});
  }, [token]);

  const setCartOpen = useCallback(
    (open: boolean) => {
      setCartOpenState(open);
      if (open && cart.length > 0) {
        trackEcommerceEvent(
          {
            event: "view_cart",
            value: cart.reduce((s, i) => s + i.price * i.quantity, 0),
            items: cart.map((i) => ({ item_id: i.productId, item_name: i.name, price: i.price, quantity: i.quantity })),
          },
          settings.capiEnabled !== false
        );
      }
    },
    [cart, settings.capiEnabled]
  );

  const triggerBounce = () => {
    setCartBounce(true);
    setTimeout(() => setCartBounce(false), 500);
  };

  const addToCart = useCallback(
    (product: Product, qty = 1, variantKey = "0-0", variantLabel: string | null = null): boolean => {
      if (product.stock <= 0) {
        showToast("This product is currently out of stock.", "error");
        return false;
      }
      const key = `${product.id}-${variantKey}`;
      let allowed = true;
      setCart((prev) => {
        const hasExclusive = prev.some((i) => i.preOrderExclusive);
        const hasNormal = prev.some((i) => !i.preOrderExclusive);
        if ((product.preOrderExclusive && hasNormal) || (!product.preOrderExclusive && hasExclusive)) {
          showToast("Pre-order exclusive items must be ordered separately.", "warning");
          allowed = false;
          return prev;
        }
        const existing = prev.find((i) => i.key === key);
        const maxQty = Math.min(product.maxOrderQty || 20, product.stock);
        if (existing) {
          if (existing.quantity + qty > maxQty) {
            showToast(`Maximum ${maxQty} items allowed for this product.`, "warning");
            allowed = false;
            return prev;
          }
          return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + qty } : i));
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            image: product.thumbnail,
            price: product.price,
            regularPrice: product.regularPrice,
            quantity: Math.min(qty, maxQty),
            maxOrderQty: product.maxOrderQty || 20,
            variantKey,
            variantLabel,
            preOrderExclusive: product.preOrderExclusive,
          },
        ];
      });
      if (allowed) {
        triggerBounce();
        showToast("Added to Cart", "success");
        trackEcommerceEvent(
          {
            event: "add_to_cart",
            value: product.price * qty,
            items: [
              {
                item_id: product.id,
                item_name: product.name,
                price: product.price,
                quantity: qty,
                item_category: product.category?.name,
              },
            ],
          },
          settings.capiEnabled !== false
        );
        if (settings.sideCartAutoOpen) setCartOpenState(true);
      }
      return allowed;
    },
    [settings.sideCartAutoOpen, settings.capiEnabled, showToast]
  );

  const updateCartQty = useCallback(
    (key: string, qty: number) => {
      if (qty <= 0) {
        const removed = cart.find((i) => i.key === key);
        setCart((prev) => prev.filter((i) => i.key !== key));
        showToast("Removed from cart", "info");
        if (removed) {
          trackEcommerceEvent(
            {
              event: "remove_from_cart",
              value: removed.price * removed.quantity,
              items: [{ item_id: removed.productId, item_name: removed.name, price: removed.price, quantity: removed.quantity }],
            },
            settings.capiEnabled !== false
          );
        }
        return;
      }
      setCart((prev) =>
        prev.map((i) => {
          if (i.key !== key) return i;
          if (qty > i.maxOrderQty) {
            showToast(`Maximum ${i.maxOrderQty} items allowed per product.`, "warning");
            return i;
          }
          return { ...i, quantity: qty };
        })
      );
      triggerBounce();
    },
    [cart, settings.capiEnabled, showToast]
  );

  const removeFromCart = useCallback(
    (key: string) => {
      const removed = cart.find((i) => i.key === key);
      setCart((prev) => prev.filter((i) => i.key !== key));
      showToast("Removed from cart", "info");
      if (removed) {
        trackEcommerceEvent(
          {
            event: "remove_from_cart",
            value: removed.price * removed.quantity,
            items: [{ item_id: removed.productId, item_name: removed.name, price: removed.price, quantity: removed.quantity }],
          },
          settings.capiEnabled !== false
        );
      }
    },
    [cart, settings.capiEnabled, showToast]
  );

  const clearCart = useCallback(() => setCart([]), []);

  const getCartQtyForProduct = useCallback(
    (productId: number, variantKey = "0-0") => {
      const key = `${productId}-${variantKey}`;
      return cart.find((i) => i.key === key)?.quantity ?? 0;
    },
    [cart]
  );

  const setAuthSession = useCallback((newToken: string, newUser: UserProfile) => {
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem("adiswad_auth_token", newToken);
    localStorage.setItem("adiswad_auth_user", JSON.stringify(newUser));
  }, []);

  const logout = useCallback(() => {
    apiRequest("/api/auth/logout", { method: "POST" }).catch(() => {});
    setToken(null);
    setUser(null);
    localStorage.removeItem("adiswad_auth_token");
    localStorage.removeItem("adiswad_auth_user");
    localStorage.removeItem("gb_auth_token");
    localStorage.removeItem("gb_auth_user");
    showToast("Signed out", "info");
  }, [showToast]);

  const hasPermission = useCallback(
    (perm: string) => {
      if (!user) return false;
      if (user.role === "ADMIN") return true;
      return Boolean(user.permissions?.includes("*") || user.permissions?.includes(perm));
    },
    [user]
  );

  const toggleWishlist = useCallback(
    async (productId: number) => {
      if (token) {
        try {
          const res = await apiRequest<{ success: boolean; saved: boolean }>("/api/wishlist/toggle", {
            method: "POST",
            body: JSON.stringify({ productId }),
          });
          setWishlistIds((prev) =>
            res.saved ? [...new Set([...prev, productId])] : prev.filter((id) => id !== productId)
          );
          showToast(res.saved ? "Saved to Wishlist" : "Removed from Wishlist", "info");
          return;
        } catch {}
      }
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        localStorage.setItem("adiswad_wishlist_local", JSON.stringify(next));
        showToast(exists ? "Removed from Wishlist" : "Saved to Wishlist", "info");
        return next;
      });
    },
    [token, showToast]
  );

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const cartSubtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        bootstrap,
        settings,
        refreshBootstrap,
        cart,
        cartCount,
        cartSubtotal,
        cartBounce,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        getCartQtyForProduct,
        cartOpen,
        setCartOpen,
        mobileMenuOpen,
        setMobileMenuOpen,
        mobileSearchOpen,
        setMobileSearchOpen,
        payNowOrderNo,
        openPayNowModal: (orderNo) => setPayNowOrderNo(orderNo),
        closePayNowModal: () => setPayNowOrderNo(null),
        user,
        token,
        hasPermission,
        setAuthSession,
        logout,
        wishlistIds,
        toggleWishlist,
        toasts,
        showToast,
      }}
    >
      {children}
      {settings.customCss ? <style dangerouslySetInnerHTML={{ __html: settings.customCss }} /> : null}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
