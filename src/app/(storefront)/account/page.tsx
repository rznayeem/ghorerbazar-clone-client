"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Award, CreditCard, LayoutDashboard, LogOut, Package, RefreshCw, User as UserIcon, Lock } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { apiRequest, formatTaka } from "@/lib/api";
import type { OrderRecord, UserProfile } from "@/types/store";

export default function AccountPage() {
  const router = useRouter();
  const { user, token, setAuthSession, logout, showToast, openPayNowModal, addToCart } = useStore();
  const [tab, setTab] = useState<"orders" | "loyalty" | "profile" | "password">("orders");
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [loyalty, setLoyalty] = useState<{
    points: number;
    tier: string;
    transactions: { id: number; pointsDelta: number; balanceAfter: number; type: string; orderNo?: string | null; note?: string | null; createdAt: string }[];
  }>({ points: 0, tier: "BRONZE", transactions: [] });

  // Profile form
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [saving, setSaving] = useState(false);

  // Password form
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    if (!user || !token) return;
    setName(user.name || "");
    setPhone(user.phone || "");
    setAddress(user.address || "");
    setCity(user.city || "Dhaka");

    setLoadingOrders(true);
    Promise.all([
      apiRequest<{ success: boolean; orders: OrderRecord[] }>("/api/orders/my", { token }),
      apiRequest<{
        success: boolean;
        points: number;
        tier: string;
        transactions: { id: number; pointsDelta: number; balanceAfter: number; type: string; orderNo?: string | null; note?: string | null; createdAt: string }[];
      }>("/api/loyalty/my", { token }),
    ])
      .then(([oRes, lRes]) => {
        setOrders(oRes.orders || []);
        setLoyalty({ points: lRes.points, tier: lRes.tier, transactions: lRes.transactions || [] });
      })
      .catch(() => {})
      .finally(() => setLoadingOrders(false));
  }, [user, token]);

  if (!user || !token) {
    return (
      <div className="gb-container py-16 text-center space-y-4">
        <UserIcon className="w-12 h-12 text-[var(--primary-color)] mx-auto" />
        <h1 className="text-2xl font-extrabold text-[#222831]">Sign in to view your account</h1>
        <Link
          href="/login"
          className="inline-block px-6 py-3 rounded-xl text-white font-bold text-sm"
          style={{ backgroundColor: "var(--primary-color)" }}
        >
          Go to Sign In
        </Link>
      </div>
    );
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await apiRequest<{ success: boolean; user: UserProfile }>("/api/auth/profile", {
        method: "PUT",
        body: JSON.stringify({ name, phone, address, city }),
      });
      setAuthSession(token, res.user);
      showToast("Profile updated!", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Update failed", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiRequest("/api/auth/change-password", {
        method: "PUT",
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      setCurrentPassword("");
      setNewPassword("");
      showToast("Password changed successfully!", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to update password", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="gb-container py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-3 bg-white border border-gray-200 rounded-2xl p-5 h-fit space-y-4">
          <div className="pb-4 border-b">
            <div className="text-base font-extrabold text-[#222831]">{user.name}</div>
            <div className="text-xs text-gray-500">{user.email || user.phone}</div>
            <span className="inline-block mt-1.5 text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#FFF2EA] text-[var(--primary-color)]">
              {user.role}
            </span>
          </div>

          <div className="space-y-1 text-sm font-semibold">
            <button
              type="button"
              onClick={() => setTab("orders")}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg ${
                tab === "orders" ? "bg-[#FFF2EA] text-[var(--primary-color)]" : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Package className="w-4 h-4" /> My Orders ({orders.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("loyalty")}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg ${
                tab === "loyalty" ? "bg-[#FFF2EA] text-[var(--primary-color)]" : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <span className="flex items-center gap-2.5"><Award className="w-4 h-4" /> Loyalty Wallet</span>
              <span className="text-[11px] font-extrabold text-emerald-700">{loyalty.points} pts</span>
            </button>
            <button
              type="button"
              onClick={() => setTab("profile")}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg ${
                tab === "profile" ? "bg-[#FFF2EA] text-[var(--primary-color)]" : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <UserIcon className="w-4 h-4" /> Profile &amp; Address
            </button>
            <button
              type="button"
              onClick={() => setTab("password")}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg ${
                tab === "password" ? "bg-[#FFF2EA] text-[var(--primary-color)]" : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Lock className="w-4 h-4" /> Change Password
            </button>
            {user.role === "ADMIN" || user.role === "STAFF" ? (
              <Link
                href="/admin"
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-[#041f1e] text-white"
              >
                <LayoutDashboard className="w-4 h-4 text-[#f48721]" /> Open Admin Dashboard
              </Link>
            ) : null}
            <button
              type="button"
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-red-600 hover:bg-red-50"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9 bg-white border border-gray-200 rounded-2xl p-6">
          {tab === "orders" ? (
            <div className="space-y-4">
              <h1 className="text-xl font-extrabold text-[#222831]">Order History</h1>
              {loadingOrders ? (
                <p className="text-sm text-gray-500">Loading your orders...</p>
              ) : orders.length === 0 ? (
                <div className="py-10 text-center text-sm text-gray-500">
                  You haven&apos;t placed any orders yet.{" "}
                  <Link href="/shop" className="text-[var(--primary-color)] font-bold underline">
                    Shop Now
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((o) => (
                    <div key={o.id} className="p-4 rounded-xl border border-gray-200 bg-[#FBF9F5] flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="font-extrabold text-sm text-[#222831]">{o.orderNo}</div>
                        <div className="text-xs text-gray-500">
                          {new Date(o.createdAt).toLocaleDateString()} • {o.items.length} item(s) • {o.paymentMethod} ({o.paymentStatus})
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-extrabold text-base text-[var(--primary-color)]">
                          {formatTaka(o.totalAmount)}
                        </span>
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-white border">
                          {o.status}
                        </span>
                        {o.paymentStatus === "UNPAID" && o.status !== "CANCELLED" ? (
                          <button
                            type="button"
                            onClick={() => openPayNowModal(o.orderNo)}
                            className="px-3 py-1.5 rounded-lg bg-[#041f1e] text-white text-xs font-bold inline-flex items-center gap-1"
                          >
                            <CreditCard className="w-3.5 h-3.5 text-[#f48721]" /> Pay
                          </button>
                        ) : null}
                        <button
                          type="button"
                          onClick={() => {
                            o.items.forEach((it) => {
                              if (!it.productId) return;
                              addToCart(
                                {
                                  id: it.productId,
                                  name: it.productName,
                                  slug: "",
                                  categoryId: 1,
                                  price: it.unitPrice,
                                  regularPrice: it.regularPrice,
                                  stock: 50,
                                  maxOrderQty: 20,
                                  thumbnail: it.productImage || "/media/products/vkVdH1767248022.jpg",
                                  isTopSelling: false,
                                  isBestSelling: false,
                                  isNewArrival: false,
                                  isOffered: false,
                                  isOrganicCertified: false,
                                  isFlashSale: false,
                                  isPreOrder: false,
                                  preOrderExclusive: false,
                                  isRecommended: false,
                                  isCombo: false,
                                  isActive: true,
                                  sortOrder: 0,
                                },
                                it.quantity,
                                it.variantKey || "0-0",
                                it.variantLabel
                              );
                            });
                            showToast(`Added ${o.items.length} item(s) from ${o.orderNo} to cart`, "success");
                          }}
                          className="px-2.5 py-1 rounded-lg border text-xs font-bold text-[#222831] hover:border-[#f48721] inline-flex items-center gap-1"
                        >
                          <RefreshCw className="w-3 h-3" /> Reorder
                        </button>
                        <Link
                          href={`/track/order?q=${encodeURIComponent(o.orderNo)}`}
                          className="text-xs font-bold text-[var(--primary-color)] hover:underline"
                        >
                          Track →
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : tab === "loyalty" ? (
            <div className="space-y-5">
              <div className="rounded-2xl bg-[#041f1e] text-white p-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-wider text-teal-200/80 font-bold">GhorerBazar Organic Rewards</div>
                  <div className="text-3xl font-extrabold text-[#f48721] mt-1">{loyalty.points} Points</div>
                  <div className="text-xs text-gray-300 mt-1">Redeemable at Checkout or Flagship POS Counter (1 pt = ৳1)</div>
                </div>
                <span className="px-4 py-2 rounded-xl bg-[#f48721] text-white font-extrabold text-sm inline-flex items-center gap-1.5">
                  <Award className="w-4 h-4" /> {loyalty.tier} TIER
                </span>
              </div>
              <div className="space-y-2">
                <h2 className="font-extrabold text-sm text-[#222831]">Points Activity Ledger</h2>
                {loyalty.transactions.length === 0 ? (
                  <p className="text-xs text-gray-500">Earn 1 loyalty point for every ৳10 spent on delivered &amp; POS orders.</p>
                ) : (
                  loyalty.transactions.map((tx) => (
                    <div key={tx.id} className="p-3 rounded-xl border bg-[#FBF9F5] flex justify-between items-center text-xs">
                      <div>
                        <div className="font-bold text-[#222831]">{tx.note || tx.type}</div>
                        <div className="text-[11px] text-gray-500">{new Date(tx.createdAt).toLocaleString()}</div>
                      </div>
                      <div className="text-right">
                        <div className={`font-extrabold ${tx.pointsDelta >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                          {tx.pointsDelta >= 0 ? `+${tx.pointsDelta}` : tx.pointsDelta} pts
                        </div>
                        <div className="text-[10px] text-gray-400">Bal: {tx.balanceAfter}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : tab === "profile" ? (
            <form onSubmit={handleSaveProfile} className="space-y-4 max-w-lg">
              <h1 className="text-xl font-extrabold text-[#222831]">Profile &amp; Delivery Address</h1>
              <div>
                <label className="block text-xs font-bold mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border rounded-lg px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border rounded-lg px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">City / District</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full border rounded-lg px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Default Shipping Address</label>
                <textarea
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full border rounded-lg px-3.5 py-2.5 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 rounded-lg text-white font-bold text-sm"
                style={{ backgroundColor: "var(--primary-color)" }}
              >
                {saving ? "Saving..." : "Save Profile"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
              <h1 className="text-xl font-extrabold text-[#222831]">Change Password</h1>
              <div>
                <label className="block text-xs font-bold mb-1">Current Password</label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full border rounded-lg px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">New Password (min 6 chars)</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full border rounded-lg px-3.5 py-2.5 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 rounded-lg text-white font-bold text-sm"
                style={{ backgroundColor: "var(--primary-color)" }}
              >
                {saving ? "Updating..." : "Update Password"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
