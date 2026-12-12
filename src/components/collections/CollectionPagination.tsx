"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface CollectionPaginationProps {
  page: number;
  totalPages: number;
  totalItems: number;
  pageSize: 12 | 16 | 24;
  onPageChange: (nextPage: number) => void;
  onPageSizeChange: (nextSize: 12 | 16 | 24) => void;
}

function getPageWindow(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | "ellipsis")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push("ellipsis");
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push("ellipsis");
  pages.push(total);
  return pages;
}

export default function CollectionPagination({
  page,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: CollectionPaginationProps) {
  if (totalItems === 0) return null;

  const handleGo = (next: number) => {
    if (next === page || next < 1 || next > totalPages) return;
    onPageChange(next);
    document.getElementById("collection-grid-top")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const windowPages = getPageWindow(page, totalPages);

  return (
    <div className="mt-8 pt-5 border-t border-[#ede2d6] flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2 text-xs text-[#78716c]">
        <span>Show per page:</span>
        <div className="inline-flex rounded-lg border border-[#e8ddd2] bg-white p-0.5">
          {([12, 16, 24] as const).map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => onPageSizeChange(size)}
              className={cn(
                "px-2.5 py-1 rounded-md text-xs font-bold transition-colors tabular-nums",
                pageSize === size
                  ? "bg-[#1e1e1e] text-white"
                  : "text-[#5a5550] hover:bg-[#fdf6ee]"
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {totalPages > 1 ? (
        <nav aria-label="Collection pagination" className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => handleGo(page - 1)}
            aria-label="Previous page"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Prev</span>
          </Button>

          <div className="flex items-center gap-1">
            {windowPages.map((entry, idx) =>
              entry === "ellipsis" ? (
                <span key={`e-${idx}`} className="px-2 text-xs text-[#8c8279]">
                  …
                </span>
              ) : (
                <button
                  key={entry}
                  type="button"
                  onClick={() => handleGo(entry)}
                  aria-current={entry === page ? "page" : undefined}
                  className={cn(
                    "h-8 min-w-[32px] px-2 rounded-lg text-xs font-bold transition-colors tabular-nums",
                    entry === page
                      ? "bg-[var(--primary-color)] text-white shadow-xs"
                      : "bg-white border border-[#e8ddd2] text-[#1e1e1e] hover:border-[var(--primary-color)] hover:text-[#b84e0a]"
                  )}
                >
                  {entry}
                </button>
              )
            )}
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => handleGo(page + 1)}
            aria-label="Next page"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Button>
        </nav>
      ) : null}
    </div>
  );
}
