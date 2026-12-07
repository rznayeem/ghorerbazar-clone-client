"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Flame, Minus, Pencil, Plus, ShoppingBag, ShoppingCart } from "lucide-react";
import type { Product } from "@/types/store";
import { formatTaka } from "@/lib/api";
import { useStore } from "@/context/StoreContext";
import SafeImage from "./SafeImage";

// Exact GhorerBazar .tp-product-card (300px desktop image split, top-right #ff3f33 badge, lime #bfdb38 Save pill, 40px dual CTAs)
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
                : "hover:ring-2 hover:ring-[#f48721]/80"
            }`
          : ""
      }`}
    >
      {editorInteractive && (
        <span
          className={`absolute top-1.5 left-2 z-30 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold inline-flex items-center gap-1 shadow transition ${
            isEditorSelected
              ? "bg-[#0d99ff] text-white opacity-100"
              : "bg-[#041f1e]/90 text-white opacity-0 group-hover:opacity-100"
          }`}
        >
          <Pencil className="w-2.5 h-2.5" /> {isEditorSelected ? "Editing Product" : "Click to Edit Product"}
        </span>
      )}
      {/* Exact Top-Right Red Flame Badge (border-radius: 2px 8px) */}
      <span className="absolute top-0 right-0 z-10 inline-flex items-center gap-1 bg-[#ff3f33] text-white text-[12px] font-bold px-2.5 py-1 rounded-bl-[8px] rounded-tr-[2px]">
        <Flame className="w-3.5 h-3.5 fill-current" />
        Best Selling
      </span>

      {/* Left 300px Square Image (exact .tp-product-img) */}
      <Link
        href={`/products/${product.slug}`}
        className="block w-full sm:w-[250px] xl:w-[300px] sm:min-w-[250px] xl:min-w-[300px] aspect-square bg-[#f5f5f5] overflow-hidden shrink-0"
      >
        <SafeImage
          src={product.thumbnail}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-[1.06]"
        />
      </Link>

      {/* Right Content */}
      <div className="flex-1 p-3 sm:py-4 sm:pr-4 sm:pl-0 flex flex-col justify-between min-w-0">
        <div>
          <Link
            href={`/products/${product.slug}`}
            className="block text-[15px] sm:text-[20px] font-semibold text-[var(--title-color)] leading-[1.3] line-clamp-2 hover:text-[var(--primary-color)] transition-colors pr-16 sm:pr-0"
          >
            {product.name}
          </Link>

          <div className="mt-2.5 flex items-center gap-2 flex-wrap">
            <span className="text-[16px] sm:text-[18px] font-bold text-[var(--primary-color)]">
              {formatTaka(product.price)}
            </span>
            {hasDiscount ? (
              <span className="text-[14px] sm:text-[18px] font-medium text-[#767a7a] line-through">
                {formatTaka(product.regularPrice!)}
              </span>
            ) : null}
            {saveAmount > 0 ? (
              <span className="bg-[#bfdb38] text-[#222831] text-[11px] sm:text-[12px] font-semibold px-2.5 py-0.5 rounded-full">
                Save {formatTaka(saveAmount)}
              </span>
            ) : null}
          </div>
        </div>

        {/* Exact .tp-product-action 40px dual buttons */}
        <div className="mt-4 sm:mt-7 grid grid-cols-2 gap-2">
          {qtyInCart > 0 ? (
            <div
              className="h-[34px] sm:h-[40px] flex items-center justify-between rounded-[6px] overflow-hidden border bg-white"
              style={{ borderColor: "var(--primary-color)" }}
            >
              <button
                type="button"
                onClick={() => updateCartQty(cartKey, qtyInCart - 1)}
                className="w-[34px] sm:w-[40px] h-full text-white flex items-center justify-center"
                style={{ backgroundColor: "var(--primary-color)" }}
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-bold text-[var(--title-color)]">{qtyInCart}</span>
              <button
                type="button"
                onClick={() => updateCartQty(cartKey, qtyInCart + 1)}
                className="w-[34px] sm:w-[40px] h-full text-white flex items-center justify-center"
                style={{ backgroundColor: "var(--primary-color)" }}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addToCart(product, 1, "0-0")}
              disabled={product.stock <= 0}
              className="h-[34px] sm:h-[40px] px-3 rounded-[6px] text-[12px] sm:text-[14px] font-semibold border transition-colors flex items-center justify-center gap-1.5 bg-[#FFF2EA] hover:bg-[var(--primary-color)] hover:text-white"
              style={{ borderColor: "var(--primary-color)", color: "var(--primary-color)" }}
            >
              <ShoppingCart className="w-4 h-4 hidden sm:inline" />
              <span>{ctaLabel}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleBuyNow}
            disabled={product.stock <= 0}
            className="h-[34px] sm:h-[40px] px-3 rounded-[6px] text-[12px] sm:text-[14px] font-semibold text-white transition-colors flex items-center justify-center gap-1.5 hover:opacity-90"
            style={{ backgroundColor: "var(--primary-color)" }}
          >
            <ShoppingBag className="w-4 h-4 hidden sm:inline" />
            <span>{buyNowLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
