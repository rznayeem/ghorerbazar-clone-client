"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUp,
  CheckCircle2,
  ChevronRight,
  Copy,
  CreditCard,
  Gift,
  Home,
  LayoutGrid,
  Phone,
  Search,
  ShieldAlert,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { apiRequest, formatTaka, resolveImageUrl } from "@/lib/api";
import type { WebPopup } from "@/types/store";

interface PaymentGatewayOption {
  id: "BKASH" | "NAGAD" | "SSLCOMMERZ";
  name: string;
  description: string;
  color: string;
}

export default function StorefrontOverlays() {
  const router = useRouter();
  const {
    bootstrap,
    settings,
    cartCount,
    cartSubtotal,
    setCartOpen,
    mobileMenuOpen,
    setMobileMenuOpen,
    mobileSearchOpen,
    setMobileSearchOpen,
    payNowOrderNo,
    closePayNowModal,
    toasts,
    showToast,
  } = useStore();

  const [mobileQuery, setMobileQuery] = useState("");
  const [showTop, setShowTop] = useState(false);
  const [activePopup, setActivePopup] = useState<WebPopup | null>(null);
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const [expandedCat, setExpandedCat] = useState<number | null>(null);

  // Signup Campaign Coupon Popup (mirrors .signup-campaign-popup)
  const [signupPopupOpen, setSignupPopupOpen] = useState(false);
  // Age Verification Gate Modal (mirrors .age-verification-modal)
  const [ageGateOpen, setAgeGateOpen] = useState(false);

  // Pay Now Modal state
  const [payLoading, setPayLoading] = useState(false);
  const [paySubmitting, setPaySubmitting] = useState(false);
  const [payAmount, setPayAmount] = useState(0);
  const [payGateways, setPayGateways] = useState<PaymentGatewayOption[]>([]);
  const [selectedGateway, setSelectedGateway] = useState<"BKASH" | "NAGAD" | "SSLCOMMERZ">("BKASH");
  const [paySuccessRef, setPaySuccessRef] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Age Verification Gate
  useEffect(() => {
    if (!settings.ageVerificationEnabled) {
      setAgeGateOpen(false);
      return;
    }
    if (localStorage.getItem("adiswad_age_verified") !== "1" && localStorage.getItem("gb_age_verified") !== "1") {
      setAgeGateOpen(true);
    }
  }, [settings.ageVerificationEnabled]);

  // Signup Campaign Coupon Popup
  useEffect(() => {
    if (!settings.signupPopupEnabled) return;
    if (localStorage.getItem("adiswad_signup_popup_dismissed") === "1" || localStorage.getItem("gb_signup_popup_dismissed") === "1") return;
    const t = setTimeout(() => setSignupPopupOpen(true), 5000);
    return () => clearTimeout(t);
  }, [settings.signupPopupEnabled]);

  // Dynamic Web Popup Renderer (styles 1/2/3 + _forever + cooldown)
  useEffect(() => {
    const popups = bootstrap?.popups || [];
    if (!popups.length) return;
    const candidate = popups[0];
    const baseKey = `gc_popup_seen_${candidate.id}`;
    const foreverKey = `${baseKey}_forever`;
    if (localStorage.getItem(foreverKey) === "1") return;

    const firstOnly = candidate.first_time_only ?? candidate.firstTimeOnly ?? false;
    const lastSeen = localStorage.getItem(baseKey);
    const cooldownMins = candidate.session_time ?? candidate.sessionTime ?? 60;

    if (lastSeen) {
      if (firstOnly) return;
      if ((Date.now() - Number(lastSeen)) / 60000 < cooldownMins) return;
    }

    const timer = setTimeout(() => {
      setActivePopup(candidate);
      if (firstOnly) localStorage.setItem(foreverKey, "1");
    }, 3000);
    return () => clearTimeout(timer);
  }, [bootstrap?.popups]);

  const closeActivePopup = () => {
    if (activePopup) {
      const baseKey = `gc_popup_seen_${activePopup.id}`;
      if (dontShowAgain || activePopup.first_time_only || activePopup.firstTimeOnly) {
        localStorage.setItem(`${baseKey}_forever`, "1");
      } else {
        localStorage.setItem(baseKey, String(Date.now()));
      }
    }
    setActivePopup(null);
    setDontShowAgain(false);
  };

  useEffect(() => {
    if (!payNowOrderNo) {
      setPaySuccessRef(null);
      return;
    }
    setPayLoading(true);
    apiRequest<{ success: boolean; totalAmount: number; gateways: PaymentGatewayOption[] }>(
      `/api/orders/${encodeURIComponent(payNowOrderNo)}/payment-options`
    )
      .then((res) => {
        setPayAmount(res.totalAmount);
        setPayGateways(res.gateways || []);
        if (res.gateways?.[0]) setSelectedGateway(res.gateways[0].id);
      })
      .catch((err) => {
        showToast(err instanceof Error ? err.message : "Could not load payment options", "error");
        closePayNowModal();
      })
      .finally(() => setPayLoading(false));
  }, [payNowOrderNo, closePayNowModal, showToast]);

  const handleConfirmPayNow = async () => {
    if (!payNowOrderNo) return;
    setPaySubmitting(true);
    try {
      const res = await apiRequest<{
        success: boolean;
        redirectUrl?: string;
        paymentRef: string;
        message: string;
      }>(`/api/orders/${encodeURIComponent(payNowOrderNo)}/pay-now`, {
        method: "POST",
        body: JSON.stringify({ gateway: selectedGateway }),
      });
      if (res.redirectUrl) {
        window.location.href = res.redirectUrl;
        return;
      }
      setPaySuccessRef(res.paymentRef);
      showToast(res.message, "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Payment failed", "error");
    } finally {
      setPaySubmitting(false);
    }
  };

  const navCategories = bootstrap?.navCategories || [];
  const popupStyle = activePopup ? activePopup.popup_style ?? activePopup.popupStyle ?? 1 : 1;

  return (
    <>
      {/* 1. Mobile Category Accordion Drawer */}
      {mobileMenuOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
          <aside className="relative w-[300px] max-w-[85vw] bg-white h-full z-10 flex flex-col shadow-2xl">
            <div className="px-4 py-4 bg-[#1e1e1e] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img src="/media/ui/avatar.png" alt="" className="w-8 h-8 rounded-full bg-white p-0.5" />
                <div>
                  <div className="text-xs text-orange-200">Welcome to Adi Swad!</div>
                  <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="text-xs font-bold underline">
                    Sign In / Register
                  </Link>
                </div>
              </div>
              <button type="button" onClick={() => setMobileMenuOpen(false)} className="p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
              {navCategories.map((cat) => {
                const hasChildren = cat.children && cat.children.length > 0;
                const open = expandedCat === cat.id;
                return (
                  <div key={cat.id}>
                    <div className="flex items-center justify-between px-4 py-3">
                      <Link
                        href={`/collections/${cat.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-sm font-semibold text-[#1e1e1e] flex-1"
                      >
                        {cat.name}
                      </Link>
                      {hasChildren ? (
                        <button type="button" onClick={() => setExpandedCat(open ? null : cat.id)} className="p-1 text-gray-500">
                          <ChevronRight className={`w-4 h-4 transition-transform ${open ? "rotate-90" : ""}`} />
                        </button>
                      ) : null}
                    </div>
                    {hasChildren && open ? (
                      <div className="bg-[#FDF6EE] pb-2">
                        {cat.children!.map((sub) => (
                          <Link
                            key={sub.id}
                            href={`/collections/${sub.slug}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block pl-8 pr-4 py-2 text-xs text-gray-700 hover:text-[var(--primary-color)]"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}
              <div className="p-4 space-y-2 text-xs font-semibold">
                <Link href="/offered/product" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[#ff3f33]">
                  Flash Sale &amp; Offers
                </Link>
                <Link href="/track/order" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-gray-700">
                  Track Your Order
                </Link>
                <Link href="/admin" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[var(--primary-color)] font-bold">
                  Admin Dashboard
                </Link>
              </div>
            </div>
          </aside>
        </div>
      ) : null}

      {/* 2. Mobile Slide-Down Search Modal */}
      {mobileSearchOpen ? (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center pt-16 px-4 md:hidden">
          <div className="bg-white w-full max-w-md rounded-xl p-4 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <span className="font-bold text-sm">Search Products</span>
              <button type="button" onClick={() => setMobileSearchOpen(false)}>
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!mobileQuery.trim()) return;
                setMobileSearchOpen(false);
                router.push(`/search/product?keyword=${encodeURIComponent(mobileQuery.trim())}`);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                autoFocus
                value={mobileQuery}
                onChange={(e) => setMobileQuery(e.target.value)}
                placeholder="Search in..."
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[var(--primary-color)]"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg text-white text-sm font-bold"
                style={{ backgroundColor: "var(--primary-color)" }}
              >
                Go
              </button>
            </form>
          </div>
        </div>
      ) : null}

      {/* 3. Signature Adi Swad Dark Obsidian Mobile Bottom Nav */}
      <nav className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-[#1e1e1e] text-[#fdf6ee] border-t border-white/10 shadow-[0_-6px_24px_rgba(0,0,0,0.2)]">
        <div className="grid grid-cols-5 h-16 text-[10.5px] font-semibold">
          <Link href="/" className="flex flex-col items-center justify-center gap-0.5 hover:text-[#ff9149]">
            <Home className="w-5 h-5" />
            <span>Home</span>
          </Link>
          <button type="button" onClick={() => setMobileMenuOpen(true)} className="flex flex-col items-center justify-center gap-0.5 hover:text-[#ff9149]">
            <LayoutGrid className="w-5 h-5" />
            <span>Menu</span>
          </button>
          <button type="button" onClick={() => setCartOpen(true)} className="flex flex-col items-center justify-center gap-0.5">
            <span className="px-3 py-1 rounded-full bg-[#ff9149] text-[#1e1e1e] flex items-center gap-1 font-extrabold shadow">
              <ShoppingCart className="w-4 h-4" /> {cartCount}
            </span>
            <span className="text-[10px] text-[#ff9149]">Cart</span>
          </button>
          <button type="button" onClick={() => setMobileSearchOpen(true)} className="flex flex-col items-center justify-center gap-0.5 hover:text-[#ff9149]">
            <Search className="w-5 h-5" />
            <span>Search</span>
          </button>
          <Link href="/account" className="flex flex-col items-center justify-center gap-0.5 hover:text-[#ff9149]">
            <User className="w-5 h-5" />
            <span>Account</span>
          </Link>
        </div>
      </nav>

      {/* 4. Floating Desktop Cart Pill */}
      <button
        type="button"
        onClick={() => setCartOpen(true)}
        className="hidden lg:flex fixed right-0 top-1/2 -translate-y-1/2 z-30 flex-col items-center rounded-l-2xl overflow-hidden shadow-2xl border border-r-0 border-[#ff9149]/40 transition-transform hover:scale-105"
      >
        <div className="px-3.5 py-2.5 bg-[#1e1e1e] text-white flex flex-col items-center min-w-[82px]">
          <ShoppingCart className="w-5 h-5 text-[#ff9149] mb-0.5" />
          <span className="text-[11px] font-bold">{cartCount} Items</span>
        </div>
        <div
          className="text-[#1e1e1e] text-[11.5px] font-extrabold px-2.5 py-1.5 w-full text-center"
          style={{ backgroundColor: "var(--primary-color)" }}
        >
          {formatTaka(cartSubtotal)}
        </div>
      </button>

      {/* 5. Floating Support Dock */}
      <div className="fixed right-4 bottom-20 lg:bottom-6 z-30 flex flex-col items-end gap-2.5">
        {showTop ? (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="w-10 h-10 rounded-full text-white shadow-lg flex items-center justify-center hover:opacity-90"
            style={{ backgroundColor: "var(--primary-color)" }}
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        ) : null}
        {settings.hotline ? (
          <a
            href={`tel:${settings.hotline}`}
            title={`Call ${settings.hotline}`}
            className="w-11 h-11 rounded-full bg-[#03E78B] shadow-lg flex items-center justify-center text-white hover:scale-105 transition-transform"
          >
            <Phone className="w-5 h-5" />
          </a>
        ) : null}
        {settings.whatsapp ? (
          <a
            href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`}
            target="_blank"
            rel="noreferrer"
            title="Chat on WhatsApp"
            className="w-12 h-12 rounded-full bg-[#49E670] shadow-lg flex items-center justify-center hover:scale-105 transition-transform p-2.5"
          >
            <img src="/media/ui/whatsapp.svg" alt="WhatsApp" className="w-full h-full object-contain" />
          </a>
        ) : null}
      </div>

      {/* 6. Dynamic Web Popup Renderer (Styles 1=Modal, 2=Flyout, 3=Fullscreen + Don't Show Again) */}
      {activePopup ? (
        popupStyle === 2 ? (
          <div className="fixed bottom-20 lg:bottom-6 left-4 z-40 w-[310px] bg-white rounded-xl shadow-2xl border overflow-hidden">
            <button
              type="button"
              onClick={closeActivePopup}
              className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
            <Link href={activePopup.link || "/offered/product"} onClick={closeActivePopup}>
              <img src={resolveImageUrl(activePopup.image)} alt={activePopup.name} className="w-full h-auto object-cover" />
            </Link>
            <div className="p-2.5 flex items-center justify-between bg-[#FDF6EE] text-xs">
              <label className="inline-flex items-center gap-1.5 text-gray-600 cursor-pointer">
                <input type="checkbox" checked={dontShowAgain} onChange={(e) => setDontShowAgain(e.target.checked)} />
                Don&apos;t show again
              </label>
              <Link href={activePopup.link || "/offered/product"} onClick={closeActivePopup} className="font-bold text-[var(--primary-color)]">
                Shop Now →
              </Link>
            </div>
          </div>
        ) : (
          <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
            <div
              className={`relative bg-white rounded-2xl overflow-hidden shadow-2xl ${
                popupStyle === 3 ? "max-w-3xl w-full" : "max-w-lg w-full"
              }`}
            >
              <button
                type="button"
                onClick={closeActivePopup}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-black z-10"
              >
                <X className="w-4 h-4" />
              </button>
              <Link href={activePopup.link || "/offered/product"} onClick={closeActivePopup}>
                <img src={resolveImageUrl(activePopup.image)} alt={activePopup.name} className="w-full h-auto object-cover" />
              </Link>
              <div className="px-4 py-3 flex items-center justify-between bg-[#FDF6EE] text-xs">
                <label className="inline-flex items-center gap-1.5 text-gray-600 cursor-pointer">
                  <input type="checkbox" checked={dontShowAgain} onChange={(e) => setDontShowAgain(e.target.checked)} />
                  Don&apos;t show again
                </label>
                <Link
                  href={activePopup.link || "/offered/product"}
                  onClick={closeActivePopup}
                  className="px-4 py-1.5 rounded-lg text-white font-bold"
                  style={{ backgroundColor: "var(--primary-color)" }}
                >
                  Shop Now
                </Link>
              </div>
            </div>
          </div>
        )
      ) : null}

      {/* 7. Signup Campaign Coupon Popup (.signup-campaign-popup — live wired to Admin Settings!) */}
      {signupPopupOpen ? (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl relative">
            <button
              type="button"
              onClick={() => {
                localStorage.setItem("adiswad_signup_popup_dismissed", "1");
                setSignupPopupOpen(false);
              }}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="p-6 text-center text-white" style={{ backgroundColor: "var(--secondary-color)" }}>
              <Gift className="w-10 h-10 text-[#ff9149] mx-auto mb-2" />
              <h3 className="text-xl font-extrabold">{settings.signupPopupTitle}</h3>
              <p className="text-xs text-orange-100 mt-1">{settings.signupPopupText}</p>
            </div>
            <div className="p-6 text-center space-y-4">
              <div className="border-2 border-dashed border-[var(--primary-color)] bg-[#FFF4EB] rounded-xl p-3 flex items-center justify-between">
                <span className="font-mono text-lg font-extrabold tracking-widest text-[#1e1e1e]">
                  {settings.signupCouponCode || "WELCOME10"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(settings.signupCouponCode || "WELCOME10");
                    showToast("Coupon code copied!", "success");
                  }}
                  className="px-3 py-1.5 rounded-lg text-white text-xs font-bold inline-flex items-center gap-1"
                  style={{ backgroundColor: "var(--primary-color)" }}
                >
                  <Copy className="w-3.5 h-3.5" /> Copy
                </button>
              </div>
              <Link
                href="/shop"
                onClick={() => {
                  localStorage.setItem("adiswad_signup_popup_dismissed", "1");
                  setSignupPopupOpen(false);
                }}
                className="block w-full py-2.5 rounded-xl bg-[#1e1e1e] text-white font-bold text-sm"
              >
                Shop &amp; Use Coupon
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      {/* 8. Age Verification Gate Modal (.age-verification-modal — live wired to Admin Settings!) */}
      {ageGateOpen ? (
        <div className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-7 text-center space-y-4 shadow-2xl">
            <ShieldAlert className="w-12 h-12 text-[var(--primary-color)] mx-auto" />
            <h2 className="text-xl font-extrabold text-[#1e1e1e]">
              {settings.ageVerificationTitle || "Age Verification Required"}
            </h2>
            <p className="text-xs text-gray-600 leading-relaxed">
              {settings.ageVerificationText || "Please confirm you are 18+ to browse this storefront."}
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  localStorage.setItem("adiswad_age_verified", "1");
                  setAgeGateOpen(false);
                }}
                className="py-2.5 rounded-xl text-white font-bold text-sm"
                style={{ backgroundColor: "var(--primary-color)" }}
              >
                I am 18+ (Enter)
              </button>
              <a
                href="https://google.com"
                className="py-2.5 rounded-xl border border-gray-300 text-gray-600 font-bold text-sm"
              >
                Exit
              </a>
            </div>
          </div>
        </div>
      ) : null}

      {/* 9. Pay Now Gateway Modal */}
      {payNowOrderNo ? (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl">
            <div className="px-5 py-4 bg-[#1e1e1e] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-[#ff9149]" />
                <h3 className="font-bold text-sm">Pay Online — {payNowOrderNo}</h3>
              </div>
              <button type="button" onClick={closePayNowModal}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5">
              {payLoading ? (
                <div className="py-8 text-center text-sm text-gray-500">Loading payment gateways...</div>
              ) : paySuccessRef ? (
                <div className="py-4 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#34be82] mx-auto" />
                  <h4 className="text-lg font-bold text-[#1e1e1e]">Payment Confirmed!</h4>
                  <p className="text-xs text-gray-600">
                    Reference: <strong className="text-[#1e1e1e]">{paySuccessRef}</strong>
                  </p>
                  <button
                    type="button"
                    onClick={closePayNowModal}
                    className="w-full py-2.5 rounded-lg text-white font-bold text-sm"
                    style={{ backgroundColor: "var(--primary-color)" }}
                  >
                    Done
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-3 bg-[#FDF6EE] rounded-lg flex items-center justify-between border">
                    <span className="text-xs font-semibold text-gray-600">Payable Amount</span>
                    <span className="text-lg font-extrabold text-[var(--primary-color)]">{formatTaka(payAmount)}</span>
                  </div>

                  <div className="space-y-2">
                    {payGateways.map((gw) => (
                      <label
                        key={gw.id}
                        className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                          selectedGateway === gw.id
                            ? "border-[var(--primary-color)] bg-[#FFF4EB]"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name="pay_gw"
                          checked={selectedGateway === gw.id}
                          onChange={() => setSelectedGateway(gw.id)}
                          className="accent-[#ff9149]"
                        />
                        <div className="flex-1">
                          <div className="text-sm font-bold text-[#1e1e1e]">{gw.name}</div>
                          <div className="text-[11px] text-gray-500">{gw.description}</div>
                        </div>
                        <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: gw.color }} />
                      </label>
                    ))}
                  </div>

                  <button
                    type="button"
                    disabled={paySubmitting || payGateways.length === 0}
                    onClick={handleConfirmPayNow}
                    className="w-full py-3 rounded-lg text-white font-bold text-sm hover:opacity-95 disabled:opacity-50"
                    style={{ backgroundColor: "var(--primary-color)" }}
                  >
                    {paySubmitting ? "Connecting Gateway..." : `Pay ${formatTaka(payAmount)} via ${selectedGateway}`}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}

      {/* 10. Global Toast Stack */}
      <div className="fixed top-20 right-4 z-[60] space-y-2 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto px-4 py-2.5 rounded-lg shadow-lg text-white text-xs font-bold flex items-center gap-2 min-w-[220px] ${
              t.type === "error"
                ? "bg-[#ff1818]"
                : t.type === "warning"
                  ? "bg-[#d97706]"
                  : t.type === "info"
                    ? "bg-[#1e1e1e]"
                    : "bg-[#34be82]"
            }`}
          >
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </>
  );
}
