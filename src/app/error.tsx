"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Next.js 16 Route Error Boundary (`retry()` re-fetches & re-renders the failed segment).
 */
export default function RouteError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("[Adi Swad Route Error]", error);
  }, [error]);

  return (
    <div className="flex min-h-[65vh] items-center justify-center bg-[#fdf6ee] px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border border-[#ede2d6] bg-white p-8 text-center shadow-sm space-y-5">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#fff4eb] text-[#ff9149]">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-bold text-[#1e1e1e]">
            Something went wrong
          </h1>
          <p className="text-sm text-[#5a5550]">
            We hit a temporary issue loading this page. Please try again or return to the Adi Swad storefront.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Button onClick={() => retry()} variant="default">
            <RotateCcw className="h-4 w-4" /> Try Again
          </Button>
          <Button asChild variant="outline">
            <Link href="/">
              <Home className="h-4 w-4" /> Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
