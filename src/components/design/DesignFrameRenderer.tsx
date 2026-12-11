"use client";

import React from "react";
import Link from "next/link";
import { formatTaka, resolveImageUrl } from "@/lib/api";
import {
  type DesignElement,
  type DesignFrame,
  type DesignMode,
  type DesignProduct,
  SHADOWS,
  frameSize,
  hasMobileLayout,
  isHiddenIn,
  resolveBox,
  resolveFontSize,
} from "@/lib/design";

/** Converts artboard pixels to container-query width units so the frame scales 1:1 at any width. */
const cq = (px: number, frameWidth: number) => `${((px / frameWidth) * 100).toFixed(4)}cqw`;

function ElementContent({
  el,
  frameWidth,
  fontSize,
  product,
}: {
  el: DesignElement;
  frameWidth: number;
  fontSize: number;
  product?: DesignProduct;
}) {
  const radius = el.type === "ellipse" ? "50%" : cq(el.radius || 0, frameWidth);
  const border = el.strokeWidth ? `${cq(el.strokeWidth, frameWidth)} solid ${el.stroke || "#000"}` : undefined;
  const typo: React.CSSProperties = {
    fontSize: cq(fontSize, frameWidth),
    fontWeight: el.fontWeight || 400,
    fontFamily: el.fontFamily,
    color: el.color || "#1e1e1e",
    textAlign: el.align || "left",
    lineHeight: el.lineHeight || 1.25,
    letterSpacing: el.letterSpacing ? `${el.letterSpacing}em` : undefined,
    fontStyle: el.italic ? "italic" : undefined,
    textTransform: el.uppercase ? "uppercase" : undefined,
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
  };
  const shell: React.CSSProperties = {
    width: "100%",
    height: "100%",
    background: el.fill || "transparent",
    borderRadius: radius,
    border,
    boxShadow: SHADOWS[el.shadow || "none"],
    overflow: "hidden",
    boxSizing: "border-box",
  };

  switch (el.type) {
    case "text":
      return <div style={{ ...shell, ...typo }}>{el.text}</div>;
    case "button":
    case "badge":
      return (
        <div
          style={{
            ...shell,
            ...typo,
            display: "flex",
            alignItems: "center",
            justifyContent: el.align === "left" ? "flex-start" : el.align === "right" ? "flex-end" : "center",
            padding: `0 ${cq(12, frameWidth)}`,
            whiteSpace: "nowrap",
          }}
        >
          {el.text}
        </div>
      );
    case "image":
      return (
        <div style={shell}>
          {el.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={resolveImageUrl(el.src)}
              alt={el.name}
              draggable={false}
              style={{ width: "100%", height: "100%", objectFit: el.fit || "cover", display: "block" }}
            />
          ) : null}
        </div>
      );
    case "product": {
      const p = product;
      const save = p?.regularPrice && p.regularPrice > p.price ? Math.round(((p.regularPrice - p.price) / p.regularPrice) * 100) : 0;
      return (
        <div style={{ ...shell, display: "flex", flexDirection: "column", containerType: "inline-size" }}>
          <div style={{ position: "relative", flex: "1 1 62%", background: "#f6f6f6", overflow: "hidden" }}>
            {p ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={resolveImageUrl(p.thumbnail)}
                alt={p.name}
                draggable={false}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            ) : (
              <div
                style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#9ca3af", fontSize: "7cqw", fontWeight: 700 }}
              >
                Bind a product
              </div>
            )}
            {save > 0 && (
              <span
                style={{ position: "absolute", top: "4cqw", left: "4cqw", background: "#ff3f33", color: "#fff", fontWeight: 800, fontSize: "4.5cqw", padding: "1cqw 3cqw", borderRadius: "99cqw" }}
              >
                Save {save}%
              </span>
            )}
          </div>
          <div style={{ padding: "5cqw", display: "flex", flexDirection: "column", gap: "2cqw" }}>
            <div style={{ fontSize: "6cqw", fontWeight: 700, color: "#1e1e1e", lineHeight: 1.2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {p?.name || "Product name"}
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "3cqw" }}>
              <span style={{ fontSize: "7.5cqw", fontWeight: 800, color: "#ff9149" }}>{p ? formatTaka(p.price) : "৳0"}</span>
              {p?.regularPrice && p.regularPrice > p.price ? (
                <span style={{ fontSize: "5cqw", color: "#9ca3af", textDecoration: "line-through" }}>{formatTaka(p.regularPrice)}</span>
              ) : null}
            </div>
          </div>
        </div>
      );
    }
    default:
      return <div style={shell} />;
  }
}

export function DesignFrameRenderer({
  frame,
  mode = "desktop",
  products = [],
  interactive = true,
  showHidden = false,
  className = "",
}: {
  frame: DesignFrame;
  mode?: DesignMode;
  products?: DesignProduct[];
  interactive?: boolean;
  showHidden?: boolean;
  className?: string;
}) {
  const { w, h } = frameSize(frame, mode);
  const productMap = new Map(products.map((p) => [p.id, p]));

  return (
    <div
      className={className}
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: `${w} / ${h}`,
        containerType: "inline-size",
        background: frame.background || "#ffffff",
        backgroundImage: frame.bgImage ? `url(${resolveImageUrl(frame.bgImage)})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
        overflow: "hidden",
      }}
    >
      {frame.elements.map((el) => {
        if (!showHidden && isHiddenIn(el, mode)) return null;
        const box = resolveBox(el, frame, mode);
        const style: React.CSSProperties = {
          position: "absolute",
          left: `${(box.x / w) * 100}%`,
          top: `${(box.y / h) * 100}%`,
          width: `${(box.w / w) * 100}%`,
          height: `${(box.h / h) * 100}%`,
          transform: box.rotation ? `rotate(${box.rotation}deg)` : undefined,
          opacity: el.opacity ?? 1,
        };
        const content = (
          <ElementContent
            el={el}
            frameWidth={w}
            fontSize={resolveFontSize(el, frame, mode)}
            product={el.productId ? productMap.get(el.productId) : undefined}
          />
        );
        const href = el.href || (el.type === "product" && el.productId ? `/products/${productMap.get(el.productId)?.slug || ""}` : "");
        return (
          <div key={el.id} style={style}>
            {interactive && href ? (
              <Link href={href} style={{ display: "block", width: "100%", height: "100%" }}>
                {content}
              </Link>
            ) : (
              content
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Storefront wrapper: dedicated mobile artboard below md when the frame has a mobile layout. */
export function ResponsiveDesignFrame({
  frame,
  products,
  className = "",
}: {
  frame: DesignFrame;
  products?: DesignProduct[];
  className?: string;
}) {
  if (!hasMobileLayout(frame)) {
    return <DesignFrameRenderer frame={frame} products={products} className={className} />;
  }
  return (
    <>
      <div className={`hidden md:block ${className}`}>
        <DesignFrameRenderer frame={frame} products={products} mode="desktop" />
      </div>
      <div className={`md:hidden ${className}`}>
        <DesignFrameRenderer frame={frame} products={products} mode="mobile" />
      </div>
    </>
  );
}
