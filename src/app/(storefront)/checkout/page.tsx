"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, CreditCard, Lock, ShieldCheck, Tag, Truck, PackageSearch } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { apiRequest, formatTaka, resolveImageUrl } from "@/lib/api";
import { trackEcommerceEvent } from "@/lib/tracking";
import type { OrderRecord } from "@/types/store";

export default function CheckoutPage() {
  const { cart, cartSubtotal, clearCart, settings, user, showToast, openPayNowModal } = useStore();

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [deliveryZone, setDeliveryZone] = useState<"INSIDE_DHAKA" | "OUTSIDE_DHAKA">("INSIDE_DHAKA");
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "BKASH" | "NAGAD" | "SSLCOMMERZ">("COD");
  const [notes, setNotes] = useState("");
  const [agreed, setAgreed] = useState(true);

  // Coupon & Loyalty Points
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [applyingCoupon, setApplyingCoupon] = useState(false);
  const [useLoyalty, setUseLoyalty] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  // Prefill from logged-in user
  useEffect(() => {
    if (!user) return;
    setCustomerName((v) => v || user.name || "");
    setCustomerPhone((v) => v || user.phone || "");
    setCustomerEmail((v) => v || user.email || "");
    setShippingAddress((v) => v || user.address || "");
  }, [user]);

  // Exact GhorerBazar abandoned checkout capture (gcSetIncompletePhone -> POST /api/incomplete-orders)
  const incompleteTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    const cleanPhone = customerPhone.replace(/\s+/g, "");
    if (cleanPhone.length < 10 || cart.length === 0 || confirmedOrder) return;

    if (incompleteTimerRef.current) clearTimeout(incompleteTimerRef.current);
    incompleteTimerRef.current = setTimeout(() => {
      apiRequest("/api/incomplete-orders", {
        method: "POST",
        body: JSON.stringify({
          phone: cleanPhone,
          customerName: customerName || null,
          shippingAddress: shippingAddress || null,
          deliveryZone,
          cartItems: cart.map((c) => ({
            productId: c.productId,
            name: c.name,
            image: c.image,
            price: c.price,
            quantity: c.quantity,
          })),
          cartTotal: cartSubtotal,
        }),
      }).catch(() => {});
    }, 1500);

    return () => {
      if (incompleteTimerRef.current) clearTimeout(incompleteTimerRef.current);
    };
  }, [customerPhone, customerName, shippingAddress, deliveryZone, cart, cartSubtotal, confirmedOrder]);

  const rawShipping =
    deliveryZone === "INSIDE_DHAKA" ? settings.insideDhakaShipping : settings.outsideDhakaShipping;
  const freeDelivery = settings.freeDeliveryThreshold > 0 && cartSubtotal >= settings.freeDeliveryThreshold;
  const shippingFee = freeDelivery ? 0 : rawShipping;
  const couponDiscount = appliedCoupon?.discount || 0;
  const availablePoints = user?.loyaltyPoints || 0;
  const loyaltyDiscount = useLoyalty ? Math.min(availablePoints, Math.max(0, cartSubtotal - couponDiscount)) : 0;
  const discount = couponDiscount + loyaltyDiscount;
  const grandTotal = Math.max(0, cartSubtotal - discount + shippingFee);

  const handleApplyCoupon = async () => {
    if (!couponInput.trim()) return;
    setApplyingCoupon(true);
    try {
      const res = await apiRequest<{
        success: boolean;
        coupon: { code: string };
        discount: number;
      }>("/api/coupons/validate", {
        method: "POST",
        body: JSON.stringify({ code: couponInput.trim(), subtotal: cartSubtotal }),
      });
      setAppliedCoupon({ code: res.coupon.code, discount: res.discount });
      showToast(`Coupon ${res.coupon.code} applied! Saved ${formatTaka(res.discount)}`, "success");
    } catch (err) {
      setAppliedCoupon(null);
      showToast(err instanceof Error ? err.message : "Invalid coupon", "error");
    } finally {
      setApplyingCoupon(false);
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      showToast("Please accept the Terms & Conditions to proceed.", "warning");
      return;
    }
    if (cart.length === 0) {
      showToast("Your cart is empty.", "warning");
      return;
    }
    setSubmitting(true);
    try {
      const res = await apiRequest<{ success: boolean; order: OrderRecord }>("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          customerName,
          customerPhone,
          customerEmail,
          shippingAddress,
          deliveryZone,
          paymentMethod,
          couponCode: appliedCoupon?.code || null,
          redeemPoints: loyaltyDiscount,
          notes: notes || null,
          items: cart.map((i) => ({
            productId: i.productId,
            variantKey: i.variantKey,
            variantLabel: i.variantLabel || null,
            quantity: i.quantity,
          })),
        }),
      });
      setConfirmedOrder(res.order);
      trackEcommerceEvent(
        {
          event: "purchase",
          transaction_id: res.order.orderNo,
          value: res.order.totalAmount,
          shipping: res.order.shippingFee,
          discount: res.order.discountAmount,
          coupon: res.order.couponCode || undefined,
          items: cart.map((i) => ({
            item_id: i.productId,
            item_name: i.name,
            price: i.price,
            quantity: i.quantity,
          })),
        },
        settings.capiEnabled !== false
      );
      try {
        sessionStorage.setItem("gc_incomplete_suppressed", "1");
        sessionStorage.removeItem("gc_incomplete_phone");
      } catch {}
      clearCart();
      showToast(`Order ${res.order.orderNo} placed successfully!`, "success");
      if (paymentMethod !== "COD") {
        openPayNowModal(res.order.orderNo);
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to place order", "error");
    } finally {
      setSubmitting(false);
    }
  };

  // Order Confirmation Screen
  if (confirmedOrder) {
    return (
      <div className="gb-container py-10 max-w-2xl">
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 text-center shadow-sm space-y-5">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-[#34be82] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-[#222831]">Thank You! Your Order is Confirmed</h1>
            <p className="text-sm text-gray-600 mt-1">
              Order Number: <strong className="text-[var(--primary-color)]">{confirmedOrder.orderNo}</strong>
            </p>
          </div>

          <div className="bg-[#FBF9F5] rounded-xl p-4 text-left border text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-500">Customer:</span>
              <span className="font-bold">{confirmedOrder.customerName} ({confirmedOrder.customerPhone})</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Delivery Address:</span>
              <span className="font-semibold text-right max-w-[60%]">{confirmedOrder.shippingAddress}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Payment Method:</span>
              <span className="font-bold">{confirmedOrder.paymentMethod} ({confirmedOrder.paymentStatus})</span>
            </div>
            <div className="flex justify-between border-t pt-2 text-sm font-extrabold">
              <span>Total Payable:</span>
              <span className="text-[var(--primary-color)]">{formatTaka(confirmedOrder.totalAmount)}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {confirmedOrder.paymentStatus === "UNPAID" ? (
              <button
                type="button"
                onClick={() => openPayNowModal(confirmedOrder.orderNo)}
                className="px-5 py-2.5 rounded-lg bg-[#041f1e] text-white text-sm font-bold inline-flex items-center gap-2 hover:opacity-90"
              >
                <CreditCard className="w-4 h-4 text-[#f48721]" />
                Pay Online Now
              </button>
            ) : null}
            <Link
              href={`/track/order?q=${encodeURIComponent(confirmedOrder.orderNo)}`}
              className="px-5 py-2.5 rounded-lg text-white text-sm font-bold inline-flex items-center gap-2"
              style={{ backgroundColor: "var(--primary-color)" }}
            >
              <PackageSearch className="w-4 h-4" />
              Track Order
            </Link>
            <Link
              href="/"
              className="px-5 py-2.5 rounded-lg border border-gray-300 text-sm font-bold text-gray-700 hover:bg-gray-50"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="gb-container py-16 text-center">
        <img src="/media/ui/empty_cart.png" alt="Empty cart" className="w-36 h-36 mx-auto mb-4" />
        <h1 className="text-2xl font-extrabold text-[#222831]">Your Cart is Empty</h1>
        <p className="text-sm text-gray-500 mt-1">Add pure honey, mustard oil, or dates before checking out.</p>
        <Link
          href="/shop"
          className="inline-block mt-5 px-6 py-3 rounded-lg text-white text-sm font-bold"
          style={{ backgroundColor: "var(--primary-color)" }}
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const paymentOptions: { id: "COD" | "BKASH" | "NAGAD" | "SSLCOMMERZ"; label: string; desc: string; enabled: boolean }[] = [
    { id: "COD", label: "Cash on Delivery (COD)", desc: "Pay in cash upon receiving your parcel", enabled: settings.codEnabled },
    { id: "BKASH", label: "bKash Online Payment", desc: "Fast instant mobile wallet checkout", enabled: settings.bkashEnabled },
    { id: "NAGAD", label: "Nagad Online Payment", desc: "Pay quickly via Nagad wallet", enabled: settings.nagadEnabled },
    { id: "SSLCOMMERZ", label: "SSLCommerz (Cards / Net Banking)", desc: "Visa, Mastercard, Amex & MFS", enabled: settings.sslcommerzEnabled },
  ];

  return (
    <div className="gb-container py-8">
      <h1 className="gb-section-head text-2xl font-extrabold text-[#222831] mb-8">Checkout</h1>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        {/* Left: Shipping & Payment Form */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4 shadow-xs">
            <h2 className="text-base font-extrabold text-[#222831] pb-2 border-b">
              1. Delivery Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Tanvir Ahmed"
                  className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[var(--primary-color)]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Mobile Number *</label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[var(--primary-color)]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Email (Optional)</label>
              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[var(--primary-color)]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Full Delivery Address *</label>
              <textarea
                required
                rows={2}
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                placeholder="House, Road, Block, Area / Thana, District"
                className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[var(--primary-color)]"
              />
            </div>

            {/* Delivery Zone */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2">Delivery Area *</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    id: "INSIDE_DHAKA" as const,
                    title: "Inside Dhaka Metro",
                    fee: settings.insideDhakaShipping,
                    eta: "1–2 business days",
                  },
                  {
                    id: "OUTSIDE_DHAKA" as const,
                    title: "Outside Dhaka (Nationwide)",
                    fee: settings.outsideDhakaShipping,
                    eta: "2–4 business days",
                  },
                ].map((z) => (
                  <label
                    key={z.id}
                    className={`p-3.5 rounded-xl border-2 cursor-pointer flex items-center justify-between transition-all ${
                      deliveryZone === z.id
                        ? "border-[var(--primary-color)] bg-[#FFF2EA]"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="zone"
                        checked={deliveryZone === z.id}
                        onChange={() => setDeliveryZone(z.id)}
                        className="accent-[#f48721]"
                      />
                      <div>
                        <div className="text-xs font-bold text-[#222831]">{z.title}</div>
                        <div className="text-[11px] text-gray-500">{z.eta}</div>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold text-[var(--primary-color)]">
                      {freeDelivery ? "FREE" : formatTaka(z.fee)}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Order Note (Optional)</label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any special delivery instructions..."
                className="w-full border border-gray-300 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:border-[var(--primary-color)]"
              />
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4 shadow-xs">
            <h2 className="text-base font-extrabold text-[#222831] pb-2 border-b">
              2. Payment Method
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {paymentOptions
                .filter((p) => p.enabled)
                .map((opt) => (
                  <label
                    key={opt.id}
                    className={`p-3.5 rounded-xl border-2 cursor-pointer flex items-start gap-2.5 transition-all ${
                      paymentMethod === opt.id
                        ? "border-[var(--primary-color)] bg-[#FFF2EA]"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === opt.id}
                      onChange={() => setPaymentMethod(opt.id)}
                      className="mt-1 accent-[#f48721]"
                    />
                    <div>
                      <div className="text-xs font-bold text-[#222831]">{opt.label}</div>
                      <div className="text-[11px] text-gray-500 mt-0.5">{opt.desc}</div>
                    </div>
                  </label>
                ))}
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-5 sticky top-32 shadow-xs">
            <h2 className="text-base font-extrabold text-[#222831] pb-2 border-b">
              Order Summary ({cart.reduce((s, i) => s + i.quantity, 0)} Items)
            </h2>

            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.key} className="flex items-center gap-3 text-xs">
                  <img
                    src={resolveImageUrl(item.image)}
                    alt={item.name}
                    className="w-12 h-12 rounded-lg object-cover border shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-[#222831] line-clamp-1">{item.name}</div>
                    <div className="text-gray-500">
                      {formatTaka(item.price)} × {item.quantity}
                    </div>
                  </div>
                  <div className="font-extrabold text-[#222831]">
                    {formatTaka(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            {/* Coupon Box */}
            <div className="pt-3 border-t">
              <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5 mb-2">
                <Tag className="w-3.5 h-3.5 text-[var(--primary-color)]" />
                Have a Promo / Coupon Code? (Try <code className="text-[var(--primary-color)]">WELCOME10</code>)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="Enter coupon code"
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-xs uppercase font-bold"
                />
                <button
                  type="button"
                  disabled={applyingCoupon}
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 rounded-lg bg-[#041f1e] text-white text-xs font-bold hover:opacity-90"
                >
                  {applyingCoupon ? "..." : "Apply"}
                </button>
              </div>
              {appliedCoupon ? (
                <div className="mt-2 flex items-center justify-between text-xs text-[#168755] font-bold bg-emerald-50 px-3 py-1.5 rounded">
                  <span>Applied: {appliedCoupon.code} (-{formatTaka(appliedCoupon.discount)})</span>
                  <button type="button" onClick={() => setAppliedCoupon(null)} className="underline text-red-600">
                    Remove
                  </button>
                </div>
              ) : null}

              {availablePoints > 0 ? (
                <label className="mt-3 flex items-center justify-between p-2.5 rounded-xl bg-amber-50 border border-amber-200 cursor-pointer text-xs">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={useLoyalty}
                      onChange={(e) => setUseLoyalty(e.target.checked)}
                      className="accent-[#f48721]"
                    />
                    <span className="font-bold text-amber-900">
                      Redeem {availablePoints} Loyalty Points ({user?.loyaltyTier || "MEMBER"})
                    </span>
                  </div>
                  <span className="font-extrabold text-[#f48721]">-{formatTaka(Math.min(availablePoints, Math.max(0, cartSubtotal - couponDiscount)))}</span>
                </label>
              ) : null}
            </div>

            {/* Totals */}
            <div className="space-y-2 pt-3 border-t text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-bold text-[#222831]">{formatTaka(cartSubtotal)}</span>
              </div>
              {discount > 0 ? (
                <div className="flex justify-between text-[#168755]">
                  <span>Coupon Discount</span>
                  <span className="font-bold">-{formatTaka(discount)}</span>
                </div>
              ) : null}
              <div className="flex justify-between text-gray-600">
                <span className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5" />
                  Delivery Charge
                </span>
                <span className={freeDelivery ? "font-bold text-[#168755]" : "font-bold text-[#222831]"}>
                  {freeDelivery ? "FREE" : formatTaka(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#222831] pt-2 border-t">
                <span>Grand Total</span>
                <span className="text-xl text-[var(--primary-color)]">{formatTaka(grandTotal)}</span>
              </div>
            </div>

            <label className="flex items-start gap-2 text-xs text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 accent-[#f48721]"
              />
              <span>
                I agree to GhorerBazar&apos;s{" "}
                <Link href="/page/terms-conditions-2" className="text-[var(--primary-color)] underline">
                  Terms &amp; Conditions
                </Link>{" "}
                and{" "}
                <Link href="/page/happy-return" className="text-[var(--primary-color)] underline">
                  Happy Return Policy
                </Link>
                .
              </span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-xl text-white font-extrabold text-sm shadow-md hover:opacity-95 disabled:opacity-60 flex items-center justify-center gap-2"
              style={{ backgroundColor: "var(--primary-color)" }}
            >
              <Lock className="w-4 h-4" />
              {submitting ? "Placing Order..." : `Confirm Order (${formatTaka(grandTotal)})`}
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-gray-500">
              <ShieldCheck className="w-4 h-4 text-[#34be82]" />
              <span>100% Secure Checkout • Authentic Products Guaranteed</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
