"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { apiRequest } from "@/lib/api";
import { replaceLegacyBrandText } from "@/lib/brand";
import { formatTaka } from "@/lib/formatters";
import SafeImage from "./SafeImage";

interface SearchHit {
  id: number;
  name: string;
  slug: string;
  price: number;
  regularPrice?: number | null;
  thumbnail: string;
  category?: { name: string };
}

interface LiveSearchBoxProps {
  placeholder: string;
  editable?: boolean;
  onUpdatePlaceholder?: (value: string) => void;
}

export default function LiveSearchBox({
  placeholder,
  editable = false,
  onUpdatePlaceholder,
}: LiveSearchBoxProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchHit[]>([]);
  const [searching, setSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const resultsCountRef = useRef(0);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (editable) return;
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      resultsCountRef.current = 0;
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await apiRequest<{ success: boolean; results: SearchHit[]; count: number }>(
          `/api/products/live-search?keyword=${encodeURIComponent(trimmed)}`,
          { signal: controller.signal }
        );
        const hits = (res.results || []).map((h) => ({
          ...h,
          name: replaceLegacyBrandText(h.name),
        }));
        resultsCountRef.current = hits.length;
        setResults(hits);
        setShowDropdown(true);
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
        setResults([]);
      } finally {
        if (!controller.signal.aborted) setSearching(false);
      }
    }, 280);

    const logTimer = setTimeout(() => {
      if (trimmed.length < 3) return;
      apiRequest("/api/track/search", {
        method: "POST",
        skipRevalidate: true,
        body: JSON.stringify({ keyword: trimmed, resultCount: resultsCountRef.current }),
      }).catch(() => {});
    }, 2000);

    return () => {
      controller.abort();
      clearTimeout(timer);
      clearTimeout(logTimer);
    };
  }, [query, editable]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editable || !query.trim()) return;
    setShowDropdown(false);
    router.push(`/search/product?keyword=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div ref={boxRef} className="hidden md:block flex-1 max-w-[500px] mx-auto relative">
      <form onSubmit={handleSearchSubmit} className="relative">
        <input
          type="text"
          value={editable ? placeholder : query}
          onFocus={() => !editable && results.length > 0 && setShowDropdown(true)}
          onChange={(e) => {
            if (editable && onUpdatePlaceholder) {
              onUpdatePlaceholder(e.target.value);
            } else {
              setQuery(e.target.value);
            }
          }}
          onClick={(e) => editable && e.stopPropagation()}
          placeholder={placeholder}
          className="w-full h-[44px] pl-5 pr-12 rounded-full bg-[#fdf6ee] border border-[#e8ddd2] text-[13.5px] text-[var(--title-color)] placeholder:text-[#8c8279] focus:outline-none focus:border-[var(--primary-color)] focus:bg-white focus:ring-2 focus:ring-[#ff9149]/20 transition-all"
        />
        <button
          type="submit"
          aria-label="Search"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[var(--primary-color)] hover:bg-[#e6762e] text-white flex items-center justify-center transition-colors shadow-xs"
        >
          <Search className="w-4 h-4" />
        </button>
      </form>

      {showDropdown && query.trim().length >= 2 ? (
        <div className="absolute left-0 right-0 top-[50px] bg-white border border-[#e8ddd2] rounded-2xl shadow-2xl z-50 overflow-hidden max-h-[420px] overflow-y-auto">
          {searching ? (
            <div className="p-4 text-center text-xs text-[#78716c]">Searching...</div>
          ) : results.length === 0 ? (
            <div className="p-4 text-center text-xs text-[#78716c]">
              No products found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            <>
              <div className="divide-y divide-[#f3ece4]">
                {results.map((hit) => (
                  <Link
                    key={hit.id}
                    href={`/products/${hit.slug}`}
                    onClick={() => setShowDropdown(false)}
                    className="flex items-center gap-3 p-3 hover:bg-[#fff4eb] transition-colors"
                  >
                    <SafeImage
                      src={hit.thumbnail}
                      alt={hit.name}
                      className="w-[50px] h-[50px] rounded-xl object-cover border border-[#ede2d6] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] font-semibold text-[var(--title-color)] line-clamp-2">
                        {hit.name}
                      </div>
                      {hit.category?.name ? (
                        <div className="text-[11px] text-[#8c8279]">{hit.category.name}</div>
                      ) : null}
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm font-bold text-[#b84e0a]">{formatTaka(hit.price)}</div>
                      {hit.regularPrice && hit.regularPrice > hit.price ? (
                        <div className="text-[11px] text-[#8c8279] line-through">
                          {formatTaka(hit.regularPrice)}
                        </div>
                      ) : null}
                    </div>
                  </Link>
                ))}
              </div>
              <Link
                href={`/search/product?keyword=${encodeURIComponent(query.trim())}`}
                onClick={() => setShowDropdown(false)}
                className="block text-center py-2.5 text-xs font-bold bg-[#fdf6ee] text-[#b84e0a] hover:underline border-t border-[#e8ddd2]"
              >
                View all results for &ldquo;{query}&rdquo;
              </Link>
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}
