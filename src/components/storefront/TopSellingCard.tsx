"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Flame, Minus, Pencil, Plus, ShoppingBag, ShoppingCart } from "lucide-react";
import type { Product } from "@/types/store";
import { formatTaka } from "@/lib/api";
import { useStore } from "@/context/StoreContext";
import SafeImage from "./SafeImage";

// Adi Swad top-selling horizontal product card
export default function TopSellingCard({
  product,
  buttonTextOverride,
  editorInteractive = false,
  isEditorSelected = false,
  onEditorSelect,
}: {
  product: Product;
  buttonTextOverride?: string;
  editorInteractive?: boolean;
  isEditorSelected?: boolean;
  onEditorSelect?: (product: Product) => void;
}) {
  const router = useRouter();
  const { settings, addToCart, updateCartQty, getCartQtyForProduct } = useStore();
  const qtyInCart = getCartQtyForProduct(product.id, "0-0");
  const cartKey = `${product.id}-0-0`;

  const hasDiscount = Boolean(product.regularPrice && product.regularPrice > product.price);
  const saveAmount = hasDiscount ? Math.round(product.regularPrice! - product.price) : 0;

  const handleBuyNow = () => {
    if (qtyInCart === 0) {
      const ok = addToCart(product, 1, "0-0");
      if (!ok) return;
    }
    router.push("/checkout");
  };

  const ctaLabel = buttonTextOverride || settings.addToCartText || "Add To Cart";
  const buyNowLabel = settings.buyNowText || "Buy now";

  return (
    <div
      onClickCapture={(e) => {
        if (!editorInteractive) return;
        e.preventDefault();
        e.stopPropagation();
        onEditorSelect?.(product);
      }}
      className={`gb-tp-card flex flex-col sm:flex-row items-stretch sm:items-center gap-0 sm:gap-6 group ${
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
          className={`absolute top-1.5 left-2 z-30 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold inline-flex items-center gap-1 shadow transition ${
            isEditorSelected
              ? "bg-[#0d99ff] text-white opacity-100"
              : "bg-[#1e1e1e]/90 text-white opacity-0 group-hover:opacity-100"
          }`}
        >
          <Pencil className="w-2.5 h-2.5" /> {isEditorSelected ? "Editing Product" : "Click to Edit Product"}
        </span>
      )}
      {/* Signature Adi Swad Bestseller Pill */}
      <span className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 bg-[#1e1e1e] text-[#ff9149] text-[11px] font-extrabold px-3 py-1 rounded-full shadow-sm tracking-wide">
        <Flame className="w-3.5 h-3.5 fill-current" />
        Signature Bestseller
      </span>

      {/* Left Square Image Stage */}
      <Link
        href={`/products/${product.slug}`}
        className="block w-full sm:w-[235px] xl:w-[270px] sm:min-w-[235px] xl:min-w-[270px] aspect-square bg-[#FDF6EE] overflow-hidden shrink-0"
      >
        <SafeImage
          src={product.thumbnail}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
        />
      </Link>

      {/* Right Content */}
      <div className="flex-1 p-4 sm:py-5 sm:pr-5 sm:pl-0 flex flex-col justify-between min-w-0">
        <div>
          <Link
            href={`/products/${product.slug}`}
            className="block font-display text-[17px] sm:text-[20px] font-bold text-[#1e1e1e] leading-[1.3] line-clamp-2 hover:text-[#b84e0a] transition-colors pr-24 sm:pr-0 mt-1 sm:mt-4"
          >
            {product.name}
          </Link>

          <div className="mt-3 flex items-center gap-2.5 flex-wrap">
            <span className="text-[19px] sm:text-[21px] font-extrabold text-[#1e1e1e]">
              {formatTaka(product.price)}
            </span>
            {hasDiscount ? (
              <span className="text-[14px] sm:text-[15px] font-medium text-[#8c8279] line-through">
                {formatTaka(product.regularPrice!)}
              </span>
            ) : null}
            {saveAmount > 0 ? (
              <span className="bg-[#FFF4EB] text-[#b84e0a] border border-[#FFD9BD] text-[11px] font-extrabold px-2.5 py-0.5 rounded-full">
                Save {formatTaka(saveAmount)}
              </span>
            ) : null}
          </div>
        </div>

        {/* Modern Rounded-XL Dual CTAs */}
        <div className="mt-5 sm:mt-7 grid grid-cols-2 gap-2.5">
          {qtyInCart > 0 ? (
            <div className="h-[38px] sm:h-[42px] flex items-center justify-between rounded-xl overflow-hidden border-2 border-[#ff9149] bg-[#FFF4EB]">
              <button
                type="button"
                onClick={() => updateCartQty(cartKey, qtyInCart - 1)}
                className="w-[38px] sm:w-[42px] h-full bg-[#1e1e1e] hover:bg-[#ff9149] text-white hover:text-[#1e1e1e] flex items-center justify-center transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-extrabold text-[#1e1e1e]">{qtyInCart}</span>
              <button
                type="button"
                onClick={() => updateCartQty(cartKey, qtyInCart + 1)}
                className="w-[38px] sm:w-[42px] h-full bg-[#1e1e1e] hover:bg-[#ff9149] text-white hover:text-[#1e1e1e] flex items-center justify-center transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addToCart(product, 1, "0-0")}
              disabled={product.stock <= 0}
              className="h-[38px] sm:h-[42px] px-3 rounded-xl text-[12.5px] sm:text-[13.5px] font-bold border border-[#e8ddd2] bg-[#FDF6EE] text-[#1e1e1e] hover:border-[#ff9149] hover:bg-[#FFF4EB] hover:text-[#b84e0a] transition-colors flex items-center justify-center gap-1.5"
            >
              <ShoppingCart className="w-4 h-4 hidden sm:inline" />
              <span>{ctaLabel}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleBuyNow}
            disabled={product.stock <= 0}
            className="h-[38px] sm:h-[42px] px-3 rounded-xl text-[12.5px] sm:text-[13.5px] font-bold bg-[#1e1e1e] hover:bg-[var(--primary-color)] text-white hover:text-[#1e1e1e] transition-all flex items-center justify-center gap-1.5 shadow-xs"
          >
            <ShoppingBag className="w-4 h-4 hidden sm:inline" />
            <span>{buyNowLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
