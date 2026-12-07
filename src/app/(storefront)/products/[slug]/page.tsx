"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  CheckCircle2,
  Heart,
  Minus,
  Package,
  PlayCircle,
  Plus,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Star,
  Truck,
  Phone,
  ZoomIn,
} from "lucide-react";
import type { Product, ProductVariant } from "@/types/store";
import { apiRequest, formatTaka } from "@/lib/api";
import { trackEcommerceEvent } from "@/lib/tracking";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/storefront/ProductCard";
import CountdownTimer from "@/components/storefront/CountdownTimer";
import SafeImage from "@/components/storefront/SafeImage";

function toEmbedUrl(url?: string | null): string | null {
  if (!url) return null;
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  if (url.startsWith("https://")) return url;
  return null;
}

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const slug = decodeURIComponent(params?.slug || "");
  const { addToCart, wishlistIds, toggleWishlist, settings, user, showToast } = useStore();

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState("");
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"desc" | "specs" | "reviews">("desc");

  // Interactive Hover Image Zoom state (mirrors GetCommerce zoomImage)
  const [zoomActive, setZoomActive] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });

  // Review form
  const [revName, setRevName] = useState("");
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState("");
  const [submittingRev, setSubmittingRev] = useState(false);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    apiRequest<{ success: boolean; product: Product; related: Product[] }>(
      `/api/products/${encodeURIComponent(slug)}`
    )
      .then((res) => {
        setProduct(res.product);
        setRelated(res.related || []);
        setActiveImage(res.product.thumbnail);
        setSelectedVariant(res.product.variants?.[0] || null);
        trackEcommerceEvent(
          {
            event: "view_item",
            value: res.product.price,
            items: [
              {
                item_id: res.product.id,
                item_name: res.product.name,
                price: res.product.price,
                quantity: 1,
                item_category: res.product.category?.name,
              },
            ],
          },
          settings.capiEnabled !== false
        );
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [slug, settings.capiEnabled]);

  if (loading) {
    return (
      <div className="gb-container py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white p-6 rounded-2xl border animate-pulse">
          <div className="aspect-square bg-gray-200 rounded-xl" />
          <div className="space-y-4">
            <div className="h-7 bg-gray-200 rounded w-3/4" />
            <div className="h-6 bg-gray-200 rounded w-1/3" />
            <div className="h-24 bg-gray-200 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="gb-container py-16 text-center">
        <h1 className="text-2xl font-bold text-[#222831]">Product Not Found</h1>
        <Link
          href="/shop"
          className="inline-block mt-5 px-6 py-2.5 rounded-lg text-white text-sm font-bold"
          style={{ backgroundColor: "var(--primary-color)" }}
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const gallery = [product.thumbnail, ...(Array.isArray(product.gallery) ? product.gallery : [])].filter(
    (v, i, arr) => v && arr.indexOf(v) === i
  );
  const effectivePrice = selectedVariant ? selectedVariant.price : product.price;
  const effectiveRegular = selectedVariant ? selectedVariant.regularPrice : product.regularPrice;
  const effectiveStock = selectedVariant ? selectedVariant.stock : product.stock;
  const variantKey = selectedVariant ? `${selectedVariant.colorId}-${selectedVariant.sizeId}` : "0-0";
  const variantLabel = selectedVariant
    ? [selectedVariant.colorName, selectedVariant.sizeName].filter(Boolean).join(" / ") || null
    : null;

  const hasDiscount = Boolean(effectiveRegular && effectiveRegular > effectivePrice);
  const saveAmount = hasDiscount ? Math.round(effectiveRegular! - effectivePrice) : 0;
  const isWishlisted = wishlistIds.includes(product.id);
  const reviews = product.reviews || [];
  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : "5.0";
  const videoEmbed = toEmbedUrl(product.videoUrl);

  const productForCart: Product = {
    ...product,
    price: effectivePrice,
    regularPrice: effectiveRegular,
    stock: effectiveStock,
    thumbnail: selectedVariant?.image || product.thumbnail,
  };

  const handleBuyNow = () => {
    const ok = addToCart(productForCart, qty, variantKey, variantLabel);
    if (ok) router.push("/checkout");
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!revComment.trim()) return;
    setSubmittingRev(true);
    try {
      const res = await apiRequest<{ success: boolean; review: NonNullable<Product["reviews"]>[number] }>(
        `/api/products/${product.id}/reviews`,
        {
          method: "POST",
          body: JSON.stringify({
            authorName: user?.name || revName || "Verified Customer",
            rating: revRating,
            comment: revComment,
          }),
        }
      );
      setProduct((prev) => (prev ? { ...prev, reviews: [res.review, ...(prev.reviews || [])] } : prev));
      setRevComment("");
      setRevName("");
      showToast("Thank you for your review!", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to submit review", "error");
    } finally {
      setSubmittingRev(false);
    }
  };

  return (
    <div className="gb-container py-6 space-y-10">
      <div className="text-xs text-gray-500 flex items-center gap-1.5 flex-wrap">
        <Link href="/" className="hover:text-[var(--primary-color)]">Home</Link>
        <span>/</span>
        {product.category ? (
          <>
            <Link href={`/collections/${product.category.slug}`} className="hover:text-[var(--primary-color)]">
              {product.category.name}
            </Link>
            <span>/</span>
          </>
        ) : null}
        <span className="font-semibold text-[#222831]">{product.name}</span>
      </div>

      {/* Main Product Box */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 shadow-xs">
        {/* Left Gallery with Interactive Hover Zoom */}
        <div className="lg:col-span-5 space-y-3">
          <div
            className="aspect-square rounded-xl overflow-hidden bg-[#fafafa] border border-gray-200 relative cursor-zoom-in"
            onMouseEnter={() => setZoomActive(true)}
            onMouseLeave={() => setZoomActive(false)}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 100;
              const y = ((e.clientY - rect.top) / rect.height) * 100;
              setZoomPos({ x, y });
            }}
          >
            <SafeImage
              src={selectedVariant?.image || activeImage || product.thumbnail}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-150"
              style={
                zoomActive
                  ? { transform: "scale(1.85)", transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` }
                  : undefined
              }
            />
            {saveAmount > 0 ? (
              <span className="absolute top-3 left-3 bg-[#bfdb38] text-[#111827] text-xs font-extrabold px-3 py-1 rounded-full shadow">
                Save {formatTaka(saveAmount)}
              </span>
            ) : null}
            <span className="absolute bottom-3 right-3 bg-black/55 text-white text-[10px] font-semibold px-2 py-1 rounded-full inline-flex items-center gap-1">
              <ZoomIn className="w-3 h-3" /> Hover to zoom
            </span>
          </div>
          {gallery.length > 1 ? (
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {gallery.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 shrink-0 ${
                    activeImage === img ? "border-[var(--primary-color)]" : "border-gray-200"
                  }`}
                >
                  <SafeImage src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Right Purchase Controls */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {product.brand ? (
                <Link
                  href={`/brand/${product.brand.slug}`}
                  className="text-xs font-bold text-[var(--primary-color)] bg-[#FFF2EA] px-2.5 py-1 rounded-full"
                >
                  {product.brand.name}
                </Link>
              ) : null}
              {product.isOrganicCertified ? (
                <span className="text-xs font-bold text-[#168755] bg-emerald-50 px-2.5 py-1 rounded-full">
                  Organic Certified
                </span>
              ) : null}
              {product.isCombo ? (
                <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full">
                  Combo Bundle
                </span>
              ) : null}
              {product.preOrderExclusive ? (
                <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full">
                  Pre-Order Exclusive
                </span>
              ) : null}
              {(selectedVariant?.sku || product.sku) ? (
                <span className="text-xs text-gray-400">SKU: {selectedVariant?.sku || product.sku}</span>
              ) : null}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#222831] leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 text-xs">
              <div className="flex items-center gap-1 text-[#f8b400] font-bold">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-[#222831]">{avgRating}</span>
              </div>
              <span className="text-gray-400">|</span>
              <button type="button" onClick={() => setTab("reviews")} className="text-gray-600 hover:underline">
                {reviews.length} Customer Reviews
              </button>
              <span className="text-gray-400">|</span>
              <span className={effectiveStock > 0 ? "text-[#168755] font-bold" : "text-red-600 font-bold"}>
                {effectiveStock > 0 ? `In Stock (${effectiveStock} available)` : "Out of Stock"}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#FBF9F5] border border-gray-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-[var(--primary-color)]">
                  {formatTaka(effectivePrice)}
                </span>
                {hasDiscount ? (
                  <span className="text-lg text-gray-400 line-through">
                    {formatTaka(effectiveRegular!)}
                  </span>
                ) : null}
              </div>
              {product.isFlashSale ? <CountdownTimer endsAt={product.flashSaleEndsAt} compact /> : null}
            </div>

            {product.shortDesc ? (
              <p className="text-sm text-gray-600 leading-relaxed">{product.shortDesc}</p>
            ) : null}

            {/* Combo Bundle Components Breakdown */}
            {product.comboComponents && product.comboComponents.length > 0 ? (
              <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-2">
                <div className="text-xs font-extrabold text-[#041f1e] flex items-center gap-1.5">
                  <Package className="w-4 h-4 text-[#168755]" />
                  What&apos;s Included in This Combo Bundle
                </div>
                <div className="space-y-1.5">
                  {product.comboComponents.map((cc) => (
                    <Link
                      key={cc.id}
                      href={`/products/${cc.componentProduct.slug}`}
                      className="flex items-center justify-between text-xs bg-white p-2 rounded-lg border hover:border-[var(--primary-color)]"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <SafeImage
                          src={cc.componentProduct.thumbnail}
                          alt=""
                          className="w-8 h-8 rounded object-cover border shrink-0"
                        />
                        <span className="font-semibold text-[#222831] truncate">{cc.componentProduct.name}</span>
                      </div>
                      <span className="font-extrabold text-[#168755] shrink-0">
                        Qty ×{cc.quantity} (Reg. {formatTaka(cc.componentProduct.price * cc.quantity)})
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Variant Matrix Picker with Color Swatches */}
            {product.variants && product.variants.length > 0 ? (
              <div>
                <div className="text-xs font-bold uppercase text-gray-500 mb-2">Select Pack / Variant</div>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => {
                    const label = [v.sizeName, v.colorName].filter(Boolean).join(" • ") || `Option #${v.id}`;
                    const active = selectedVariant?.id === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariant(v)}
                        className={`px-3.5 py-2 rounded-lg border-2 text-xs font-bold transition-all inline-flex items-center gap-2 ${
                          active
                            ? "border-[var(--primary-color)] bg-[#FFF2EA] text-[var(--primary-color)]"
                            : "border-gray-200 hover:border-gray-400 text-[#222831]"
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
              <div className="flex items-center border-2 border-gray-300 rounded-lg bg-white h-12">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3.5 h-full text-gray-600 hover:text-[var(--primary-color)]"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-extrabold text-sm">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(product.maxOrderQty || 20, effectiveStock, q + 1))}
                  className="px-3.5 h-full text-gray-600 hover:text-[var(--primary-color)]"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={effectiveStock <= 0}
                onClick={() => addToCart(productForCart, qty, variantKey, variantLabel)}
                className="flex-1 min-w-[150px] h-12 px-5 rounded-lg border-2 font-bold text-sm flex items-center justify-center gap-2 transition-colors hover:bg-[#FFF2EA] disabled:opacity-50"
                style={{ borderColor: "var(--primary-color)", color: "var(--primary-color)" }}
              >
                <ShoppingCart className="w-4 h-4" />
                Add To Cart
              </button>

              <button
                type="button"
                disabled={effectiveStock <= 0}
                onClick={handleBuyNow}
                className="flex-1 min-w-[150px] h-12 px-5 rounded-lg text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm hover:opacity-95 disabled:opacity-50"
                style={{ backgroundColor: "var(--primary-color)" }}
              >
                <ShoppingBag className="w-4 h-4" />
                Buy Now
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`h-12 w-12 rounded-lg border-2 flex items-center justify-center transition-colors ${
                  isWishlisted
                    ? "border-[#ff3f33] bg-[#ff3f33] text-white"
                    : "border-gray-300 text-gray-600 hover:border-[var(--primary-color)]"
                }`}
                aria-label="Save to wishlist"
              >
                <Heart className="w-5 h-5" fill={isWishlisted ? "currentColor" : "none"} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-100 text-xs">
            <div className="flex items-center gap-2 text-gray-700">
              <Truck className="w-4 h-4 text-[var(--primary-color)] shrink-0" />
              <span>Inside Dhaka ৳{settings.insideDhakaShipping} / Outside ৳{settings.outsideDhakaShipping}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <ShieldCheck className="w-4 h-4 text-[#34be82] shrink-0" />
              <span>100% Authentic &amp; Safe Food</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Phone className="w-4 h-4 text-[var(--primary-color)] shrink-0" />
              <span>Hotline: {settings.hotline}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Embedded Product Video Player (mirrors GetCommerce PDP iframe support) */}
      {videoEmbed ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-3">
          <h2 className="font-extrabold text-base text-[#222831] flex items-center gap-2">
            <PlayCircle className="w-5 h-5 text-[var(--primary-color)]" />
            Product Video Showcase
          </h2>
          <div className="aspect-video max-w-3xl rounded-xl overflow-hidden border bg-black">
            <iframe
              src={videoEmbed}
              title={product.name}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </div>
      ) : null}

      {/* Tabs */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
        <div className="flex border-b border-gray-200 bg-[#FBF9F5] overflow-x-auto">
          {[
            { id: "desc", label: "Description" },
            { id: "specs", label: "Specifications" },
            { id: "reviews", label: `Customer Reviews (${reviews.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as "desc" | "specs" | "reviews")}
              className={`px-6 py-3.5 text-sm font-bold whitespace-nowrap border-b-2 transition-colors ${
                tab === t.id
                  ? "border-[var(--primary-color)] text-[var(--primary-color)] bg-white"
                  : "border-transparent text-gray-600 hover:text-[#222831]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {tab === "desc" ? (
            <div
              className="gb-rich-html text-sm text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{
                __html:
                  product.description ||
                  `<p>${product.shortDesc || "Pure, lab-verified natural food directly sourced by GhorerBazar."}</p>`,
              }}
            />
          ) : tab === "specs" ? (
            Array.isArray(product.specs) && product.specs.length > 0 ? (
              <div className="divide-y border rounded-lg overflow-hidden max-w-2xl">
                {product.specs.map((row, idx) => (
                  <div key={idx} className="grid grid-cols-3 text-sm">
                    <div className="bg-[#FBF9F5] px-4 py-2.5 font-bold text-[#222831]">{row.label}</div>
                    <div className="col-span-2 px-4 py-2.5 text-gray-700">{row.value}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="divide-y border rounded-lg overflow-hidden max-w-2xl text-sm">
                <div className="grid grid-cols-3">
                  <div className="bg-[#FBF9F5] px-4 py-2.5 font-bold">Brand</div>
                  <div className="col-span-2 px-4 py-2.5">{product.brand?.name || "GhorerBazar"}</div>
                </div>
                <div className="grid grid-cols-3">
                  <div className="bg-[#FBF9F5] px-4 py-2.5 font-bold">Category</div>
                  <div className="col-span-2 px-4 py-2.5">{product.category?.name || "Groceries"}</div>
                </div>
              </div>
            )
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-4">
                {reviews.length === 0 ? (
                  <p className="text-sm text-gray-500">No reviews yet. Be the first to review this product!</p>
                ) : (
                  reviews.map((r) => (
                    <div key={r.id} className="p-4 rounded-xl bg-[#FBF9F5] border border-gray-200/80">
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-[#222831]">{r.authorName}</span>
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#34be82]" />
                        </div>
                        <span className="text-[11px] text-gray-400">
                          {new Date(r.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex text-[#f8b400] mb-2">
                        {Array.from({ length: r.rating }).map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                      <p className="text-xs text-gray-700 leading-relaxed">{r.comment}</p>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleSubmitReview} className="lg:col-span-5 bg-[#FBF9F5] p-5 rounded-xl border space-y-3 h-fit">
                <h3 className="font-bold text-sm text-[#222831]">Write a Customer Review</h3>
                {!user ? (
                  <input
                    type="text"
                    required
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white"
                  />
                ) : null}
                <div>
                  <label className="text-xs font-semibold text-gray-600 block mb-1">Rating</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} type="button" onClick={() => setRevRating(n)} className="p-1 text-[#f8b400]">
                        <Star className="w-5 h-5" fill={n <= revRating ? "currentColor" : "none"} />
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  required
                  rows={3}
                  value={revComment}
                  onChange={(e) => setRevComment(e.target.value)}
                  placeholder="Share your experience with quality, taste, and packaging..."
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white"
                />
                <button
                  type="submit"
                  disabled={submittingRev}
                  className="w-full py-2.5 rounded-lg text-white text-sm font-bold hover:opacity-95 disabled:opacity-50"
                  style={{ backgroundColor: "var(--primary-color)" }}
                >
                  {submittingRev ? "Submitting..." : "Submit Review"}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 ? (
        <section>
          <div className="gb-section-bar">
            <h2 className="gb-section-head text-xl font-extrabold text-[#222831]">Related Products</h2>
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
