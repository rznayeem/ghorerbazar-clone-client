"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { CheckCircle2, PhoneCall, ShieldCheck, Star, Truck } from "lucide-react";
import { apiRequest, formatTaka, resolveImageUrl } from "@/lib/api";
import type { OrderRecord, Product } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import SafeImage from "@/components/storefront/SafeImage";

interface CampaignPageData {
  id: number;
  title: string;
  slug: string;
  subtitle?: string | null;
  heroImage?: string | null;
  themeColor: string;
  blocks: { id: string; type: string; heading: string; items: unknown[] }[];
}

export default function CampaignLandingPage() {
  const params = useParams<{ slug: string }>();
  const { settings, showToast } = useStore();
  const [page, setPage] = useState<CampaignPageData | null>(null);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const [variantKey, setVariantKey] = useState("0-0");
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [deliveryZone, setDeliveryZone] = useState<"INSIDE_DHAKA" | "OUTSIDE_DHAKA">("INSIDE_DHAKA");
  const [submitting, setSubmitting] = useState(false);
  const [order, setOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (!params?.slug) return;
    apiRequest<{ success: boolean; page: CampaignPageData; product: Product | null }>(
      `/api/campaigns/${encodeURIComponent(params.slug)}`
    )
      .then((res) => {
        setPage(res.page);
        setProduct(res.product);
        if (res.product?.variants?.[0]) {
          setVariantKey(`${res.product.variants[0].colorId}-${res.product.variants[0].sizeId}`);
        }
      })
      .catch(() => setPage(null))
      .finally(() => setLoading(false));
  }, [params?.slug]);

  if (loading) {
    return <div className="gb-container py-20 text-center text-sm text-gray-500">Loading campaign offer...</div>;
  }

  if (!page) {
    return (
      <div className="gb-container py-20 text-center space-y-4">
        <h1 className="text-2xl font-extrabold text-[#1e1e1e]">Campaign Offer Not Found</h1>
        <Link href="/shop" className="inline-block px-6 py-2.5 rounded-lg bg-[#ff9149] text-white font-bold text-sm">
          Explore Storefront
        </Link>
      </div>
    );
  }

  const activeVariant =
    product?.variants?.find((v) => `${v.colorId}-${v.sizeId}` === variantKey) || null;
  const unitPrice = activeVariant ? activeVariant.price : product?.price || 0;
  const subtotal = unitPrice * quantity;
  const shippingFee =
    settings.freeDeliveryThreshold > 0 && subtotal >= settings.freeDeliveryThreshold
      ? 0
      : deliveryZone === "INSIDE_DHAKA"
        ? settings.insideDhakaShipping
        : settings.outsideDhakaShipping;
  const total = subtotal + shippingFee;

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await apiRequest<{ success: boolean; order: OrderRecord }>(
        `/api/campaigns/${encodeURIComponent(page.slug)}/order`,
        {
          method: "POST",
          body: JSON.stringify({
            customerName,
            customerPhone,
            shippingAddress,
            deliveryZone,
            quantity,
            variantKey,
          }),
        }
      );
      setOrder(res.order);
      showToast(`Order ${res.order.orderNo} confirmed!`, "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Order failed", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pb-16">
      {/* High-Impact Funnel Hero */}
      <section className="py-10 text-white" style={{ backgroundColor: page.themeColor || "#1e1e1e" }}>
        <div className="gb-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-extrabold uppercase">
              <ShieldCheck className="w-4 h-4" /> GhorerBazar Official Direct Offer
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">{page.title}</h1>
            {page.subtitle && <p className="text-sm sm:text-base opacity-90 leading-relaxed">{page.subtitle}</p>}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#direct-checkout"
                className="px-6 py-3 rounded-xl bg-white text-[#1e1e1e] font-extrabold text-sm shadow-lg hover:opacity-95"
              >
                Order Now — Cash on Delivery ↓
              </a>
              <a
                href={`tel:${settings.hotline}`}
                className="px-5 py-3 rounded-xl bg-black/20 text-white font-bold text-sm inline-flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4" /> {settings.hotline}
              </a>
            </div>
          </div>
          {page.heroImage && (
            <div className="lg:col-span-5 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20">
              <img src={resolveImageUrl(page.heroImage)} alt={page.title} className="w-full h-64 object-cover" />
            </div>
          )}
        </div>
      </section>

      {/* Dynamic Campaign Blocks */}
      <div className="gb-container py-10 space-y-8">
        {(page.blocks || []).map((blk) => (
          <div key={blk.id} className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4">
            <h2 className="text-xl font-extrabold text-[#1e1e1e]">{blk.heading}</h2>
            {blk.type === "BENEFITS" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(blk.items as string[]).map((line, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FDF6EE] border">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-[#1e1e1e]">{line}</span>
                  </div>
                ))}
              </div>
            )}
            {blk.type === "TESTIMONIAL_STRIP" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(blk.items as { name: string; city: string; text: string }[]).map((r, i) => (
                  <div key={i} className="p-4 rounded-xl bg-[#FDF6EE] border space-y-2">
                    <div className="flex gap-0.5 text-[#f8b400]">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm text-gray-700">&ldquo;{r.text}&rdquo;</p>
                    <div className="text-xs font-extrabold text-[#1e1e1e]">
                      {r.name} <span className="text-gray-400 font-normal">• {r.city}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Embedded 1-Step COD Direct Checkout */}
        {product && (
          <section id="direct-checkout" className="bg-white border-2 border-[#ff9149] rounded-2xl p-6 sm:p-8 shadow-xl">
            {order ? (
              <div className="text-center py-8 space-y-4">
                <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                <h2 className="text-2xl font-extrabold text-[#1e1e1e]">Order Confirmed — {order.orderNo}!</h2>
                <p className="text-sm text-gray-600">
                  Total Payable on Delivery: <strong className="text-[#ff9149]">{formatTaka(order.totalAmount)}</strong>
                </p>
                <Link
                  href={`/track/order?q=${encodeURIComponent(order.orderNo)}`}
                  className="inline-block px-6 py-3 rounded-xl bg-[#1e1e1e] text-white font-bold text-sm"
                >
                  Track Your Delivery →
                </Link>
              </div>
            ) : (
              <form onSubmit={handleOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex gap-4 items-center p-4 rounded-xl bg-[#FDF6EE] border">
                    <SafeImage src={product.thumbnail} alt={product.name} className="w-24 h-24 rounded-xl object-cover border shrink-0" />
                    <div>
                      <div className="text-base font-extrabold text-[#1e1e1e]">{product.name}</div>
                      <div className="text-xl font-extrabold text-[#ff9149] mt-1">{formatTaka(unitPrice)}</div>
                    </div>
                  </div>

                  {product.variants && product.variants.length > 0 && (
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700">Select Pack Size:</label>
                      <div className="flex flex-wrap gap-2">
                        {product.variants.map((v) => {
                          const vk = `${v.colorId}-${v.sizeId}`;
                          return (
                            <button
                              key={v.id}
                              type="button"
                              onClick={() => setVariantKey(vk)}
                              className={`px-3 py-2 rounded-lg border text-xs font-bold ${
                                variantKey === vk ? "border-[#ff9149] bg-[#FFF4EB] text-[#ff9149]" : "border-gray-200"
                              }`}
                            >
                              {v.sizeName || v.colorName} — {formatTaka(v.price)}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between p-3 rounded-xl border text-xs">
                    <span className="font-bold">Quantity:</span>
                    <div className="flex items-center gap-3">
                      <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="w-7 h-7 rounded border font-bold">-</button>
                      <span className="font-extrabold text-sm">{quantity}</span>
                      <button type="button" onClick={() => setQuantity((q) => Math.min(10, q + 1))} className="w-7 h-7 rounded border font-bold">+</button>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#1e1e1e] text-white space-y-1.5 text-xs">
                    <div className="flex justify-between"><span>Subtotal:</span><span>{formatTaka(subtotal)}</span></div>
                    <div className="flex justify-between"><span>Delivery:</span><span>{shippingFee === 0 ? "FREE" : formatTaka(shippingFee)}</span></div>
                    <div className="flex justify-between text-base font-extrabold border-t border-white/20 pt-2">
                      <span>Total COD Payable:</span>
                      <span className="text-[#ff9149]">{formatTaka(total)}</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <h2 className="text-lg font-extrabold text-[#1e1e1e] flex items-center gap-2">
                    <Truck className="w-5 h-5 text-[#ff9149]" /> Instant 1-Step Order Form (Cash on Delivery)
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input required placeholder="Your Full Name *" value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="border rounded-xl px-3.5 py-2.5 text-sm" />
                    <input required placeholder="Mobile Number (01XXXXXXXXX) *" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} className="border rounded-xl px-3.5 py-2.5 text-sm" />
                  </div>
                  <textarea required rows={2} placeholder="Full Delivery Address (House, Road, Area, District) *" value={shippingAddress} onChange={(e) => setShippingAddress(e.target.value)} className="w-full border rounded-xl px-3.5 py-2.5 text-sm" />
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    {(["INSIDE_DHAKA", "OUTSIDE_DHAKA"] as const).map((z) => (
                      <label key={z} className={`p-3 rounded-xl border-2 cursor-pointer font-bold flex items-center gap-2 ${deliveryZone === z ? "border-[#ff9149] bg-[#FFF4EB]" : "border-gray-200"}`}>
                        <input type="radio" checked={deliveryZone === z} onChange={() => setDeliveryZone(z)} className="accent-[#ff9149]" />
                        {z === "INSIDE_DHAKA" ? `Inside Dhaka (${formatTaka(settings.insideDhakaShipping)})` : `Outside Dhaka (${formatTaka(settings.outsideDhakaShipping)})`}
                      </label>
                    ))}
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-xl bg-[#ff9149] text-white font-extrabold text-sm shadow-lg hover:opacity-95 disabled:opacity-60"
                  >
                    {submitting ? "Confirming Order..." : `Confirm COD Order — ${formatTaka(total)}`}
                  </button>
                </div>
              </form>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
