"use client";

import React from "react";
import Link from "next/link";
import { Home, LayoutGrid, Search, ShoppingCart, User } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatTaka } from "@/lib/formatters";

export default function MobileBottomNav() {
  const { cartCount, cartSubtotal, setCartOpen, setMobileMenuOpen, setMobileSearchOpen } = useStore();

  return (
    <>
      {/* Dark Obsidian Mobile Bottom Bar */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-[#1e1e1e] text-[#fdf6ee] border-t border-white/10 shadow-[0_-6px_24px_rgba(0,0,0,0.2)]"
      >
        <div className="grid grid-cols-5 h-16 text-[10.5px] font-semibold">
          <Link href="/" className="flex flex-col items-center justify-center gap-0.5 hover:text-[#ff9149]">
            <Home className="w-5 h-5" />
            <span>Home</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="flex flex-col items-center justify-center gap-0.5 hover:text-[#ff9149]"
          >
            <LayoutGrid className="w-5 h-5" />
            <span>Menu</span>
          </button>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex flex-col items-center justify-center gap-0.5"
          >
            <span className="px-3 py-1 rounded-full bg-[#ff9149] text-[#1e1e1e] flex items-center gap-1 font-extrabold shadow">
              <ShoppingCart className="w-4 h-4" /> {cartCount}
            </span>
            <span className="text-[10px] text-[#ff9149]">Cart</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileSearchOpen(true)}
            className="flex flex-col items-center justify-center gap-0.5 hover:text-[#ff9149]"
          >
            <Search className="w-5 h-5" />
            <span>Search</span>
          </button>
          <Link href="/account" className="flex flex-col items-center justify-center gap-0.5 hover:text-[#ff9149]">
            <User className="w-5 h-5" />
            <span>Account</span>
          </Link>
        </div>
      </nav>

      {/* Floating Desktop Cart Pill */}
      <button
        type="button"
        onClick={() => setCartOpen(true)}
        aria-label="Open shopping cart"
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
    </>
  );
}
