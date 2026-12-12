"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { toast } from "sonner";
import type { BootstrapData, CartItem, Product, StoreSettings, UserProfile } from "@/types/store";
import { apiRequest } from "@/lib/api";
import { BRAND, normalizeBootstrapBrandData } from "@/lib/brand";
import { FALLBACK_SETTINGS } from "@/data/fallback-storefront";
import { attachGlobalTrackingManager, trackEcommerceEvent } from "@/lib/tracking";

export interface ToastItem {
  id: string;
  type: "success" | "error" | "warning" | "info";
  message: string;
}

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

export function StoreProvider({
  children,
  initialBootstrap = null,
}: {
  children: React.ReactNode;
  initialBootstrap?: BootstrapData | null;
}) {
  const [bootstrap, setBootstrap] = useState<BootstrapData | null>(() =>
    initialBootstrap ? normalizeBootstrapBrandData(initialBootstrap) : null
  );
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartBounce, setCartBounce] = useState(false);
  const [cartOpen, setCartOpenState] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [payNowOrderNo, setPayNowOrderNo] = useState<string | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Sync SSR-refreshed bootstrap when Next.js router refreshes after cache invalidation
  useEffect(() => {
    if (initialBootstrap) {
      setBootstrap(normalizeBootstrapBrandData(initialBootstrap));
    }
  }, [initialBootstrap]);

  const settings = bootstrap?.settings ?? FALLBACK_SETTINGS;

  const showToast = useCallback((message: string, type: ToastItem["type"] = "success") => {
    switch (type) {
      case "error":
        toast.error(message);
        break;
      case "warning":
        toast.warning(message);
        break;
      case "info":
        toast.info(message);
        break;
      default:
        toast.success(message);
    }
  }, []);

  const refreshBootstrap = useCallback(async () => {
    try {
      const data = await apiRequest<{ success: boolean } & BootstrapData>("/api/storefront/bootstrap");
      setBootstrap(normalizeBootstrapBrandData(data));
    } catch {
      // keep SSR/fallback theme if offline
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

  // Hydrate browser-only cart, wishlist & auth session (no redundant bootstrap fetch when SSR provided it!)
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
      // ignore malformed storage
    }
    setHydrated(true);
    if (!initialBootstrap) {
      void refreshBootstrap();
    }
  }, [initialBootstrap, refreshBootstrap]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("adiswad_cart_v1", JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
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
            items: cart.map((i) => ({
              item_id: i.productId,
              item_name: i.name,
              price: i.price,
              quantity: i.quantity,
            })),
          },
          settings.capiEnabled !== false
        );
      }
    },
    [cart, settings.capiEnabled]
  );

  const triggerBounce = useCallback(() => {
    setCartBounce(true);
    setTimeout(() => setCartBounce(false), 500);
  }, []);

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
    [settings.sideCartAutoOpen, settings.capiEnabled, showToast, triggerBounce]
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
              items: [
                {
                  item_id: removed.productId,
                  item_name: removed.name,
                  price: removed.price,
                  quantity: removed.quantity,
                },
              ],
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
    [cart, settings.capiEnabled, showToast, triggerBounce]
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
            items: [
              {
                item_id: removed.productId,
                item_name: removed.name,
                price: removed.price,
                quantity: removed.quantity,
              },
            ],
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
    apiRequest("/api/auth/logout", { method: "POST", skipRevalidate: true }).catch(() => {});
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
            skipRevalidate: true,
          });
          setWishlistIds((prev) =>
            res.saved ? [...new Set([...prev, productId])] : prev.filter((id) => id !== productId)
          );
          showToast(res.saved ? "Saved to Wishlist" : "Removed from Wishlist", "info");
          return;
        } catch {
          // fall back to local wishlist
        }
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
        toasts: [],
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
