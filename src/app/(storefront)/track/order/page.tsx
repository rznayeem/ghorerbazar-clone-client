"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, CreditCard, Package, Search, Truck } from "lucide-react";
import { apiRequest, formatTaka, resolveImageUrl } from "@/lib/api";
import type { OrderRecord } from "@/types/store";
import { useStore } from "@/context/StoreContext";

const STEPS = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED"];

function TrackOrderInner() {
  const sp = useSearchParams();
  const initialQ = sp.get("q") || "";
  const { openPayNowModal, showToast } = useStore();

  const [q, setQ] = useState(initialQ);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const runSearch = async (query: string) => {
    if (!query.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const res = await apiRequest<{ success: boolean; orders: OrderRecord[] }>(
        `/api/orders/track?q=${encodeURIComponent(query.trim())}`
      );
      setOrders(res.orders || []);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Tracking failed", "error");
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialQ) runSearch(initialQ);
  }, [initialQ]);

  return (
    <div className="gb-container py-8 max-w-4xl space-y-6">
      <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 text-center shadow-xs">
        <Package className="w-10 h-10 text-[var(--primary-color)] mx-auto mb-3" />
        <h1 className="text-2xl font-extrabold text-[#222831]">Track Your Order</h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Enter your GhorerBazar Order Number (e.g. <code className="font-bold">GB-2026-1001</code>) or phone number.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runSearch(q);
          }}
          className="mt-5 flex flex-col sm:flex-row gap-2.5 max-w-lg mx-auto"
        >
          <input
            type="text"
            required
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Order No or 01XXXXXXXXX"
            className="flex-1 border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--primary-color)]"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 rounded-xl text-white font-bold text-sm inline-flex items-center justify-center gap-2 hover:opacity-95"
            style={{ backgroundColor: "var(--primary-color)" }}
          >
            <Search className="w-4 h-4" />
            {loading ? "Searching..." : "Track Order"}
          </button>
        </form>
      </div>

      {searched && !loading && orders.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center">
          <p className="font-bold text-gray-700">No orders found for &ldquo;{q}&rdquo;</p>
          <p className="text-xs text-gray-500 mt-1">Double-check the Order Number or phone number used at checkout.</p>
        </div>
      ) : null}

      {orders.map((order) => {
        const currentStepIdx = STEPS.indexOf(order.status);
        const cancelled = order.status === "CANCELLED" || order.status === "RETURNED";

        return (
          <div key={order.id} className="bg-white border border-gray-200 rounded-2xl p-6 space-y-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b">
              <div>
                <div className="text-lg font-extrabold text-[#222831]">{order.orderNo}</div>
                <div className="text-xs text-gray-500">
                  Placed on {new Date(order.createdAt).toLocaleString()} • {order.customerName} ({order.customerPhone})
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                    cancelled
                      ? "bg-red-100 text-red-700"
                      : order.status === "DELIVERED"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-orange-100 text-orange-700"
                  }`}
                >
                  {order.status}
                </span>
                {order.paymentStatus === "UNPAID" && !cancelled ? (
                  <button
                    type="button"
                    onClick={() => openPayNowModal(order.orderNo)}
                    className="px-3.5 py-1.5 rounded-lg bg-[#041f1e] text-white text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <CreditCard className="w-3.5 h-3.5 text-[#f48721]" />
                    Pay Now
                  </button>
                ) : null}
              </div>
            </div>

            {/* Visual Stepper */}
            {!cancelled ? (
              <div className="grid grid-cols-5 gap-2">
                {STEPS.map((st, idx) => {
                  const done = idx <= currentStepIdx;
                  return (
                    <div key={st} className="flex flex-col items-center text-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-1.5 ${
                          done ? "bg-[#34be82] text-white" : "bg-gray-200 text-gray-500"
                        }`}
                      >
                        {done ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                      </div>
                      <span className={`text-[10px] sm:text-xs font-bold ${done ? "text-[#222831]" : "text-gray-400"}`}>
                        {st}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : null}

            {/* Items & Totals */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase text-gray-500">Order Items</h3>
                {order.items.map((it) => (
                  <div key={it.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-[#FBF9F5] border text-xs">
                    <img
                      src={resolveImageUrl(it.productImage)}
                      alt={it.productName}
                      className="w-11 h-11 rounded object-cover border shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-[#222831] truncate">{it.productName}</div>
                      <div className="text-gray-500">
                        {formatTaka(it.unitPrice)} × {it.quantity}
                      </div>
                    </div>
                    <div className="font-extrabold">{formatTaka(it.lineTotal)}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#FBF9F5] border text-xs space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-[#222831] mb-1">
                    <Truck className="w-4 h-4 text-[var(--primary-color)]" />
                    Shipping &amp; Payment
                  </div>
                  <div>{order.shippingAddress}</div>
                  <div>
                    Payment: <strong>{order.paymentMethod}</strong> ({order.paymentStatus})
                  </div>
                  <div className="pt-2 border-t flex justify-between text-sm font-extrabold">
                    <span>Total Amount</span>
                    <span className="text-[var(--primary-color)]">{formatTaka(order.totalAmount)}</span>
                  </div>
                </div>

                {Array.isArray(order.trackingHistory) && order.trackingHistory.length > 0 ? (
                  <div>
                    <h3 className="text-xs font-bold uppercase text-gray-500 mb-2">Timeline</h3>
                    <div className="space-y-2 border-l-2 border-orange-200 pl-3 text-xs">
                      {order.trackingHistory.map((h, i) => (
                        <div key={i}>
                          <div className="font-bold text-[#222831]">{h.status}</div>
                          <div className="text-gray-600">{h.note}</div>
                          <div className="text-[10px] text-gray-400">
                            {new Date(h.timestamp).toLocaleString()}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="gb-container py-12 text-center text-sm">Loading tracker...</div>}>
      <TrackOrderInner />
    </Suspense>
  );
}
