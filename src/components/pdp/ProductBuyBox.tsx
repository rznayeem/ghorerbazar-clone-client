"use client";

import React from "react";
import Link from "next/link";
import {
  Heart,
  Minus,
  Package,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Star,
  Truck,
} from "lucide-react";
import type { Product, ProductVariant, StoreSettings } from "@/types/store";
import { formatTaka } from "@/lib/formatters";
import SafeImage from "@/components/storefront/SafeImage";
import CountdownTimer from "@/components/storefront/CountdownTimer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProductBuyBoxProps {
  product: Product;
  settings: StoreSettings;
  selectedVariant: ProductVariant | null;
  onSelectVariant: (variant: ProductVariant) => void;
  qty: number;
  onChangeQty: (next: number) => void;
  effectivePrice: number;
  effectiveRegular?: number | null;
  effectiveStock: number;
  avgRating: string;
  reviewCount: number;
  isWishlisted: boolean;
  onAddToCart: () => void;
  onBuyNow: () => void;
  onToggleWishlist: () => void;
  onJumpToReviews: () => void;
}

export default function ProductBuyBox({
  product,
  settings,
  selectedVariant,
  onSelectVariant,
  qty,
  onChangeQty,
  effectivePrice,
  effectiveRegular,
  effectiveStock,
  avgRating,
  reviewCount,
  isWishlisted,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  onJumpToReviews,
}: ProductBuyBoxProps) {
  const hasDiscount = Boolean(effectiveRegular && effectiveRegular > effectivePrice);

  return (
    <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {product.brand ? (
            <Link href={`/brand/${product.brand.slug}`}>
              <Badge variant="warm">{product.brand.name}</Badge>
            </Link>
          ) : null}
          {product.isOrganicCertified ? <Badge variant="success">Organic Certified</Badge> : null}
          {product.isCombo ? <Badge variant="indigo">Combo Bundle</Badge> : null}
          {product.preOrderExclusive ? <Badge variant="purple">Pre-Order Exclusive</Badge> : null}
          {selectedVariant?.sku || product.sku ? (
            <span className="text-xs text-[#8c8279]">SKU: {selectedVariant?.sku || product.sku}</span>
          ) : null}
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1e1e1e] leading-tight">
          {product.name}
        </h1>

        <div className="flex items-center gap-3 text-xs flex-wrap">
          <div className="flex items-center gap-1 text-[#f8b400] font-bold">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-[#1e1e1e]">{avgRating}</span>
          </div>
          <span className="text-[#d6cfc7]">|</span>
          <button
            type="button"
            onClick={onJumpToReviews}
            className="text-[#5a5550] hover:text-[#b84e0a] hover:underline font-medium"
          >
            {reviewCount} Customer Reviews
          </button>
          <span className="text-[#d6cfc7]">|</span>
          <span className={effectiveStock > 0 ? "text-[#168755] font-bold" : "text-red-600 font-bold"}>
            {effectiveStock > 0 ? `In Stock (${effectiveStock} available)` : "Out of Stock"}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-[#fdf6ee] border border-[#ede2d6] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-[#b84e0a]">
              {formatTaka(effectivePrice)}
            </span>
            {hasDiscount ? (
              <span className="text-lg text-[#8c8279] line-through">
                {formatTaka(effectiveRegular!)}
              </span>
            ) : null}
          </div>
          {product.isFlashSale ? <CountdownTimer endsAt={product.flashSaleEndsAt} compact /> : null}
        </div>

        {product.shortDesc ? (
          <p className="text-sm text-[#5a5550] leading-relaxed">{product.shortDesc}</p>
        ) : null}

        {product.comboComponents && product.comboComponents.length > 0 ? (
          <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-2">
            <div className="text-xs font-extrabold text-[#1e1e1e] flex items-center gap-1.5">
              <Package className="w-4 h-4 text-[#168755]" />
              What&apos;s Included in This Combo Bundle
            </div>
            <div className="space-y-1.5">
              {product.comboComponents.map((cc) => (
                <Link
                  key={cc.id}
                  href={`/products/${cc.componentProduct.slug}`}
                  className="flex items-center justify-between text-xs bg-white p-2 rounded-xl border border-[#ede2d6] hover:border-[var(--primary-color)] transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <SafeImage
                      src={cc.componentProduct.thumbnail}
                      alt={cc.componentProduct.name}
                      className="w-8 h-8 rounded object-cover border shrink-0"
                    />
                    <span className="font-semibold text-[#1e1e1e] truncate">
                      {cc.componentProduct.name}
                    </span>
                  </div>
                  <span className="font-extrabold text-[#168755] shrink-0">
                    Qty ×{cc.quantity} (Reg. {formatTaka(cc.componentProduct.price * cc.quantity)})
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ) : null}

        {product.variants && product.variants.length > 0 ? (
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#78716c] mb-2">
              Select Pack / Variant
            </div>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((v) => {
                const label =
                  [v.sizeName, v.colorName].filter(Boolean).join(" • ") || `Option #${v.id}`;
                const active = selectedVariant?.id === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => onSelectVariant(v)}
                    className={`px-3.5 py-2 rounded-xl border-2 text-xs font-bold transition-all inline-flex items-center gap-2 ${
                      active
                        ? "border-[var(--primary-color)] bg-[#fff4eb] text-[#b84e0a]"
                        : "border-[#ede2d6] hover:border-[#ff9149]/60 text-[#1e1e1e]"
                    }`}
                  >
                    {v.colorHex ? (
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                        style={{ backgroundColor: v.colorHex }}
                      />
                    ) : null}
                    <span>{label}</span>
                    <span className="font-extrabold">{formatTaka(v.price)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* Quantity & CTA Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <div className="flex items-center border-2 border-[#e8ddd2] rounded-xl bg-white h-12 overflow-hidden">
            <button
              type="button"
              onClick={() => onChangeQty(Math.max(1, qty - 1))}
              aria-label="Decrease quantity"
              className="px-3.5 h-full text-[#5a5550] hover:text-[#b84e0a] hover:bg-[#fdf6ee] transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-10 text-center font-extrabold text-sm text-[#1e1e1e]">{qty}</span>
            <button
              type="button"
              onClick={() =>
                onChangeQty(Math.min(product.maxOrderQty || 20, Math.max(1, effectiveStock), qty + 1))
              }
              aria-label="Increase quantity"
              className="px-3.5 h-full text-[#5a5550] hover:text-[#b84e0a] hover:bg-[#fdf6ee] transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <Button
            type="button"
            variant="outlinePrimary"
            size="lg"
            disabled={effectiveStock <= 0}
            onClick={onAddToCart}
            className="flex-1 min-w-[150px]"
          >
            <ShoppingCart className="w-4 h-4" />
            Add To Cart
          </Button>

          <Button
            type="button"
            variant="default"
            size="lg"
            disabled={effectiveStock <= 0}
            onClick={onBuyNow}
            className="flex-1 min-w-[150px]"
          >
            <ShoppingBag className="w-4 h-4" />
            Buy Now
          </Button>

          <button
            type="button"
            onClick={onToggleWishlist}
            className={`h-12 w-12 rounded-xl border-2 flex items-center justify-center transition-colors ${
              isWishlisted
                ? "border-[#ff3f33] bg-[#ff3f33] text-white"
                : "border-[#e8ddd2] text-[#5a5550] hover:border-[var(--primary-color)] hover:text-[#b84e0a]"
            }`}
            aria-label="Save to wishlist"
          >
            <Heart className="w-5 h-5" fill={isWishlisted ? "currentColor" : "none"} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#f3ece4] text-xs">
        <div className="flex items-center gap-2 text-[#2a2725]">
          <Truck className="w-4 h-4 text-[var(--primary-color)] shrink-0" />
          <span>
            Inside Dhaka ৳{settings.insideDhakaShipping} / Outside ৳{settings.outsideDhakaShipping}
          </span>
        </div>
        <div className="flex items-center gap-2 text-[#2a2725]">
          <ShieldCheck className="w-4 h-4 text-[#34be82] shrink-0" />
          <span>100% Lab-Tested Pure Food</span>
        </div>
        <div className="flex items-center gap-2 text-[#2a2725]">
          <Phone className="w-4 h-4 text-[var(--primary-color)] shrink-0" />
          <span>Hotline: {settings.hotline}</span>
        </div>
      </div>
    </div>
  );
}
