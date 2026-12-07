"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { apiRequest } from "@/lib/api";
import type { Product } from "@/types/store";
import ProductCard from "@/components/storefront/ProductCard";

export default function WishlistPage() {
  const { wishlistIds, token } = useStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    if (token) {
      apiRequest<{ success: boolean; items: Product[] }>("/api/wishlist", { token })
        .then((res) => setProducts(res.items || []))
        .catch(() => setProducts([]))
        .finally(() => setLoading(false));
    } else if (wishlistIds.length > 0) {
      apiRequest<{ success: boolean; products: Product[] }>("/api/products?take=60")
        .then((res) => setProducts((res.products || []).filter((p) => wishlistIds.includes(p.id))))
        .catch(() => setProducts([]))
        .finally(() => setLoading(false));
    } else {
      setProducts([]);
      setLoading(false);
    }
  }, [token, wishlistIds]);

  return (
    <div className="gb-container py-8">
      <h1 className="gb-section-head text-2xl font-extrabold text-[#222831] mb-8">My Wishlist</h1>
      {loading ? (
        <div className="text-sm text-gray-500">Loading saved products...</div>
      ) : products.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center space-y-3">
          <Heart className="w-12 h-12 text-gray-300 mx-auto" />
          <h2 className="font-bold text-lg text-[#222831]">Your wishlist is empty</h2>
          <p className="text-xs text-gray-500">Tap the heart icon on any product to save it here.</p>
          <Link
            href="/shop"
            className="inline-block mt-2 px-6 py-2.5 rounded-lg text-white text-sm font-bold"
            style={{ backgroundColor: "var(--primary-color)" }}
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
