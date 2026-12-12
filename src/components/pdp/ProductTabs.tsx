"use client";

import React, { useState } from "react";
import { CheckCircle2, Star } from "lucide-react";
import type { Product, ProductReview, UserProfile } from "@/types/store";
import { apiRequest } from "@/lib/api";
import { BRAND } from "@/lib/brand";
import { formatDate } from "@/lib/formatters";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface ProductTabsProps {
  product: Product;
  reviews: ProductReview[];
  activeTab: "desc" | "specs" | "reviews";
  onTabChange: (tab: "desc" | "specs" | "reviews") => void;
  user: UserProfile | null;
  onReviewAdded: (review: ProductReview) => void;
  showToast: (msg: string, type?: "success" | "error" | "warning" | "info") => void;
}

export default function ProductTabs({
  product,
  reviews,
  activeTab,
  onTabChange,
  user,
  onReviewAdded,
  showToast,
}: ProductTabsProps) {
  const [revName, setRevName] = useState("");
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!revComment.trim()) return;
    setSubmitting(true);
    try {
      const res = await apiRequest<{ success: boolean; review: ProductReview }>(
        `/api/products/${product.id}/reviews`,
        {
          method: "POST",
          body: JSON.stringify({
            authorName: user?.name || revName || "Verified Customer",
            rating: revRating,
            comment: revComment,
          }),
        }
      );
      onReviewAdded(res.review);
      setRevComment("");
      setRevName("");
      showToast("Thank you for your review!", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to submit review", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="product-details-tabs" className="bg-white border border-[#ede2d6] rounded-2xl overflow-hidden shadow-xs">
      <Tabs
        value={activeTab}
        onValueChange={(v) => onTabChange(v as "desc" | "specs" | "reviews")}
      >
        <TabsList>
          <TabsTrigger value="desc">Description</TabsTrigger>
          <TabsTrigger value="specs">Specifications</TabsTrigger>
          <TabsTrigger value="reviews">Customer Reviews ({reviews.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="desc">
          <div
            className="gb-rich-html text-sm text-[#2a2725] leading-relaxed"
            dangerouslySetInnerHTML={{
              __html:
                product.description ||
                `<p>${product.shortDesc || `Pure, lab-verified traditional food directly sourced by ${BRAND.name} (${BRAND.bengaliName}).`}</p>`,
            }}
          />
        </TabsContent>

        <TabsContent value="specs">
          {Array.isArray(product.specs) && product.specs.length > 0 ? (
            <div className="divide-y divide-[#ede2d6] border border-[#ede2d6] rounded-xl overflow-hidden max-w-2xl">
              {product.specs.map((row, idx) => (
                <div key={idx} className="grid grid-cols-3 text-sm">
                  <div className="bg-[#fdf6ee] px-4 py-2.5 font-bold text-[#1e1e1e]">{row.label}</div>
                  <div className="col-span-2 px-4 py-2.5 text-[#5a5550]">{row.value}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="divide-y divide-[#ede2d6] border border-[#ede2d6] rounded-xl overflow-hidden max-w-2xl text-sm">
              <div className="grid grid-cols-3">
                <div className="bg-[#fdf6ee] px-4 py-2.5 font-bold text-[#1e1e1e]">Brand</div>
                <div className="col-span-2 px-4 py-2.5 text-[#5a5550]">
                  {product.brand?.name || `${BRAND.name} (${BRAND.bengaliName})`}
                </div>
              </div>
              <div className="grid grid-cols-3">
                <div className="bg-[#fdf6ee] px-4 py-2.5 font-bold text-[#1e1e1e]">Category</div>
                <div className="col-span-2 px-4 py-2.5 text-[#5a5550]">
                  {product.category?.name || "Organic Pantry"}
                </div>
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="reviews">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              {reviews.length === 0 ? (
                <p className="text-sm text-[#78716c]">
                  No reviews yet. Be the first to review this product!
                </p>
              ) : (
                reviews.map((r) => (
                  <div
                    key={r.id}
                    className="p-4 rounded-xl bg-[#fdf6ee] border border-[#ede2d6]"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-[#1e1e1e]">{r.authorName}</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#34be82]" />
                      </div>
                      <span className="text-[11px] text-[#8c8279]">
                        {formatDate(r.createdAt)}
                      </span>
                    </div>
                    <div className="flex text-[#f8b400] mb-2">
                      {Array.from({ length: r.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="text-xs text-[#2a2725] leading-relaxed">{r.comment}</p>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={handleSubmitReview}
              className="lg:col-span-5 bg-[#fdf6ee] p-5 rounded-2xl border border-[#ede2d6] space-y-3 h-fit"
            >
              <h3 className="font-bold text-sm text-[#1e1e1e]">Write a Customer Review</h3>
              {!user ? (
                <Input
                  type="text"
                  required
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                  placeholder="Your Name"
                />
              ) : null}
              <div>
                <label className="text-xs font-semibold text-[#5a5550] block mb-1">Rating</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRevRating(n)}
                      aria-label={`Rate ${n} stars`}
                      className="p-1 text-[#f8b400]"
                    >
                      <Star className="w-5 h-5" fill={n <= revRating ? "currentColor" : "none"} />
                    </button>
                  ))}
                </div>
              </div>
              <Textarea
                required
                rows={3}
                value={revComment}
                onChange={(e) => setRevComment(e.target.value)}
                placeholder="Share your experience with purity, taste, and packaging..."
              />
              <Button type="submit" variant="primary" disabled={submitting} className="w-full">
                {submitting ? "Submitting..." : "Submit Review"}
              </Button>
            </form>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
