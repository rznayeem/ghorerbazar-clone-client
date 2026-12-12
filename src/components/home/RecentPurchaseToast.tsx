"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, X } from "lucide-react";
import type { RecentPurchase } from "@/lib/data/storefront";
import SafeImage from "@/components/storefront/SafeImage";

interface RecentPurchaseToastProps {
  enabled: boolean;
  purchases: RecentPurchase[];
}

export default function RecentPurchaseToast({ enabled, purchases }: RecentPurchaseToastProps) {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!enabled || dismissed || purchases.length === 0) return;

    let revealTimer: ReturnType<typeof setTimeout> | null = null;
    const showTimer = setTimeout(() => setVisible(true), 6000);
    const cycle = setInterval(() => {
      setVisible(false);
      revealTimer = setTimeout(() => {
        setIdx((i) => (i + 1) % purchases.length);
        setVisible(true);
      }, 2500);
    }, 14000);

    return () => {
      clearTimeout(showTimer);
      clearInterval(cycle);
      if (revealTimer) clearTimeout(revealTimer);
    };
  }, [enabled, dismissed, purchases.length]);

  const current = purchases[idx];
  if (!visible || dismissed || !current) return null;

  return (
    <div className="fixed bottom-20 lg:bottom-5 left-4 z-40 max-w-[320px] bg-white border border-[#ede2d6] rounded-xl shadow-xl p-3 flex items-center gap-3">
      <Link
        href={`/products/${current.productSlug}`}
        className="w-12 h-12 rounded-lg overflow-hidden border border-[#ede2d6] shrink-0"
      >
        <SafeImage
          src={current.productImage}
          alt={current.productName}
          className="w-full h-full object-cover"
        />
      </Link>
      <div className="min-w-0 flex-1 text-xs">
        <div className="flex items-center gap-1 text-[#168755] font-bold text-[10px]">
          <CheckCircle2 className="w-3 h-3" /> Verified Order
        </div>
        <p className="text-[#1e1e1e] font-semibold truncate">
          {current.customerName} ({current.city})
        </p>
        <Link
          href={`/products/${current.productSlug}`}
          className="text-[#b84e0a] font-medium truncate block hover:underline"
        >
          bought {current.productName}
        </Link>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss notification"
        className="text-[#8c8279] hover:text-[#1e1e1e] self-start"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
