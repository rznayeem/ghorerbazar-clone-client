"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";

export default function MobileMenuDrawer() {
  const { bootstrap, mobileMenuOpen, setMobileMenuOpen } = useStore();
  const [expandedCat, setExpandedCat] = useState<number | null>(null);
  const navCategories = bootstrap?.navCategories || [];

  return (
    <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
      <SheetContent side="left" className="p-0 lg:hidden">
        <div className="px-4 py-4 bg-[#1e1e1e] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src="/media/ui/avatar.png" alt="" className="w-8 h-8 rounded-full bg-white p-0.5" />
            <div>
              <SheetTitle className="text-xs text-orange-200 font-semibold">
                Welcome to Adi Swad!
              </SheetTitle>
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-bold underline text-white"
              >
                Sign In / Register
              </Link>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-[#f3ece4]">
          {navCategories.map((cat) => {
            const hasChildren = Boolean(cat.children && cat.children.length > 0);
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
                    <button
                      type="button"
                      onClick={() => setExpandedCat(open ? null : cat.id)}
                      aria-label={`Toggle ${cat.name} subcategories`}
                      className="p-1 text-[#78716c]"
                    >
                      <ChevronRight
                        className={`w-4 h-4 transition-transform ${open ? "rotate-90" : ""}`}
                      />
                    </button>
                  ) : null}
                </div>
                {hasChildren && open ? (
                  <div className="bg-[#fdf6ee] pb-2">
                    {cat.children!.map((sub) => (
                      <Link
                        key={sub.id}
                        href={`/collections/${sub.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block pl-8 pr-4 py-2 text-xs text-[#5a5550] hover:text-[var(--primary-color)]"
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
            <Link
              href="/offered/product"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-[#ff3f33]"
            >
              Flash Sale &amp; Offers
            </Link>
            <Link
              href="/all-brands"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-[#1e1e1e]"
            >
              Our Purity &amp; Craft
            </Link>
            <Link
              href="/track/order"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-[#5a5550]"
            >
              Track Your Order
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-[#b84e0a] font-bold"
            >
              Admin Dashboard
            </Link>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
