import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Award, Leaf, ShieldCheck, Truck } from "lucide-react";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Our Brand, Purity & Craft",
  description:
    "Discover Adi Swad (আদি স্বাদ) — one uncompromising single-brand organic heritage food promise, directly sourced from Bangladeshi villages and lab-tested for purity.",
  alternates: { canonical: "/all-brands" },
};

const COLLECTIONS = [
  {
    title: "Raw Natural Honey",
    bengali: "খাঁটি প্রাকৃতিক মধু",
    desc: "Unprocessed Sundarban, Black Seed & Wildflower honey harvested directly from rural Mouyals.",
    href: "/collections/honey-2",
  },
  {
    title: "Cold-Pressed Oils & Ghee",
    bengali: "ঘানির তেল ও গাওয়া ঘি",
    desc: "Traditional wood-pressed mustard oil and slow hand-churned pure desi cow ghee.",
    href: "/collections/cooking-essentials",
  },
  {
    title: "Premium Dates & Dry Fruits",
    bengali: "উন্নত মানের খেজুর ও বাদাম",
    desc: "Hand-selected Medjool, Ajwa, and Sukkari dates packed fresh for natural everyday energy.",
    href: "/collections/dates",
  },
  {
    title: "Organic Spices & Superfoods",
    bengali: "খাঁটি মশলা ও অর্গানিক খাবার",
    desc: "Sun-dried traditional spices and nutrient-rich superfoods with zero artificial colors or fillers.",
    href: "/collections/organic-certified",
  },
] as const;

export default function AllBrandsPage() {
  return (
    <div className="gb-container py-10 space-y-10">
      <nav aria-label="Breadcrumb" className="text-xs text-[#78716c] flex items-center gap-1.5">
        <Link href="/" className="hover:text-[var(--primary-color)]">
          Home
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#1e1e1e]">Our Brand &amp; Craft</span>
      </nav>

      {/* Single Proud Heritage Brand Showcase */}
      <div className="rounded-3xl bg-[#1e1e1e] text-white p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden relative">
        <div className="lg:col-span-4 flex justify-center">
          <div className="bg-[#fdf6ee] border-2 border-[#ff9149] rounded-3xl p-6 shadow-xl">
            <img
              src={BRAND.logos.main}
              alt={`${BRAND.name} (${BRAND.bengaliName})`}
              className="h-28 w-auto object-contain"
            />
          </div>
        </div>
        <div className="lg:col-span-8 space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-[#ff9149]/20 text-[#ff9149] text-xs font-extrabold uppercase tracking-wider">
            One Brand • One Uncompromising Purity Standard
          </span>
          <h1 className="font-display text-2xl sm:text-4xl font-bold leading-tight">
            {BRAND.name} ({BRAND.bengaliName}) — Pure Heritage Food, Direct from Our Own Sourcing
          </h1>
          <p className="text-sm text-[#d6cfc7] leading-relaxed max-w-2xl">
            Unlike multi-label marketplaces, every single jar of honey, bottle of mustard oil, tin
            of desi ghee, and pack of spices we sell is curated, lab-tested, and packed strictly
            under one trusted name: <strong className="text-white">{BRAND.name}</strong>.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {[
              { icon: ShieldCheck, label: "Lab-Tested Pure" },
              { icon: Leaf, label: "Direct Village Farms" },
              { icon: Award, label: "Traditional Craft" },
              { icon: Truck, label: "64-District COD" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 text-xs font-semibold text-[#fdf6ee] bg-white/5 border border-white/10 rounded-xl px-3 py-2.5"
              >
                <item.icon className="w-4 h-4 text-[#ff9149] shrink-0" />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Signature Collections under the Single Adi Swad Brand */}
      <div>
        <div className="gb-section-bar flex items-end justify-between">
          <h2 className="gb-section-head text-2xl font-bold text-[#1e1e1e]">
            Explore Adi Swad Collections
          </h2>
          <Link
            href="/shop"
            className="text-xs font-bold text-[#b84e0a] hover:text-[#ff9149] inline-flex items-center gap-1"
          >
            Shop All Products <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.title}
              href={col.href}
              className="group bg-white border border-[#ede2d6] rounded-2xl p-6 flex flex-col justify-between gap-4 hover:border-[#ff9149] hover:shadow-lg transition-all"
            >
              <div className="space-y-2">
                <div className="text-xs font-bold text-[#e6762e] font-bengali">{col.bengali}</div>
                <h3 className="font-display text-lg font-bold text-[#1e1e1e] group-hover:text-[#e6762e] transition-colors">
                  {col.title}
                </h3>
                <p className="text-xs text-[#5a5550] leading-relaxed">{col.desc}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1e1e1e] group-hover:text-[#ff9149]">
                Explore Collection{" "}
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
