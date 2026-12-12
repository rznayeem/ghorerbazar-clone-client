"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function MobileSearchDialog() {
  const router = useRouter();
  const { mobileSearchOpen, setMobileSearchOpen } = useStore();
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setMobileSearchOpen(false);
    router.push(`/search/product?keyword=${encodeURIComponent(query.trim())}`);
  };

  return (
    <Dialog open={mobileSearchOpen} onOpenChange={setMobileSearchOpen}>
      <DialogContent className="max-w-md p-0">
        <DialogHeader className="bg-[#1e1e1e] text-white">
          <DialogTitle className="text-sm text-white">Search Adi Swad Products</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="p-4 flex gap-2">
          <Input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search honey, mustard oil, desi ghee..."
            className="flex-1"
          />
          <Button type="submit" variant="primary">
            Go
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
