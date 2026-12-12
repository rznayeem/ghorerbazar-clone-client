"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Sparkles, Trash2, Truck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { apiRequest } from "@/lib/api";
import { formatTaka } from "@/lib/formatters";
import type { Product } from "@/types/store";
import SafeImage from "./SafeImage";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartOpen,
    setCartOpen,
    addToCart,
    updateCartQty,
    removeFromCart,
    settings,
  } = useStore();
  const [upsells, setUpsells] = useState<Product[]>([]);

  useEffect(() => {
    if (!cartOpen) return;
    const exclude = cart.map((c) => c.productId).join(",");
    apiRequest<{ success: boolean; products: Product[] }>(
      `/api/products/upsell?exclude=${exclude}`
    )
      .then((res) => setUpsells(res.products || []))
      .catch(() => {});
  }, [cartOpen, cart]);

  const threshold = settings.freeDeliveryThreshold || 2000;
  const remaining = Math.max(0, threshold - cartSubtotal);
  const progressPct =
    threshold > 0 ? Math.min(100, Math.round((cartSubtotal / threshold) * 100)) : 100;
  const freeUnlocked = threshold > 0 && cartSubtotal >= threshold;

  const totalSavings = cart.reduce((sum, item) => {
    if (item.regularPrice && item.regularPrice > item.price) {
      return sum + (item.regularPrice - item.price) * item.quantity;
    }
    return sum;
  }, 0);

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent side="right" className="p-0">
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between bg-[#1e1e1e] text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#ff9149]" />
            <SheetTitle className="font-bold text-base text-white">
              Shopping Cart ({cartCount})
            </SheetTitle>
          </div>
        </div>

        {/* Free Delivery Progress Bar */}
        {threshold > 0 ? (
          <div className="px-5 py-3 bg-[#fdf6ee] border-b border-[#ffd9bd]">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1e1e1e]">
              <Truck className="w-4 h-4 text-[#ff9149] shrink-0" />
              {freeUnlocked ? (
                <span className="text-[#168755] font-bold">
                  You unlocked FREE Nationwide Delivery!
                </span>
              ) : (
                <span>
                  Add <strong className="text-[#b84e0a]">{formatTaka(remaining)}</strong> more for{" "}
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
                    : "linear-gradient(90deg, #ff9149, #e6762e)",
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

        {/* Cart Items + Quick Add Upsell */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-8">
              <img
                src="/media/ui/empty_cart.png"
                alt="Empty cart"
                className="w-32 h-32 object-contain mb-3 opacity-90"
              />
              <h3 className="font-bold text-[#1e1e1e] text-base">No items in your cart!</h3>
              <p className="text-xs text-[#5a5550] mt-1 max-w-[240px]">
                Add authentic wood-pressed mustard oil, Sundarban honey, pure cow ghee, or dates.
              </p>
              <Button
                type="button"
                variant="primary"
                onClick={() => setCartOpen(false)}
                className="mt-4"
              >
                Start Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-3 p-3 bg-[#fdf6ee] border border-[#ede2d6] rounded-xl items-center"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={() => setCartOpen(false)}
                    className="w-16 h-16 rounded-lg overflow-hidden bg-white border border-[#ede2d6] shrink-0"
                  >
                    <SafeImage src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={() => setCartOpen(false)}
                      className="text-sm font-semibold text-[#1e1e1e] line-clamp-2 hover:text-[#b84e0a]"
                    >
                      {item.name}
                    </Link>
                    {item.variantLabel ? (
                      <div className="text-[11px] text-[#78716c] mt-0.5">{item.variantLabel}</div>
                    ) : null}
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-sm text-[#b84e0a]">
                        {formatTaka(item.price * item.quantity)}
                      </span>
                      <div className="flex items-center gap-1">
                        <div className="flex items-center border border-[#e8ddd2] rounded-lg bg-white overflow-hidden">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.key, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="p-1 text-[#5a5550] hover:text-[#b84e0a]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2 text-xs font-bold text-[#1e1e1e]">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.key, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="p-1 text-[#5a5550] hover:text-[#b84e0a]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          className="p-1.5 text-[#8c8279] hover:text-red-500"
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

          {upsells.length > 0 ? (
            <div className="pt-3 border-t border-[#ede2d6]">
              <div className="text-xs font-extrabold uppercase tracking-wide text-[#1e1e1e] mb-2.5 flex items-center justify-between">
                <span>You May Also Like</span>
                <span className="text-[10px] font-semibold text-[#8c8279]">Quick Add</span>
              </div>
              <div className="flex gap-2.5 overflow-x-auto pb-2 no-scrollbar">
                {upsells.map((p) => (
                  <div
                    key={p.id}
                    className="w-[155px] shrink-0 bg-white border border-[#ede2d6] rounded-xl p-2 flex flex-col justify-between gap-2"
                  >
                    <Link
                      href={`/products/${p.slug}`}
                      onClick={() => setCartOpen(false)}
                      className="flex items-center gap-2"
                    >
                      <SafeImage
                        src={p.thumbnail}
                        alt={p.name}
                        className="w-11 h-11 rounded-lg object-cover border border-[#ede2d6] shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold text-[#1e1e1e] line-clamp-2 leading-tight">
                          {p.name}
                        </div>
                        <div className="text-xs font-extrabold text-[#b84e0a] mt-0.5">
                          {formatTaka(p.price)}
                        </div>
                      </div>
                    </Link>
                    <button
                      type="button"
                      onClick={() => addToCart(p, 1, "0-0")}
                      className="w-full py-1 rounded-lg border border-[var(--primary-color)] text-[11px] font-bold text-[#b84e0a] hover:bg-[var(--primary-color)] hover:text-white transition-colors"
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
          <div className="p-5 border-t border-[#ede2d6] bg-white space-y-2.5 shadow-[0_-4px_15px_rgba(0,0,0,0.05)]">
            {totalSavings > 0 ? (
              <div className="flex justify-between text-xs font-bold text-[#168755]">
                <span>Instant Savings</span>
                <span>-{formatTaka(totalSavings)}</span>
              </div>
            ) : null}
            <div className="flex justify-between items-center text-base font-extrabold text-[#1e1e1e]">
              <span>Subtotal</span>
              <span className="text-lg text-[#b84e0a]">{formatTaka(cartSubtotal)}</span>
            </div>
            <div className="grid grid-cols-1 gap-2 pt-1">
              <Button asChild variant="primary" size="lg" className="w-full">
                <Link href="/checkout" onClick={() => setCartOpen(false)}>
                  Proceed to Checkout ({formatTaka(cartSubtotal)})
                </Link>
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setCartOpen(false)}
                className="w-full"
              >
                Continue Shopping
              </Button>
            </div>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
