"use client";

import React from "react";
import Link from "next/link";
import { Filter } from "lucide-react";
import type { Category } from "@/types/store";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import {
  CollectionFilterProvider,
  useCollectionFilters,
} from "./CollectionFilterContext";
import CollectionSidebar from "./CollectionSidebar";
import CollectionToolbar from "./CollectionToolbar";

function CollectionLayoutFrame({
  categories,
  children,
}: {
  categories: Category[];
  children: React.ReactNode;
}) {
  const { mobileFilterOpen, setMobileFilterOpen, resultMeta } = useCollectionFilters();

  return (
    <div id="collection-grid-top" className="gb-container py-6">
      {/* Persistent Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-[#78716c] flex items-center gap-1.5 mb-5">
        <Link href="/" className="hover:text-[var(--primary-color)]">
          Home
        </Link>
        <span>/</span>
        <Link href="/collections/all" prefetch className="hover:text-[var(--primary-color)]">
          Collections
        </Link>
        {resultMeta.slug !== "all" ? (
          <>
            <span>/</span>
            <span className="font-semibold text-[#1e1e1e]">{resultMeta.collectionTitle}</span>
          </>
        ) : null}
      </nav>

      {/* Persistent 2-Column Layout: Left Sticky Sidebar + Right Toolbar & Swappable Data Slot */}
      <div className="grid grid-cols-1 lg:grid-cols-[272px_1fr] gap-6 items-start">
        <aside className="hidden lg:block bg-white border border-[#ede2d6] rounded-2xl p-5 sticky top-28 shadow-xs">
          <div className="flex items-center gap-2 font-bold text-sm text-[#1e1e1e] pb-3 mb-4 border-b border-[#f3ece4]">
            <Filter className="w-4 h-4 text-[var(--primary-color)]" />
            <span>Filter &amp; Browse</span>
          </div>
          <CollectionSidebar categories={categories} />
        </aside>

        <section className="min-w-0">
          <CollectionToolbar />
          {children}
        </section>
      </div>

      {/* Accessible Mobile Filter Drawer */}
      <Sheet open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
        <SheetContent side="left" className="p-0 lg:hidden">
          <div className="px-5 py-4 bg-[#1e1e1e] text-white flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#ff9149]" />
            <SheetTitle className="text-sm font-bold text-white">Filter &amp; Browse</SheetTitle>
          </div>
          <div className="flex-1 overflow-y-auto p-5">
            <CollectionSidebar
              categories={categories}
              onNavigate={() => setMobileFilterOpen(false)}
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

export default function CollectionLayoutShell({
  categories,
  children,
}: {
  categories: Category[];
  children: React.ReactNode;
}) {
  return (
    <CollectionFilterProvider>
      <CollectionLayoutFrame categories={categories}>{children}</CollectionLayoutFrame>
    </CollectionFilterProvider>
  );
}
