"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, Truck, X, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { apiRequest, formatTaka } from "@/lib/api";
import type { Product } from "@/types/store";
import SafeImage from "./SafeImage";

export default function CartDrawer() {
  const { cart, cartCount, cartSubtotal, cartOpen, setCartOpen, addToCart, updateCartQty, removeFromCart, settings } =
    useStore();
  const [upsells, setUpsells] = useState<Product[]>([]);

  // Fetch Inside-Cart Related Upsell Products (mirrors GhorerBazar .sc-rel-product-slider)
  useEffect(() => {
    if (!cartOpen) return;
    const exclude = cart.map((c) => c.productId).join(",");
    apiRequest<{ success: boolean; products: Product[] }>(`/api/products/upsell?exclude=${exclude}`)
      .then((res) => setUpsells(res.products || []))
      .catch(() => {});
  }, [cartOpen, cart]);

  if (!cartOpen) return null;

  const threshold = settings.freeDeliveryThreshold || 2000;
  const remaining = Math.max(0, threshold - cartSubtotal);
  const progressPct = threshold > 0 ? Math.min(100, Math.round((cartSubtotal / threshold) * 100)) : 100;
  const freeUnlocked = threshold > 0 && cartSubtotal >= threshold;

  const totalSavings = cart.reduce((sum, item) => {
    if (item.regularPrice && item.regularPrice > item.price) {
      return sum + (item.regularPrice - item.price) * item.quantity;
    }
    return sum;
  }, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-[1px]" onClick={() => setCartOpen(false)} />

      <aside className="relative w-full max-w-[430px] bg-white h-full shadow-2xl flex flex-col z-10">
        {/* Header */}
        <div className="px-5 py-4 border-b flex items-center justify-between bg-[#041f1e] text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#f48721]" />
            <h2 className="font-bold text-base">Shopping Cart ({cartCount})</h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="p-1.5 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Progress Bar */}
        {threshold > 0 ? (
          <div className="px-5 py-3 bg-[#fffafa] border-b border-[#ffede5]">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#222831]">
              <Truck className="w-4 h-4 text-[#ff9800] shrink-0" />
              {freeUnlocked ? (
                <span className="text-[#168755] font-bold">
                  You unlocked FREE Nationwide Delivery!
                </span>
              ) : (
                <span>
                  Add <strong className="text-[var(--primary-color)]">{formatTaka(remaining)}</strong> more for{" "}
                  <strong>FREE Delivery</strong>
                </span>
              )}
            </div>
            <div className="w-full h-2 bg-orange-100 rounded-full mt-2 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${progressPct}%`,
                  background: freeUnlocked
                    ? "#34be82"
                    : "linear-gradient(90deg, #ff9800, #ffc107)",
                }}
              />
            </div>
          </div>
        ) : null}

        {/* Promo Alert Bar */}
        {settings.promoAlertEnabled && settings.promoAlertText ? (
          <div className="px-5 py-2 bg-emerald-50 border-b border-emerald-100 flex items-center gap-2 text-xs text-emerald-800">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>
              <strong>{settings.promoAlertTitle}</strong> {settings.promoAlertText}
            </span>
          </div>
        ) : null}

        {/* Items + Inside-Cart Related Upsell Swiper */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-8">
              <img
                src="/media/ui/empty_cart.png"
                alt="Empty cart"
                className="w-32 h-32 object-contain mb-3 opacity-90"
              />
              <h3 className="font-bold text-gray-800 text-base">No items in your cart!</h3>
              <p className="text-xs text-gray-500 mt-1 max-w-[240px]">
                Add authentic mustard oil, Sundarban honey, gawa ghee, or dates.
              </p>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="mt-4 px-6 py-2.5 rounded-lg text-white text-sm font-bold"
                style={{ backgroundColor: "var(--primary-color)" }}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-3 p-3 bg-[#FBF9F5] border border-gray-200/80 rounded-lg items-center"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={() => setCartOpen(false)}
                    className="w-16 h-16 rounded-md overflow-hidden bg-white border shrink-0"
                  >
                    <SafeImage src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={() => setCartOpen(false)}
                      className="text-sm font-semibold text-[#222831] line-clamp-2 hover:text-[var(--primary-color)]"
                    >
                      {item.name}
                    </Link>
                    {item.variantLabel ? (
                      <div className="text-[11px] text-gray-500 mt-0.5">{item.variantLabel}</div>
                    ) : null}
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-sm text-[var(--primary-color)]">
                        {formatTaka(item.price * item.quantity)}
                      </span>
                      <div className="flex items-center gap-1">
                        <div className="flex items-center border border-gray-300 rounded bg-white">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.key, item.quantity - 1)}
                            className="p-1 text-gray-600 hover:text-[var(--primary-color)]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2 text-xs font-bold">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.key, item.quantity + 1)}
                            className="p-1 text-gray-600 hover:text-[var(--primary-color)]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          className="p-1.5 text-gray-400 hover:text-red-500"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Inside-Cart Related Products Upsell Carousel (.sc-rel-product-slider) */}
          {upsells.length > 0 ? (
            <div className="pt-3 border-t border-gray-200">
              <div className="text-xs font-extrabold uppercase tracking-wide text-[#041f1e] mb-2.5 flex items-center justify-between">
                <span>You May Also Like</span>
                <span className="text-[10px] font-semibold text-gray-400">Quick Add</span>
              </div>
              <div className="flex gap-2.5 overflow-x-auto pb-2 no-scrollbar">
                {upsells.map((p) => (
                  <div
                    key={p.id}
                    className="w-[155px] shrink-0 bg-white border border-gray-200 rounded-lg p-2 flex flex-col justify-between gap-2"
                  >
                    <Link
                      href={`/products/${p.slug}`}
                      onClick={() => setCartOpen(false)}
                      className="flex items-center gap-2"
                    >
                      <SafeImage
                        src={p.thumbnail}
                        alt={p.name}
                        className="w-11 h-11 rounded object-cover border shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold text-[#222831] line-clamp-2 leading-tight">
                          {p.name}
                        </div>
                        <div className="text-xs font-extrabold text-[var(--primary-color)] mt-0.5">
                          {formatTaka(p.price)}
                        </div>
                      </div>
                    </Link>
                    <button
                      type="button"
                      onClick={() => addToCart(p, 1, "0-0")}
                      className="w-full py-1 rounded border text-[11px] font-bold hover:text-white transition-colors"
                      style={{ borderColor: "var(--primary-color)", color: "var(--primary-color)" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "var(--primary-color)";
                        e.currentTarget.style.color = "#ffffff";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                        e.currentTarget.style.color = "var(--primary-color)";
                      }}
                    >
                      + Quick Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {/* Footer Totals */}
        {cart.length > 0 ? (
          <div className="p-5 border-t bg-white space-y-2.5 shadow-[0_-4px_15px_rgba(0,0,0,0.05)]">
            {totalSavings > 0 ? (
              <div className="flex justify-between text-xs font-bold text-[#00a7a0]">
                <span>Instant Savings</span>
                <span>-{formatTaka(totalSavings)}</span>
              </div>
            ) : null}
            <div className="flex justify-between items-center text-base font-extrabold text-[#222831]">
              <span>Subtotal</span>
              <span className="text-lg text-[var(--primary-color)]">{formatTaka(cartSubtotal)}</span>
            </div>
            <div className="grid grid-cols-1 gap-2 pt-1">
              <Link
                href="/checkout"
                onClick={() => setCartOpen(false)}
                className="w-full py-3 rounded-lg text-white font-bold text-sm text-center shadow-md hover:opacity-95"
                style={{ backgroundColor: "var(--primary-color)" }}
              >
                Proceed to Checkout ({formatTaka(cartSubtotal)})
              </Link>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="w-full py-2 rounded-lg text-xs font-semibold text-gray-600 hover:bg-gray-100"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
