"use client";

import React, { useState } from "react";
import { ZoomIn } from "lucide-react";
import { formatTaka } from "@/lib/formatters";
import SafeImage from "@/components/storefront/SafeImage";
import { Badge } from "@/components/ui/badge";

interface ProductGalleryProps {
  productName: string;
  images: string[];
  activeImage: string;
  overrideImage?: string | null;
  saveAmount: number;
  onSelectImage: (img: string) => void;
}

export default function ProductGallery({
  productName,
  images,
  activeImage,
  overrideImage,
  saveAmount,
  onSelectImage,
}: ProductGalleryProps) {
  const [zoomActive, setZoomActive] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });

  const displaySrc = overrideImage || activeImage || images[0];

  return (
    <div className="lg:col-span-5 space-y-3">
      <div
        className="aspect-square rounded-2xl overflow-hidden bg-[#fdf6ee] border border-[#ede2d6] relative cursor-zoom-in"
        onMouseEnter={() => setZoomActive(true)}
        onMouseLeave={() => setZoomActive(false)}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          setZoomPos({ x, y });
        }}
      >
        <SafeImage
          src={displaySrc}
          alt={productName}
          className="w-full h-full object-cover transition-transform duration-150"
          style={
            zoomActive
              ? { transform: "scale(1.85)", transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` }
              : undefined
          }
        />
        {saveAmount > 0 ? (
          <Badge variant="primary" className="absolute top-3 left-3 px-3 py-1 text-xs shadow">
            Save {formatTaka(saveAmount)}
          </Badge>
        ) : null}
        <span className="absolute bottom-3 right-3 bg-black/60 text-white text-[10px] font-semibold px-2.5 py-1 rounded-full inline-flex items-center gap-1">
          <ZoomIn className="w-3 h-3" /> Hover to zoom
        </span>
      </div>

      {images.length > 1 ? (
        <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
          {images.map((img, i) => (
            <button
              key={img || i}
              type="button"
              onClick={() => onSelectImage(img)}
              className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-colors ${
                activeImage === img
                  ? "border-[var(--primary-color)]"
                  : "border-[#ede2d6] hover:border-[#ff9149]/60"
              }`}
            >
              <SafeImage src={img} alt={`${productName} thumbnail ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
