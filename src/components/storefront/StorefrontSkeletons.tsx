import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export function HomePageSkeleton() {
  return (
    <div className="gb-container py-6 space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Skeleton className="lg:col-span-8 h-[280px] sm:h-[380px] rounded-2xl" />
        <Skeleton className="lg:col-span-4 h-[280px] sm:h-[380px] rounded-2xl" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-28 rounded-2xl" />
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-72 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

export function CollectionGridSkeleton() {
  return (
    <div className="space-y-5">
      <div className="bg-white border border-[#ede2d6] rounded-2xl p-5 space-y-2.5">
        <Skeleton className="h-7 w-56 rounded-lg" />
        <Skeleton className="h-4 w-96 max-w-full rounded-md" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-72 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

export function CatalogPageSkeleton() {
  return (
    <div className="gb-container py-6 space-y-6">
      <Skeleton className="h-4 w-40 rounded-md" />
      <div className="space-y-2">
        <Skeleton className="h-8 w-64 rounded-lg" />
        <Skeleton className="h-4 w-96 max-w-full rounded-md" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
        <Skeleton className="hidden lg:block h-[480px] rounded-2xl" />
        <div className="space-y-5">
          <Skeleton className="h-12 w-full rounded-xl" />
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-72 rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="gb-container py-6 space-y-8">
      <Skeleton className="h-4 w-56 rounded-md" />
      <div className="bg-white border border-[#ede2d6] rounded-2xl p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-3">
          <Skeleton className="aspect-square w-full rounded-xl" />
          <div className="flex gap-2.5">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="w-16 h-16 rounded-lg shrink-0" />
            ))}
          </div>
        </div>
        <div className="lg:col-span-7 space-y-4">
          <div className="flex gap-2">
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="h-6 w-28 rounded-full" />
          </div>
          <Skeleton className="h-9 w-4/5 rounded-lg" />
          <Skeleton className="h-4 w-56 rounded-md" />
          <Skeleton className="h-20 w-full rounded-xl" />
          <Skeleton className="h-16 w-full rounded-xl" />
          <div className="flex gap-3 pt-2">
            <Skeleton className="h-12 w-32 rounded-xl" />
            <Skeleton className="h-12 flex-1 rounded-xl" />
            <Skeleton className="h-12 flex-1 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function CmsPageSkeleton() {
  return (
    <div className="gb-container py-8 max-w-4xl space-y-4">
      <Skeleton className="h-4 w-48 rounded-md" />
      <div className="bg-white border border-[#ede2d6] rounded-2xl p-6 sm:p-10 space-y-4">
        <Skeleton className="h-9 w-72 rounded-lg" />
        <Skeleton className="h-4 w-full rounded-md" />
        <Skeleton className="h-4 w-11/12 rounded-md" />
        <Skeleton className="h-4 w-4/5 rounded-md" />
        <Skeleton className="h-32 w-full rounded-xl" />
      </div>
    </div>
  );
}
