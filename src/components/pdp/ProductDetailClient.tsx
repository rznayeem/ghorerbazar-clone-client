"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PlayCircle } from "lucide-react";
import type { Product, ProductReview, ProductVariant } from "@/types/store";
import { calculateSavings, toEmbedUrl } from "@/lib/formatters";
import { trackEcommerceEvent } from "@/lib/tracking";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/storefront/ProductCard";
import ProductGallery from "./ProductGallery";
import ProductBuyBox from "./ProductBuyBox";
import ProductTabs from "./ProductTabs";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export default function ProductDetailClient({ product: initialProduct, related }: ProductDetailClientProps) {
  const router = useRouter();
  const { addToCart, wishlistIds, toggleWishlist, settings, user, showToast } = useStore();

  const [reviews, setReviews] = useState<ProductReview[]>(initialProduct.reviews || []);
  const [activeImage, setActiveImage] = useState(initialProduct.thumbnail);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    initialProduct.variants?.[0] || null
  );
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"desc" | "specs" | "reviews">("desc");

  useEffect(() => {
    trackEcommerceEvent(
      {
        event: "view_item",
        value: initialProduct.price,
        items: [
          {
            item_id: initialProduct.id,
            item_name: initialProduct.name,
            price: initialProduct.price,
            quantity: 1,
            item_category: initialProduct.category?.name,
          },
        ],
      },
      settings.capiEnabled !== false
    );
  }, [initialProduct.id, initialProduct.name, initialProduct.price, initialProduct.category?.name, settings.capiEnabled]);

  const gallery = [
    initialProduct.thumbnail,
    ...(Array.isArray(initialProduct.gallery) ? initialProduct.gallery : []),
  ].filter((v, i, arr) => Boolean(v) && arr.indexOf(v) === i);

  const effectivePrice = selectedVariant ? selectedVariant.price : initialProduct.price;
  const effectiveRegular = selectedVariant ? selectedVariant.regularPrice : initialProduct.regularPrice;
  const effectiveStock = selectedVariant ? selectedVariant.stock : initialProduct.stock;
  const variantKey = selectedVariant ? `${selectedVariant.colorId}-${selectedVariant.sizeId}` : "0-0";
  const variantLabel = selectedVariant
    ? [selectedVariant.colorName, selectedVariant.sizeName].filter(Boolean).join(" / ") || null
    : null;

  const saveAmount = calculateSavings(effectivePrice, effectiveRegular);
  const isWishlisted = wishlistIds.includes(initialProduct.id);
  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : "5.0";
  const videoEmbed = toEmbedUrl(initialProduct.videoUrl);

  const productForCart: Product = {
    ...initialProduct,
    price: effectivePrice,
    regularPrice: effectiveRegular,
    stock: effectiveStock,
    thumbnail: selectedVariant?.image || initialProduct.thumbnail,
  };

  const handleBuyNow = () => {
    const ok = addToCart(productForCart, qty, variantKey, variantLabel);
    if (ok) router.push("/checkout");
  };

  return (
    <div className="gb-container py-6 space-y-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-[#78716c] flex items-center gap-1.5 flex-wrap">
        <Link href="/" className="hover:text-[var(--primary-color)]">
          Home
        </Link>
        <span>/</span>
        {initialProduct.category ? (
          <>
            <Link
              href={`/collections/${initialProduct.category.slug}`}
              className="hover:text-[var(--primary-color)]"
            >
              {initialProduct.category.name}
            </Link>
            <span>/</span>
          </>
        ) : null}
        <span className="font-semibold text-[#1e1e1e]">{initialProduct.name}</span>
      </nav>

      {/* Main Product Box */}
      <div className="bg-white border border-[#ede2d6] rounded-2xl p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 shadow-xs">
        <ProductGallery
          productName={initialProduct.name}
          images={gallery}
          activeImage={activeImage}
          overrideImage={selectedVariant?.image}
          saveAmount={saveAmount}
          onSelectImage={setActiveImage}
        />

        <ProductBuyBox
          product={initialProduct}
          settings={settings}
          selectedVariant={selectedVariant}
          onSelectVariant={(v) => {
            setSelectedVariant(v);
            if (v.image) setActiveImage(v.image);
          }}
          qty={qty}
          onChangeQty={setQty}
          effectivePrice={effectivePrice}
          effectiveRegular={effectiveRegular}
          effectiveStock={effectiveStock}
          avgRating={avgRating}
          reviewCount={reviews.length}
          isWishlisted={isWishlisted}
          onAddToCart={() => addToCart(productForCart, qty, variantKey, variantLabel)}
          onBuyNow={handleBuyNow}
          onToggleWishlist={() => void toggleWishlist(initialProduct.id)}
          onJumpToReviews={() => {
            setTab("reviews");
            document.getElementById("product-details-tabs")?.scrollIntoView({ behavior: "smooth" });
          }}
        />
      </div>

      {/* Embedded Product Video Showcase */}
      {videoEmbed ? (
        <div className="bg-white border border-[#ede2d6] rounded-2xl p-6 space-y-3 shadow-xs">
          <h2 className="font-display font-bold text-lg text-[#1e1e1e] flex items-center gap-2">
            <PlayCircle className="w-5 h-5 text-[var(--primary-color)]" />
            Product Video Showcase
          </h2>
          <div className="aspect-video max-w-3xl rounded-xl overflow-hidden border border-[#ede2d6] bg-black">
            <iframe
              src={videoEmbed}
              title={initialProduct.name}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </div>
      ) : null}

      {/* Accessible Tabs */}
      <ProductTabs
        product={initialProduct}
        reviews={reviews}
        activeTab={tab}
        onTabChange={setTab}
        user={user}
        onReviewAdded={(rev) => setReviews((prev) => [rev, ...prev])}
        showToast={showToast}
      />

      {/* Related Products */}
      {related.length > 0 ? (
        <section>
          <div className="gb-section-bar">
            <h2 className="gb-section-head text-xl font-bold text-[#1e1e1e]">Related Products</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
