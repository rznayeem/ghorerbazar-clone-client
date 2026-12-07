"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Camera, RotateCw } from "lucide-react";
import { formatTaka, resolveImageUrl, uploadAdminImage } from "@/lib/api";
import type { HomepageSectionConfig, Product } from "@/types/store";
import { ResponsiveDesignFrame } from "@/components/design/DesignFrameRenderer";
import {
  type DesignElement,
  type DesignFrame,
  type DesignProduct,
  SHADOWS,
  isHiddenIn,
  newElementId,
  resolveBox,
  resolveFontSize,
} from "@/lib/design";

interface SnapGuides {
  x: number[];
  y: number[];
  hud?: string;
}

/**
 * Figma Pro Inline Freeform Canvas:
 * - 8 resize handles (nw, n, ne, e, se, s, sw, w)
 * - Top rotation handle with 0/45/90 degree snap
 * - Smart magenta alignment/center snap guides + live X,Y / WxH HUD
 * - Keyboard nudging (Arrows = 1px, Shift+Arrows = 10px, Delete = remove, Ctrl+D = duplicate)
 * - Hover photo swap & live double-click inline text editing
 */
export default function InlineFreeformCanvas({
  sec,
  editable,
  viewportMode = "desktop",
  products,
  selectedElementId,
  onSelectElement,
  onUpdateSection,
}: {
  sec: HomepageSectionConfig;
  editable?: boolean;
  viewportMode?: "desktop" | "tablet" | "mobile";
  products: Product[];
  selectedElementId?: string | null;
  onSelectElement?: (id: string | null) => void;
  onUpdateSection?: (patch: Partial<HomepageSectionConfig>) => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [guides, setGuides] = useState<SnapGuides>({ x: [], y: [] });
  const [editingTextId, setEditingTextId] = useState<string | null>(null);

  const elements = useMemo(
    () => (Array.isArray(sec.freeformElements) ? (sec.freeformElements as unknown as DesignElement[]) : []),
    [sec.freeformElements]
  );

  const syntheticFrame: DesignFrame = useMemo(
    () => ({
      id: 0,
      name: sec.title || "Custom Canvas",
      slug: sec.id,
      width: 1200,
      height: sec.canvasHeight || 440,
      mobileHeight: sec.mobileCanvasHeight || 580,
      background: sec.bgGradient || sec.bgColor || "#FFF2EA",
      bgImage: sec.bgImage || null,
      elements,
      isPublished: true,
    }),
    [elements, sec.bgColor, sec.bgGradient, sec.bgImage, sec.canvasHeight, sec.id, sec.mobileCanvasHeight, sec.title]
  );

  const designProducts: DesignProduct[] = useMemo(
    () =>
      products.map((p) => ({
        id: p.id,
        name: p.name,
        slug: p.slug,
        price: p.price,
        regularPrice: p.regularPrice,
        thumbnail: p.thumbnail,
        stock: p.stock,
      })),
    [products]
  );

  const mode = viewportMode === "mobile" ? "mobile" : "desktop";
  const frameW = mode === "mobile" ? 390 : 1200;
  const frameH = mode === "mobile" ? syntheticFrame.mobileHeight : syntheticFrame.height;

  // Keyboard shortcuts for Figma-level precision: Arrows, Shift+Arrows, Delete, Ctrl+D
  useEffect(() => {
    if (!editable || !selectedElementId || !onUpdateSection || editingTextId) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) {
        return;
      }
      const target = elements.find((el) => el.id === selectedElementId);
      if (!target) return;

      if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        if (target.locked) return;
        onUpdateSection({
          freeformElements: elements.filter((el) => el.id !== selectedElementId) as unknown as Record<string, unknown>[],
        });
        onSelectElement?.(null);
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "d") {
        e.preventDefault();
        const clone: DesignElement = {
          ...JSON.parse(JSON.stringify(target)),
          id: newElementId(),
          name: `${target.name} Copy`,
          x: target.x + 24,
          y: target.y + 24,
        };
        onUpdateSection({
          freeformElements: [...elements, clone] as unknown as Record<string, unknown>[],
        });
        onSelectElement?.(clone.id);
        return;
      }

      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        if (target.locked) return;
        e.preventDefault();
        const step = e.shiftKey ? 10 : 1;
        const dx = e.key === "ArrowLeft" ? -step : e.key === "ArrowRight" ? step : 0;
        const dy = e.key === "ArrowUp" ? -step : e.key === "ArrowDown" ? step : 0;
        const box = resolveBox(target, syntheticFrame, mode);
        const nx = box.x + dx;
        const ny = box.y + dy;
        onUpdateSection({
          freeformElements: elements.map((item) => {
            if (item.id !== target.id) return item;
            if (mode === "mobile") return { ...item, mobile: { ...item.mobile, ...box, x: nx, y: ny } };
            return { ...item, x: nx, y: ny };
          }) as unknown as Record<string, unknown>[],
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [editable, editingTextId, elements, mode, onSelectElement, onUpdateSection, selectedElementId, syntheticFrame]);

  if (!editable || !onUpdateSection) {
    return (
      <div style={{ borderRadius: sec.borderRadius ?? 20 }} className="overflow-hidden">
        <ResponsiveDesignFrame frame={syntheticFrame} products={designProducts} />
      </div>
    );
  }

  const prodMap = new Map(designProducts.map((p) => [p.id, p]));
  const commitEls = (next: DesignElement[]) => {
    onUpdateSection({ freeformElements: next as unknown as Record<string, unknown>[] });
  };

  const startDrag = (e: React.MouseEvent, el: DesignElement) => {
    e.stopPropagation();
    onSelectElement?.(el.id);
    if (el.locked || editingTextId === el.id || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const scale = rect.width / frameW;
    const startX = e.clientX;
    const startY = e.clientY;
    const startBox = resolveBox(el, syntheticFrame, mode);

    // Build snap targets from artboard center + sibling element edges/centers
    const xTargets = [0, frameW / 2, frameW];
    const yTargets = [0, frameH / 2, frameH];
    for (const sib of elements) {
      if (sib.id === el.id || isHiddenIn(sib, mode)) continue;
      const b = resolveBox(sib, syntheticFrame, mode);
      xTargets.push(b.x, b.x + b.w / 2, b.x + b.w);
      yTargets.push(b.y, b.y + b.h / 2, b.y + b.h);
    }

    const onMove = (ev: MouseEvent) => {
      const dx = (ev.clientX - startX) / scale;
      const dy = (ev.clientY - startY) / scale;
      let nx = Math.round(startBox.x + dx);
      let ny = Math.round(startBox.y + dy);
      const gx: number[] = [];
      const gy: number[] = [];
      const SNAP = 6;

      // Snap left, center, right
      for (const tx of xTargets) {
        if (Math.abs(nx - tx) <= SNAP) {
          nx = Math.round(tx);
          gx.push(tx);
          break;
        }
        if (Math.abs(nx + startBox.w / 2 - tx) <= SNAP) {
          nx = Math.round(tx - startBox.w / 2);
          gx.push(tx);
          break;
        }
        if (Math.abs(nx + startBox.w - tx) <= SNAP) {
          nx = Math.round(tx - startBox.w);
          gx.push(tx);
          break;
        }
      }

      // Snap top, middle, bottom
      for (const ty of yTargets) {
        if (Math.abs(ny - ty) <= SNAP) {
          ny = Math.round(ty);
          gy.push(ty);
          break;
        }
        if (Math.abs(ny + startBox.h / 2 - ty) <= SNAP) {
          ny = Math.round(ty - startBox.h / 2);
          gy.push(ty);
          break;
        }
        if (Math.abs(ny + startBox.h - ty) <= SNAP) {
          ny = Math.round(ty - startBox.h);
          gy.push(ty);
          break;
        }
      }

      setGuides({ x: gx, y: gy, hud: `X: ${nx}  Y: ${ny}` });

      commitEls(
        elements.map((item) => {
          if (item.id !== el.id) return item;
          if (mode === "mobile") return { ...item, mobile: { ...item.mobile, ...startBox, x: nx, y: ny } };
          return { ...item, x: nx, y: ny };
        })
      );
    };

    const onUp = () => {
      setGuides({ x: [], y: [] });
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  type HandleDir = "nw" | "n" | "ne" | "e" | "se" | "s" | "sw" | "w";
  const startResize = (e: React.MouseEvent, el: DesignElement, dir: HandleDir) => {
    e.stopPropagation();
    e.preventDefault();
    if (el.locked || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const scale = rect.width / frameW;
    const startX = e.clientX;
    const startY = e.clientY;
    const sb = resolveBox(el, syntheticFrame, mode);

    const onMove = (ev: MouseEvent) => {
      const dx = (ev.clientX - startX) / scale;
      const dy = (ev.clientY - startY) / scale;
      let { x, y, w, h } = sb;
      if (dir.includes("e")) w = Math.max(20, Math.round(sb.w + dx));
      if (dir.includes("s")) h = Math.max(16, Math.round(sb.h + dy));
      if (dir.includes("w")) {
        const nw = Math.max(20, Math.round(sb.w - dx));
        x = Math.round(sb.x + (sb.w - nw));
        w = nw;
      }
      if (dir.includes("n")) {
        const nh = Math.max(16, Math.round(sb.h - dy));
        y = Math.round(sb.y + (sb.h - nh));
        h = nh;
      }
      setGuides({ x: [], y: [], hud: `${w} × ${h} px` });
      commitEls(
        elements.map((item) => {
          if (item.id !== el.id) return item;
          if (mode === "mobile") return { ...item, mobile: { ...item.mobile, x, y, w, h } };
          return { ...item, x, y, w, h };
        })
      );
    };
    const onUp = () => {
      setGuides({ x: [], y: [] });
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  const startRotate = (e: React.MouseEvent, el: DesignElement) => {
    e.stopPropagation();
    e.preventDefault();
    if (el.locked || !stageRef.current) return;
    const stageRect = stageRef.current.getBoundingClientRect();
    const box = resolveBox(el, syntheticFrame, mode);
    const cx = stageRect.left + ((box.x + box.w / 2) / frameW) * stageRect.width;
    const cy = stageRect.top + ((box.y + box.h / 2) / frameH) * stageRect.height;

    const onMove = (ev: MouseEvent) => {
      let deg = Math.round((Math.atan2(ev.clientY - cy, ev.clientX - cx) * 180) / Math.PI + 90);
      for (const snapDeg of [-180, -135, -90, -45, 0, 45, 90, 135, 180]) {
        if (Math.abs(deg - snapDeg) <= 4) deg = snapDeg;
      }
      setGuides({ x: [], y: [], hud: `${deg}°` });
      commitEls(
        elements.map((item) => {
          if (item.id !== el.id) return item;
          if (mode === "mobile") return { ...item, mobile: { ...item.mobile, ...box, rotation: deg } };
          return { ...item, rotation: deg };
        })
      );
    };
    const onUp = () => {
      setGuides({ x: [], y: [] });
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  const cq = (px: number) => `${((px / frameW) * 100).toFixed(3)}cqw`;

  return (
    <div
      ref={stageRef}
      onClick={() => {
        onSelectElement?.(null);
        setEditingTextId(null);
      }}
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: `${frameW} / ${frameH}`,
        containerType: "inline-size",
        background: syntheticFrame.background,
        backgroundImage: syntheticFrame.bgImage ? `url(${resolveImageUrl(syntheticFrame.bgImage)})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderRadius: sec.borderRadius ?? 20,
      }}
      className="overflow-hidden select-none"
    >
      {/* Smart Figma Snap Guides */}
      {guides.x.map((gx, i) => (
        <div
          key={`gx-${i}`}
          style={{ left: `${(gx / frameW) * 100}%` }}
          className="pointer-events-none absolute top-0 bottom-0 w-px bg-[#f43f5e] z-40"
        />
      ))}
      {guides.y.map((gy, i) => (
        <div
          key={`gy-${i}`}
          style={{ top: `${(gy / frameH) * 100}%` }}
          className="pointer-events-none absolute left-0 right-0 h-px bg-[#f43f5e] z-40"
        />
      ))}
      {guides.hud && (
        <div className="pointer-events-none absolute top-3 right-3 z-50 px-2.5 py-1 rounded-md bg-[#0f172a]/90 text-white font-mono text-[11px] font-bold shadow">
          {guides.hud}
        </div>
      )}

      {elements.map((el) => {
        if (isHiddenIn(el, mode)) return null;
        const box = resolveBox(el, syntheticFrame, mode);
        const fSize = resolveFontSize(el, syntheticFrame, mode);
        const isSel = selectedElementId === el.id;
        const isTyping = editingTextId === el.id;
        const p = el.productId ? prodMap.get(el.productId) : undefined;

        return (
          <div
            key={el.id}
            onMouseDown={(e) => startDrag(e, el)}
            onClick={(e) => {
              e.stopPropagation();
              onSelectElement?.(el.id);
            }}
            onDoubleClick={(e) => {
              e.stopPropagation();
              if (el.type === "text" || el.type === "button" || el.type === "badge") {
                setEditingTextId(el.id);
              }
            }}
            style={{
              position: "absolute",
              left: `${(box.x / frameW) * 100}%`,
              top: `${(box.y / frameH) * 100}%`,
              width: `${(box.w / frameW) * 100}%`,
              height: `${(box.h / frameH) * 100}%`,
              transform: box.rotation ? `rotate(${box.rotation}deg)` : undefined,
              opacity: el.opacity ?? 1,
            }}
            className={`group/el ${el.locked ? "cursor-not-allowed" : isTyping ? "cursor-text" : "cursor-move"} ${
              isSel ? "ring-2 ring-[#0d99ff] z-20" : "hover:ring-1 hover:ring-[#0d99ff]/70"
            }`}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                background: el.fill || "transparent",
                borderRadius: el.type === "ellipse" ? "50%" : cq(el.radius || 0),
                border: el.strokeWidth ? `${cq(el.strokeWidth)} solid ${el.stroke || "#000"}` : undefined,
                boxShadow: SHADOWS[el.shadow || "none"],
                overflow: "hidden",
              }}
            >
              {(el.type === "text" || el.type === "button" || el.type === "badge") && (
                <div
                  contentEditable={isSel}
                  suppressContentEditableWarning
                  onMouseDown={(e) => {
                    if (isTyping) e.stopPropagation();
                  }}
                  onBlur={(e) => {
                    const txt = e.currentTarget.innerText;
                    commitEls(elements.map((it) => (it.id === el.id ? { ...it, text: txt } : it)));
                    setEditingTextId(null);
                  }}
                  style={{
                    width: "100%",
                    height: "100%",
                    fontSize: cq(fSize),
                    fontWeight: el.fontWeight || 700,
                    fontFamily: el.fontFamily,
                    fontStyle: el.italic ? "italic" : undefined,
                    textTransform: el.uppercase ? "uppercase" : undefined,
                    letterSpacing: el.letterSpacing ? `${el.letterSpacing}em` : undefined,
                    color: el.color || "#222831",
                    textAlign: el.align || "left",
                    lineHeight: el.lineHeight || 1.2,
                    whiteSpace: el.type === "text" ? "pre-wrap" : "nowrap",
                    display: el.type === "text" ? "block" : "flex",
                    alignItems: "center",
                    justifyContent:
                      el.align === "left" ? "flex-start" : el.align === "right" ? "flex-end" : "center",
                    padding: el.type === "text" ? 0 : `0 ${cq(12)}`,
                    outline: "none",
                  }}
                >
                  {el.text}
                </div>
              )}

              {el.type === "image" && (
                <div className="relative w-full h-full">
                  {el.src ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={resolveImageUrl(el.src)}
                      alt={el.name}
                      draggable={false}
                      style={{ width: "100%", height: "100%", objectFit: el.fit || "cover" }}
                    />
                  ) : null}
                  {isSel && !el.locked && (
                    <label
                      onMouseDown={(e) => e.stopPropagation()}
                      onClick={(e) => e.stopPropagation()}
                      className="absolute bottom-2 right-2 px-2 py-1 rounded bg-black/80 hover:bg-[#f48721] text-white text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer shadow"
                    >
                      <Camera className="w-3 h-3" /> Upload
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (ev) => {
                          const f = ev.target.files?.[0];
                          if (!f) return;
                          const url = await uploadAdminImage(f, "banners");
                          commitEls(elements.map((it) => (it.id === el.id ? { ...it, src: url } : it)));
                        }}
                      />
                    </label>
                  )}
                </div>
              )}

              {el.type === "product" && (
                <div className="w-full h-full flex flex-col bg-white">
                  <div className="flex-1 bg-gray-100 overflow-hidden">
                    {p ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={resolveImageUrl(p.thumbnail)}
                        alt={p.name}
                        draggable={false}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs font-bold">
                        Select Product in Sidebar →
                      </div>
                    )}
                  </div>
                  <div className="p-2.5">
                    <div className="text-xs font-bold text-[#222831] truncate">{p?.name || "Product Card"}</div>
                    <div className="text-sm font-extrabold text-[#f48721]">{p ? formatTaka(p.price) : "৳0"}</div>
                  </div>
                </div>
              )}
            </div>

            {/* 8-Point Resize Handles + Top Rotation Handle */}
            {isSel && !el.locked && (
              <>
                <button
                  type="button"
                  title="Drag to rotate"
                  onMouseDown={(e) => startRotate(e, el)}
                  className="absolute -top-6 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white border border-[#0d99ff] text-[#0d99ff] flex items-center justify-center shadow cursor-grab"
                >
                  <RotateCw className="w-3 h-3" />
                </button>
                {(
                  [
                    ["nw", "-top-1.5 -left-1.5 cursor-nwse-resize"],
                    ["n", "-top-1.5 left-1/2 -translate-x-1/2 cursor-ns-resize"],
                    ["ne", "-top-1.5 -right-1.5 cursor-nesw-resize"],
                    ["e", "top-1/2 -right-1.5 -translate-y-1/2 cursor-ew-resize"],
                    ["se", "-bottom-1.5 -right-1.5 cursor-nwse-resize"],
                    ["s", "-bottom-1.5 left-1/2 -translate-x-1/2 cursor-ns-resize"],
                    ["sw", "-bottom-1.5 -left-1.5 cursor-nesw-resize"],
                    ["w", "top-1/2 -left-1.5 -translate-y-1/2 cursor-ew-resize"],
                  ] as const
                ).map(([dir, posCls]) => (
                  <div
                    key={dir}
                    onMouseDown={(e) => startResize(e, el, dir)}
                    className={`absolute w-2.5 h-2.5 bg-white border-2 border-[#0d99ff] rounded-xs shadow ${posCls}`}
                  />
                ))}
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
