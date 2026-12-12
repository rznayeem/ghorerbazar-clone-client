"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Copy, Gift, ShieldAlert, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { resolveImageUrl } from "@/lib/api";
import type { WebPopup } from "@/types/store";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function StorefrontPopups() {
  const { bootstrap, settings, showToast } = useStore();
  const [activePopup, setActivePopup] = useState<WebPopup | null>(null);
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const [signupPopupOpen, setSignupPopupOpen] = useState(false);
  const [ageGateOpen, setAgeGateOpen] = useState(false);

  // Age Verification Gate
  useEffect(() => {
    if (!settings.ageVerificationEnabled) {
      setAgeGateOpen(false);
      return;
    }
    if (
      localStorage.getItem("adiswad_age_verified") !== "1" &&
      localStorage.getItem("gb_age_verified") !== "1"
    ) {
      setAgeGateOpen(true);
    }
  }, [settings.ageVerificationEnabled]);

  // Signup Campaign Coupon Popup
  useEffect(() => {
    if (!settings.signupPopupEnabled) return;
    if (
      localStorage.getItem("adiswad_signup_popup_dismissed") === "1" ||
      localStorage.getItem("gb_signup_popup_dismissed") === "1"
    ) {
      return;
    }
    const t = setTimeout(() => setSignupPopupOpen(true), 5000);
    return () => clearTimeout(t);
  }, [settings.signupPopupEnabled]);

  // Dynamic Web Popup Renderer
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

  const popupStyle = activePopup ? activePopup.popup_style ?? activePopup.popupStyle ?? 1 : 1;

  return (
    <>
      {/* 1. Dynamic Web Popup (Style 2 = Corner Flyout, Styles 1/3 = Accessible Modal) */}
      {activePopup && popupStyle === 2 ? (
        <div className="fixed bottom-20 lg:bottom-6 left-4 z-40 w-[310px] bg-white rounded-2xl shadow-2xl border border-[#ede2d6] overflow-hidden">
          <button
            type="button"
            onClick={closeActivePopup}
            aria-label="Close popup"
            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
          <Link href={activePopup.link || "/offered/product"} onClick={closeActivePopup}>
            <img
              src={resolveImageUrl(activePopup.image)}
              alt={activePopup.name}
              className="w-full h-auto object-cover"
            />
          </Link>
          <div className="p-2.5 flex items-center justify-between bg-[#fdf6ee] text-xs">
            <label className="inline-flex items-center gap-1.5 text-[#5a5550] cursor-pointer">
              <input
                type="checkbox"
                checked={dontShowAgain}
                onChange={(e) => setDontShowAgain(e.target.checked)}
              />
              Don&apos;t show again
            </label>
            <Link
              href={activePopup.link || "/offered/product"}
              onClick={closeActivePopup}
              className="font-bold text-[#b84e0a]"
            >
              Shop Now →
            </Link>
          </div>
        </div>
      ) : null}

      <Dialog
        open={Boolean(activePopup && popupStyle !== 2)}
        onOpenChange={(open) => !open && closeActivePopup()}
      >
        <DialogContent className={popupStyle === 3 ? "max-w-3xl p-0" : "max-w-lg p-0"}>
          <DialogTitle className="sr-only">{activePopup?.name || "Special Offer"}</DialogTitle>
          {activePopup ? (
            <>
              <Link href={activePopup.link || "/offered/product"} onClick={closeActivePopup}>
                <img
                  src={resolveImageUrl(activePopup.image)}
                  alt={activePopup.name}
                  className="w-full h-auto object-cover"
                />
              </Link>
              <div className="px-4 py-3 flex items-center justify-between bg-[#fdf6ee] text-xs">
                <label className="inline-flex items-center gap-1.5 text-[#5a5550] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dontShowAgain}
                    onChange={(e) => setDontShowAgain(e.target.checked)}
                  />
                  Don&apos;t show again
                </label>
                <Button asChild variant="primary" size="sm">
                  <Link href={activePopup.link || "/offered/product"} onClick={closeActivePopup}>
                    Shop Now
                  </Link>
                </Button>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      {/* 2. Signup Campaign Coupon Popup */}
      <Dialog
        open={signupPopupOpen}
        onOpenChange={(open) => {
          if (!open) {
            localStorage.setItem("adiswad_signup_popup_dismissed", "1");
            setSignupPopupOpen(false);
          }
        }}
      >
        <DialogContent className="max-w-md p-0">
          <div className="p-6 text-center text-white bg-[#1e1e1e]">
            <Gift className="w-10 h-10 text-[#ff9149] mx-auto mb-2" />
            <DialogTitle className="text-xl font-extrabold text-white">
              {settings.signupPopupTitle}
            </DialogTitle>
            <p className="text-xs text-orange-100 mt-1">{settings.signupPopupText}</p>
          </div>
          <div className="p-6 text-center space-y-4">
            <div className="border-2 border-dashed border-[var(--primary-color)] bg-[#fff4eb] rounded-xl p-3 flex items-center justify-between">
              <span className="font-mono text-lg font-extrabold tracking-widest text-[#1e1e1e]">
                {settings.signupCouponCode || "WELCOME10"}
              </span>
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => {
                  navigator.clipboard?.writeText(settings.signupCouponCode || "WELCOME10");
                  showToast("Coupon code copied!", "success");
                }}
              >
                <Copy className="w-3.5 h-3.5" /> Copy
              </Button>
            </div>
            <Button asChild variant="default" className="w-full">
              <Link
                href="/shop"
                onClick={() => {
                  localStorage.setItem("adiswad_signup_popup_dismissed", "1");
                  setSignupPopupOpen(false);
                }}
              >
                Shop &amp; Use Coupon
              </Link>
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* 3. Age Verification Gate Modal */}
      <Dialog open={ageGateOpen}>
        <DialogContent hideClose className="max-w-md p-7 text-center space-y-4">
          <ShieldAlert className="w-12 h-12 text-[var(--primary-color)] mx-auto" />
          <DialogTitle className="text-xl font-extrabold text-[#1e1e1e]">
            {settings.ageVerificationTitle || "Age Verification Required"}
          </DialogTitle>
          <p className="text-xs text-[#5a5550] leading-relaxed">
            {settings.ageVerificationText || "Please confirm you are 18+ to browse this storefront."}
          </p>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Button
              type="button"
              variant="primary"
              onClick={() => {
                localStorage.setItem("adiswad_age_verified", "1");
                setAgeGateOpen(false);
              }}
            >
              I am 18+ (Enter)
            </Button>
            <Button asChild variant="outline">
              <a href="https://google.com">Exit</a>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
