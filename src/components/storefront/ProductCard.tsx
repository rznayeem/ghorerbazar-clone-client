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

  // Mirrors GhorerBazar inline_26.js alternating discount/flag badge (2500ms interval)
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
                : "hover:ring-2 hover:ring-[#f48721]/80"
            }`
          : ""
      }`}
    >
      {editorInteractive && (
        <span
          className={`absolute top-1.5 left-1/2 -translate-x-1/2 z-30 px-2 py-0.5 rounded-full text-[10px] font-extrabold inline-flex items-center gap-1 shadow transition ${
            isEditorSelected
              ? "bg-[#0d99ff] text-white opacity-100"
              : "bg-[#041f1e]/90 text-white opacity-0 group-hover:opacity-100"
          }`}
        >
          <Pencil className="w-2.5 h-2.5" /> {isEditorSelected ? "Editing Product" : "Edit Product"}
        </span>
      )}
      {/* Media Stage */}
      <div className="relative aspect-square bg-[#fafafa] overflow-hidden rounded-[2px]">
        <Link href={`/products/${product.slug}`} className="block w-full h-full">
          <SafeImage
            src={displayImage}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </Link>

        {/* Top-Left Flag / Alternating Discount-Flag Badge (exact GetCommerce .flag-name / .discount-flag) */}
        {flagLabel ? (
          <span
            className={`absolute top-1.5 left-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded-[4px] transition-colors shadow-xs ${
              discountPct > 0 && showDiscountBadge ? "gb-flag-discount" : "gb-flag-label"
            }`}
          >
            {discountPct > 0 && showDiscountBadge ? `${discountPct}% OFF` : flagLabel}
          </span>
        ) : null}

        {/* Top-Right Save % Label (exact #34be82 .save-label) */}
        {discountPct > 0 ? (
          <span
            className="absolute top-1.5 right-1.5 text-[10px] font-bold text-white px-1.5 py-0.5 rounded-[4px] shadow-xs"
            style={{ backgroundColor: "var(--success-color)" }}
          >
            Save {discountPct}%
          </span>
        ) : null}

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className={`absolute bottom-2 right-2 w-7 h-7 rounded-full flex items-center justify-center shadow transition-colors ${
            isWishlisted
              ? "bg-[#ff3f33] text-white"
              : "bg-white/90 text-gray-600 hover:bg-[var(--primary-color)] hover:text-white"
          }`}
        >
          <Heart className="w-3.5 h-3.5" fill={isWishlisted ? "currentColor" : "none"} />
        </button>

        {/* Glassmorphic Flash Sale Countdown Overlay (exact card-style-6.css .offer-countdown) */}
        {product.isFlashSale && product.flashSaleEndsAt ? (
          <div className="gb-card-countdown absolute bottom-2 left-1/2 -translate-x-1/2 px-2 py-1 rounded-[5px] shadow-xs">
            <CountdownTimer endsAt={product.flashSaleEndsAt} compact />
          </div>
        ) : null}

        {displayStock <= 0 ? (
          <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
            <span className="bg-white text-[#ff1818] font-bold text-xs px-3 py-1 rounded uppercase">
              Out of Stock
            </span>
          </div>
        ) : null}
      </div>

      {/* Product Details */}
      <div className="pt-3 flex flex-col flex-1 justify-between gap-2">
        <div>
          <Link
            href={`/products/${product.slug}`}
            className="block text-[14px] sm:text-[15px] font-medium text-[#020101] leading-[1.35] line-clamp-2 min-h-[38px] hover:text-[var(--secondary-color)] transition-colors"
          >
            {product.name}
          </Link>

          {/* Variant Color Swatches & Pack Pills (exact card-style-6 .variant-colors .color-dot) */}
          {variants.length > 1 ? (
            <div className="mt-1.5 flex items-center gap-1.5 flex-wrap">
              {variants.slice(0, 4).map((v, idx) => (
                <button
                  key={v.id}
                  type="button"
                  title={[v.colorName, v.sizeName].filter(Boolean).join(" - ")}
                  onClick={() => setSelectedColorIdx(idx)}
                  className={`text-[10px] px-1.5 py-0.5 rounded border font-semibold transition-all inline-flex items-center gap-1 ${
                    idx === selectedColorIdx
                      ? "border-[var(--primary-color)] bg-[#FFF2EA] text-[var(--primary-color)]"
                      : "border-gray-200 text-gray-600 hover:border-gray-400"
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
            <span className="text-[16px] font-bold text-[var(--primary-color)]">
              {formatTaka(displayPrice)}
            </span>
            {hasDiscount ? (
              <span className="text-[13px] text-[#767a7a] line-through">
                {formatTaka(displayRegular!)}
              </span>
            ) : null}
          </div>
        </div>

        {/* Exact card-style-6 40px Outlined Add To Cart -> In-Place Orange-Capped Stepper */}
        {displayStock <= 0 ? (
          <button
            type="button"
            disabled
            className="w-full h-[36px] sm:h-[40px] text-xs font-semibold rounded-[4px] border border-[#ff1818] text-[#ff1818] cursor-not-allowed"
          >
            Stock Out
          </button>
        ) : qtyInCart > 0 ? (
          <div
            className="w-full h-[36px] sm:h-[40px] flex items-center justify-between rounded-[4px] overflow-hidden border bg-white"
            style={{ borderColor: "var(--primary-color)" }}
          >
            <button
              type="button"
              onClick={() => updateCartQty(cartKey, qtyInCart - 1)}
              className="w-[36px] sm:w-[40px] h-full text-white flex items-center justify-center transition-colors hover:opacity-90"
              style={{ backgroundColor: "var(--primary-color)" }}
              aria-label="Decrease quantity"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="text-[14px] font-bold text-[var(--title-color)] select-none">{qtyInCart}</span>
            <button
              type="button"
              onClick={() => updateCartQty(cartKey, qtyInCart + 1)}
              className="w-[36px] sm:w-[40px] h-full text-white flex items-center justify-center transition-colors hover:opacity-90"
              style={{ backgroundColor: "var(--primary-color)" }}
              aria-label="Increase quantity"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => addToCart(productToCart, 1, variantKey, variantLabel)}
            className="w-full h-[36px] sm:h-[40px] px-2 rounded-[4px] text-[12px] sm:text-[14px] font-semibold border transition-all flex items-center justify-center gap-1.5 bg-transparent hover:text-white"
            style={{
              borderColor: "var(--primary-color)",
              color: "var(--primary-color)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--primary-color)";
              e.currentTarget.style.color = "#ffffff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "var(--primary-color)";
            }}
          >
            <ShoppingCart className="w-3.5 h-3.5 hidden sm:inline" />
            <span>{ctaLabel}</span>
          </button>
        )}
      </div>
    </div>
  );
}
