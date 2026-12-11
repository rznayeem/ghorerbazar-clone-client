"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Minus, Pencil, Plus, ShoppingCart } from "lucide-react";
import type { Product } from "@/types/store";
import { formatTaka } from "@/lib/api";
import { useStore } from "@/context/StoreContext";
import SafeImage from "./SafeImage";
import CountdownTimer from "./CountdownTimer";

export default function ProductCard({
  product,
  buttonTextOverride,
  cardStyleOverride,
  editorInteractive = false,
  isEditorSelected = false,
  onEditorSelect,
}: {
  product: Product;
  buttonTextOverride?: string;
  cardStyleOverride?: string;
  editorInteractive?: boolean;
  isEditorSelected?: boolean;
  onEditorSelect?: (product: Product) => void;
}) {
  const { settings, addToCart, updateCartQty, getCartQtyForProduct, wishlistIds, toggleWishlist } = useStore();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [showDiscountBadge, setShowDiscountBadge] = useState(true);

  const variants = product.variants || [];
  const activeVariant = variants[selectedColorIdx] || null;
  const variantKey = activeVariant ? `${activeVariant.colorId}-${activeVariant.sizeId}` : "0-0";
  const variantLabel = activeVariant
    ? [activeVariant.colorName, activeVariant.sizeName].filter(Boolean).join(" / ") || null
    : null;

  const displayPrice = activeVariant ? activeVariant.price : product.price;
  const displayRegular = activeVariant ? activeVariant.regularPrice : product.regularPrice;
  const displayStock = activeVariant ? activeVariant.stock : product.stock;
  const displayImage = activeVariant?.image || product.thumbnail;

  const qtyInCart = getCartQtyForProduct(product.id, variantKey);
  const isWishlisted = wishlistIds.includes(product.id);

  const hasDiscount = Boolean(displayRegular && displayRegular > displayPrice);
  const discountPct = hasDiscount
    ? Math.round(((displayRegular! - displayPrice) / displayRegular!) * 100)
    : 0;

  let flagLabel = "";
  if (product.isPreOrder) flagLabel = "Pre-Order";
  else if (product.isCombo) flagLabel = "Combo Deal";
  else if (product.isFlashSale) flagLabel = "Flash Sale";
  else if (product.isBestSelling) flagLabel = "Best Selling";
  else if (product.isNewArrival) flagLabel = "New Arrival";
  else if (product.isOffered) flagLabel = "Offered Items";

  // Alternating discount/flag badge (2500ms interval)
  useEffect(() => {
    if (!flagLabel || discountPct <= 0) return;
    const t = setInterval(() => setShowDiscountBadge((v) => !v), 2500);
    return () => clearInterval(t);
  }, [flagLabel, discountPct]);

  const cartKey = `${product.id}-${variantKey}`;
  const productToCart: Product = {
    ...product,
    price: displayPrice,
    regularPrice: displayRegular,
    stock: displayStock,
    thumbnail: displayImage,
  };

  const activeCardStyle = cardStyleOverride || settings.cardStyle;
  const cardVariantClass =
    activeCardStyle === "style-4"
      ? "bg-white rounded-2xl p-3 shadow-md hover:shadow-xl border border-gray-100 transition-shadow"
      : activeCardStyle === "style-2"
        ? "bg-white rounded-xl p-2 border border-gray-200 hover:border-[var(--primary-color)] transition-colors"
        : "gb-card-6";
  const ctaLabel = buttonTextOverride || settings.addToCartText || "Add To Cart";

  return (
    <div
      onClickCapture={(e) => {
        if (!editorInteractive) return;
        e.preventDefault();
        e.stopPropagation();
        onEditorSelect?.(product);
      }}
      className={`${cardVariantClass} flex flex-col justify-between h-full group relative ${
        editorInteractive
          ? `cursor-pointer ${
              isEditorSelected
                ? "ring-2 ring-[#0d99ff] border-[#0d99ff]"
                : "hover:ring-2 hover:ring-[#ff9149]/80"
            }`
          : ""
      }`}
    >
      {editorInteractive && (
        <span
          className={`absolute top-1.5 left-1/2 -translate-x-1/2 z-30 px-2 py-0.5 rounded-full text-[10px] font-extrabold inline-flex items-center gap-1 shadow transition ${
            isEditorSelected
              ? "bg-[#0d99ff] text-white opacity-100"
              : "bg-[#1e1e1e]/90 text-white opacity-0 group-hover:opacity-100"
          }`}
        >
          <Pencil className="w-2.5 h-2.5" /> {isEditorSelected ? "Editing Product" : "Edit Product"}
        </span>
      )}
      {/* Media Stage */}
      <div className="relative aspect-square bg-[#FDF6EE] overflow-hidden rounded-xl border border-[#f2e8dc]">
        <Link href={`/products/${product.slug}`} className="block w-full h-full">
          <SafeImage
            src={displayImage}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
          />
        </Link>

        {/* Top-Left Flag / Alternating Discount-Flag Pill Badge */}
        {flagLabel ? (
          <span
            className={`absolute top-2 left-2 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full transition-colors shadow-xs tracking-wide ${
              discountPct > 0 && showDiscountBadge ? "gb-flag-discount" : "gb-flag-label"
            }`}
          >
            {discountPct > 0 && showDiscountBadge ? `${discountPct}% OFF` : flagLabel}
          </span>
        ) : null}

        {/* Top-Right Save % Pill */}
        {discountPct > 0 ? (
          <span className="absolute top-2 right-2 text-[10px] font-extrabold bg-white/95 text-[#b84e0a] border border-[#FFD9BD] px-2 py-0.5 rounded-full shadow-xs">
            -{discountPct}%
          </span>
        ) : null}

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className={`absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all ${
            isWishlisted
              ? "bg-[#ff3f33] text-white scale-105"
              : "bg-white/95 text-[#5a5550] hover:bg-[#1e1e1e] hover:text-[#ff9149]"
          }`}
        >
          <Heart className="w-3.5 h-3.5" fill={isWishlisted ? "currentColor" : "none"} />
        </button>

        {/* Glassmorphic Flash Sale Countdown Overlay */}
        {product.isFlashSale && product.flashSaleEndsAt ? (
          <div className="gb-card-countdown absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full shadow-xs">
            <CountdownTimer endsAt={product.flashSaleEndsAt} compact />
          </div>
        ) : null}

        {displayStock <= 0 ? (
          <div className="absolute inset-0 bg-[#1e1e1e]/55 backdrop-blur-[1px] flex items-center justify-center">
            <span className="bg-white text-[#1e1e1e] font-extrabold text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wide shadow">
              Out of Stock
            </span>
          </div>
        ) : null}
      </div>

      {/* Product Details */}
      <div className="pt-3.5 flex flex-col flex-1 justify-between gap-2.5">
        <div>
          <Link
            href={`/products/${product.slug}`}
            className="block text-[14px] sm:text-[15px] font-bold text-[#1e1e1e] leading-[1.35] line-clamp-2 min-h-[40px] hover:text-[#b84e0a] transition-colors"
          >
            {product.name}
          </Link>

          {/* Variant Color Swatches & Pack Pills */}
          {variants.length > 1 ? (
            <div className="mt-2 flex items-center gap-1.5 flex-wrap">
              {variants.slice(0, 4).map((v, idx) => (
                <button
                  key={v.id}
                  type="button"
                  title={[v.colorName, v.sizeName].filter(Boolean).join(" - ")}
                  onClick={() => setSelectedColorIdx(idx)}
                  className={`text-[10.5px] px-2 py-0.5 rounded-full border font-bold transition-all inline-flex items-center gap-1 ${
                    idx === selectedColorIdx
                      ? "border-[#ff9149] bg-[#FFF4EB] text-[#b84e0a]"
                      : "border-[#e8ddd2] text-[#5a5550] hover:border-[#ff9149]"
                  }`}
                >
                  {v.colorHex ? (
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/15 inline-block shrink-0"
                      style={{ backgroundColor: v.colorHex }}
                    />
                  ) : null}
                  <span>{v.sizeName || v.colorName || `#${idx + 1}`}</span>
                </button>
              ))}
            </div>
          ) : null}

          <div className="mt-2 flex items-baseline gap-2 flex-wrap">
            <span className="text-[17px] font-extrabold text-[#1e1e1e]">
              {formatTaka(displayPrice)}
            </span>
            {hasDiscount ? (
              <span className="text-[12.5px] text-[#8c8279] line-through">
                {formatTaka(displayRegular!)}
              </span>
            ) : null}
          </div>
        </div>

        {/* Signature Adi Swad Obsidian-to-Apricot Rounded Pill CTA */}
        {displayStock <= 0 ? (
          <button
            type="button"
            disabled
            className="w-full h-[38px] sm:h-[42px] text-xs font-bold rounded-xl border border-[#e8ddd2] bg-[#f7efe6] text-[#8c8279] cursor-not-allowed"
          >
            Currently Sold Out
          </button>
        ) : qtyInCart > 0 ? (
          <div className="w-full h-[38px] sm:h-[42px] flex items-center justify-between rounded-xl overflow-hidden border-2 border-[#ff9149] bg-[#FFF4EB]">
            <button
              type="button"
              onClick={() => updateCartQty(cartKey, qtyInCart - 1)}
              className="w-[38px] sm:w-[42px] h-full bg-[#1e1e1e] hover:bg-[#ff9149] text-white hover:text-[#1e1e1e] flex items-center justify-center transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="text-[14px] font-extrabold text-[#1e1e1e] select-none">{qtyInCart}</span>
            <button
              type="button"
              onClick={() => updateCartQty(cartKey, qtyInCart + 1)}
              className="w-[38px] sm:w-[42px] h-full bg-[#1e1e1e] hover:bg-[#ff9149] text-white hover:text-[#1e1e1e] flex items-center justify-center transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => addToCart(productToCart, 1, variantKey, variantLabel)}
            className="w-full h-[38px] sm:h-[42px] px-3 rounded-xl text-[12.5px] sm:text-[13.5px] font-bold bg-[#1e1e1e] text-white hover:bg-[var(--primary-color)] hover:text-[#1e1e1e] transition-all flex items-center justify-center gap-1.5 shadow-xs"
          >
            <ShoppingCart className="w-3.5 h-3.5 hidden sm:inline" />
            <span>{ctaLabel}</span>
          </button>
        )}
      </div>
    </div>
  );
}
