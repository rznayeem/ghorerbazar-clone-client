"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  Camera,
  Clock,
  Code2,
  Copy,
  Heading2,
  Image as ImageIcon,
  Minus,
  Plus,
  Send,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Type,
  Video,
} from "lucide-react";
import type { ColumnWidgetItem, ColumnWidgetType, HomepageSectionConfig, PageColumnSlot, Product } from "@/types/store";
import { uploadAdminImage } from "@/lib/api";
import SafeImage from "@/components/storefront/SafeImage";
import ProductCard from "@/components/storefront/ProductCard";

const WIDGET_PALETTE: { type: ColumnWidgetType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { type: "heading", label: "Heading", icon: Heading2 },
  { type: "text", label: "Rich Text", icon: Type },
  { type: "image", label: "Photo", icon: ImageIcon },
  { type: "button", label: "Button", icon: Send },
  { type: "product", label: "Live Product", icon: ShoppingBag },
  { type: "icon_box", label: "Icon Feature", icon: ShieldCheck },
  { type: "video", label: "YouTube Video", icon: Video },
  { type: "countdown", label: "Countdown", icon: Clock },
  { type: "divider", label: "Divider / Space", icon: Minus },
  { type: "html", label: "Custom HTML", icon: Code2 },
];

export function makeDefaultWidget(type: ColumnWidgetType, defaultProductId?: number): ColumnWidgetItem {
  const id = `w-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`;
  switch (type) {
    case "heading":
      return { id, type, title: "Click to Edit Column Heading", fontSize: 24, fontWeight: 800, color: "#1e1e1e", align: "left" };
    case "text":
      return {
        id,
        type,
        content: "<p>Click directly on this paragraph to write your content, highlight words to format, or add bullet points.</p>",
        fontSize: 14,
        color: "#4b5563",
        align: "left",
      };
    case "image":
      return {
        id,
        type,
        imageUrl: "/media/banners/y7Wvj1794204237-light-1000x400.png",
        height: 220,
        borderRadius: 14,
      };
    case "button":
      return {
        id,
        type,
        title: "Shop Collection →",
        href: "/shop",
        buttonVariant: "primary",
        align: "left",
        borderRadius: 10,
      };
    case "product":
      return { id, type, productId: defaultProductId };
    case "icon_box":
      return {
        id,
        type,
        title: "100% Pure & Lab Certified",
        content: "Zero chemicals, zero added sugar, sourced directly from rural farms.",
        bgColor: "#FFF4EB",
        borderRadius: 14,
      };
    case "video":
      return { id, type, href: "https://www.youtube.com/embed/dQw4w9WgXcQ", height: 220, borderRadius: 14 };
    case "countdown":
      return {
        id,
        type,
        title: "Offer Ends In:",
        countdownEndsAt: new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 16),
      };
    case "divider":
      return { id, type, height: 24 };
    case "html":
      return {
        id,
        type,
        content: '<div style="padding:12px;background:#f8fafc;border-radius:10px;font-size:13px;">Custom HTML / Embed Box</div>',
      };
  }
}

export function layoutColumnWidths(layout: HomepageSectionConfig["columnLayout"]): number[] {
  switch (layout) {
    case "100":
      return [100];
    case "66-33":
      return [66.66, 33.34];
    case "33-66":
      return [33.34, 66.66];
    case "33-33-33":
      return [33.33, 33.33, 33.34];
    case "25-50-25":
      return [25, 50, 25];
    case "25-25-25-25":
      return [25, 25, 25, 25];
    case "50-50":
    default:
      return [50, 50];
  }
}

export default function CustomColumnsSection({
  sec,
  editable,
  products,
  primaryColor,
  selectedWidgetRef,
  onSelectWidget,
  onSelectProduct,
  onUpdateSection,
}: {
  sec: HomepageSectionConfig;
  editable?: boolean;
  products: Product[];
  primaryColor: string;
  selectedWidgetRef?: { colId: string; widgetId: string } | null;
  onSelectWidget?: (ref: { colId: string; widgetId: string } | null) => void;
  onSelectProduct?: (p: Product) => void;
  onUpdateSection?: (patch: Partial<HomepageSectionConfig>) => void;
}) {
  const [openAddMenuCol, setOpenAddMenuCol] = useState<string | null>(null);
  const widths = layoutColumnWidths(sec.columnLayout);

  // Ensure columnSlots matches width count
  const slots: PageColumnSlot[] = widths.map((w, idx) => {
    const existing = sec.columnSlots?.[idx];
    return existing
      ? { ...existing, widthPct: w }
      : { id: `col-${idx + 1}`, widthPct: w, widgets: [] };
  });

  const commitSlots = (nextSlots: PageColumnSlot[]) => {
    onUpdateSection?.({ columnSlots: nextSlots });
  };

  const patchWidget = (colIdx: number, wIdx: number, patch: Partial<ColumnWidgetItem>) => {
    const next = slots.map((c, ci) =>
      ci !== colIdx
        ? c
        : {
            ...c,
            widgets: c.widgets.map((w, wi) => (wi === wIdx ? { ...w, ...patch } : w)),
          }
    );
    commitSlots(next);
  };

  const moveWidget = (colIdx: number, wIdx: number, dir: -1 | 1) => {
    const target = wIdx + dir;
    const list = slots[colIdx]?.widgets || [];
    if (target < 0 || target >= list.length) return;
    const copy = [...list];
    const [m] = copy.splice(wIdx, 1);
    copy.splice(target, 0, m);
    commitSlots(slots.map((c, ci) => (ci === colIdx ? { ...c, widgets: copy } : c)));
  };

  const duplicateWidget = (colIdx: number, wIdx: number) => {
    const list = slots[colIdx]?.widgets || [];
    const src = list[wIdx];
    if (!src) return;
    const clone: ColumnWidgetItem = {
      ...JSON.parse(JSON.stringify(src)),
      id: `w-${Date.now().toString(36)}`,
    };
    const nextList = [...list.slice(0, wIdx + 1), clone, ...list.slice(wIdx + 1)];
    commitSlots(slots.map((c, ci) => (ci === colIdx ? { ...c, widgets: nextList } : c)));
    onSelectWidget?.({ colId: slots[colIdx].id, widgetId: clone.id });
  };

  const removeWidget = (colIdx: number, wIdx: number) => {
    const nextList = (slots[colIdx]?.widgets || []).filter((_, i) => i !== wIdx);
    commitSlots(slots.map((c, ci) => (ci === colIdx ? { ...c, widgets: nextList } : c)));
    onSelectWidget?.(null);
  };

  const addWidgetToColumn = (colIdx: number, type: ColumnWidgetType) => {
    const nw = makeDefaultWidget(type, products[0]?.id);
    const next = slots.map((c, ci) => (ci === colIdx ? { ...c, widgets: [...c.widgets, nw] } : c));
    commitSlots(next);
    setOpenAddMenuCol(null);
    onSelectWidget?.({ colId: slots[colIdx].id, widgetId: nw.id });
  };

  const gap = sec.columnGap ?? 20;
  const prodMap = new Map(products.map((p) => [p.id, p]));

  return (
    <div
      style={{
        backgroundColor: sec.bgColor || "transparent",
        backgroundImage: sec.bgGradient || undefined,
        borderRadius: sec.borderRadius !== undefined ? `${sec.borderRadius}px` : undefined,
        padding: sec.innerPadding !== undefined ? `${sec.innerPadding}px` : undefined,
      }}
    >
      <div className="flex flex-col lg:flex-row" style={{ gap: `${gap}px` }}>
        {slots.map((col, colIdx) => {
          const vAlign =
            col.verticalAlign === "center"
              ? "justify-center"
              : col.verticalAlign === "bottom"
                ? "justify-end"
                : "justify-start";
          return (
            <div
              key={col.id}
              style={{
                flexBasis: `${col.widthPct || 50}%`,
                backgroundColor: col.bgColor || "transparent",
                padding: col.padding !== undefined ? `${col.padding}px` : undefined,
                borderRadius: col.borderRadius !== undefined ? `${col.borderRadius}px` : "14px",
              }}
              className={`flex-1 min-w-0 flex flex-col gap-3.5 ${vAlign} ${
                editable ? "border border-dashed border-gray-300/90 p-3 bg-white/40 hover:border-[#ff9149]" : ""
              }`}
            >
              {col.widgets.map((w, wIdx) => {
                const isWidgetSel =
                  editable && selectedWidgetRef?.colId === col.id && selectedWidgetRef?.widgetId === w.id;
                const alignCls =
                  w.align === "center" ? "text-center" : w.align === "right" ? "text-right" : "text-left";
                const boundProduct = w.productId ? prodMap.get(w.productId) || products[0] : products[0];

                return (
                  <div
                    key={w.id}
                    onClick={(e) => {
                      if (!editable) return;
                      e.stopPropagation();
                      onSelectWidget?.({ colId: col.id, widgetId: w.id });
                    }}
                    className={`relative group/wdg rounded-xl transition ${
                      editable
                        ? isWidgetSel
                          ? "ring-2 ring-[#0d99ff] bg-blue-50/20"
                          : "hover:ring-1 hover:ring-[#ff9149]/70"
                        : ""
                    }`}
                  >
                    {/* Mini Widget Toolbar */}
                    {editable && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className={`absolute -top-3 right-2 z-30 flex items-center gap-0.5 bg-[#0f172a] text-white px-2 py-0.5 rounded-full text-[10px] font-bold shadow transition ${
                          isWidgetSel ? "opacity-100" : "opacity-0 group-hover/wdg:opacity-100"
                        }`}
                      >
                        <span className="text-[#ff9149] uppercase mr-1">{w.type}</span>
                        <button type="button" onClick={() => moveWidget(colIdx, wIdx, -1)} className="p-0.5 hover:text-[#ff9149]">
                          <ArrowUp className="w-3 h-3" />
                        </button>
                        <button type="button" onClick={() => moveWidget(colIdx, wIdx, 1)} className="p-0.5 hover:text-[#ff9149]">
                          <ArrowDown className="w-3 h-3" />
                        </button>
                        <button type="button" onClick={() => duplicateWidget(colIdx, wIdx)} className="p-0.5 hover:text-[#ff9149]">
                          <Copy className="w-3 h-3" />
                        </button>
                        <button type="button" onClick={() => removeWidget(colIdx, wIdx)} className="p-0.5 text-rose-300 hover:text-rose-400">
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    )}

                    {/* WIDGET RENDERERS */}
                    {w.type === "heading" &&
                      (editable ? (
                        <h3
                          contentEditable
                          suppressContentEditableWarning
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectWidget?.({ colId: col.id, widgetId: w.id });
                          }}
                          onBlur={(e) => patchWidget(colIdx, wIdx, { title: e.currentTarget.innerHTML })}
                          dangerouslySetInnerHTML={{ __html: w.title || "Heading" }}
                          style={{
                            fontSize: w.fontSize ? `${w.fontSize}px` : "24px",
                            fontWeight: w.fontWeight || 800,
                            color: w.color || "#1e1e1e",
                          }}
                          className={`${alignCls} leading-tight outline-none cursor-text`}
                        />
                      ) : (
                        <h3
                          dangerouslySetInnerHTML={{ __html: w.title || "" }}
                          style={{
                            fontSize: w.fontSize ? `${w.fontSize}px` : "24px",
                            fontWeight: w.fontWeight || 800,
                            color: w.color || "#1e1e1e",
                          }}
                          className={`${alignCls} leading-tight`}
                        />
                      ))}

                    {w.type === "text" &&
                      (editable ? (
                        <div
                          contentEditable
                          suppressContentEditableWarning
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectWidget?.({ colId: col.id, widgetId: w.id });
                          }}
                          onBlur={(e) => patchWidget(colIdx, wIdx, { content: e.currentTarget.innerHTML })}
                          dangerouslySetInnerHTML={{ __html: w.content || "<p>Write text...</p>" }}
                          style={{ fontSize: w.fontSize ? `${w.fontSize}px` : "14px", color: w.color || "#4b5563" }}
                          className={`gb-rich-html ${alignCls} leading-relaxed outline-none cursor-text`}
                        />
                      ) : (
                        <div
                          dangerouslySetInnerHTML={{ __html: w.content || "" }}
                          style={{ fontSize: w.fontSize ? `${w.fontSize}px` : "14px", color: w.color || "#4b5563" }}
                          className={`gb-rich-html ${alignCls} leading-relaxed`}
                        />
                      ))}

                    {w.type === "image" && (
                      <div
                        style={{
                          height: w.height ? `${w.height}px` : "220px",
                          borderRadius: w.borderRadius !== undefined ? `${w.borderRadius}px` : "14px",
                        }}
                        className="relative overflow-hidden bg-gray-100 group/wimg"
                      >
                        <SafeImage src={w.imageUrl} alt={w.title || ""} className="w-full h-full object-cover" />
                        {editable && (
                          <label
                            onClick={(e) => e.stopPropagation()}
                            className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg bg-black/80 hover:bg-[#ff9149] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer opacity-0 group-hover/wimg:opacity-100 transition shadow"
                          >
                            <Camera className="w-3.5 h-3.5" /> Change Photo
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={async (ev) => {
                                const f = ev.target.files?.[0];
                                if (!f) return;
                                const url = await uploadAdminImage(f, "banners");
                                patchWidget(colIdx, wIdx, { imageUrl: url });
                              }}
                            />
                          </label>
                        )}
                      </div>
                    )}

                    {w.type === "button" && (
                      <div className={alignCls}>
                        <Link
                          href={editable ? "#" : w.href || "/shop"}
                          onClick={(e) => editable && e.preventDefault()}
                          style={{
                            borderRadius: w.borderRadius !== undefined ? `${w.borderRadius}px` : "10px",
                            backgroundColor:
                              w.buttonVariant === "dark"
                                ? "#1e1e1e"
                                : w.buttonVariant === "outline"
                                  ? "transparent"
                                  : w.bgColor || primaryColor,
                            color: w.buttonVariant === "outline" ? w.color || primaryColor : w.color || "#ffffff",
                            border: w.buttonVariant === "outline" ? `2px solid ${w.color || primaryColor}` : undefined,
                          }}
                          className={`${w.fullWidth ? "w-full justify-center" : "inline-flex"} items-center px-5 py-2.5 text-xs sm:text-sm font-extrabold shadow-xs hover:opacity-95 transition`}
                        >
                          {editable ? (
                            <span
                              contentEditable
                              suppressContentEditableWarning
                              onClick={(e) => e.stopPropagation()}
                              onBlur={(e) => patchWidget(colIdx, wIdx, { title: e.currentTarget.innerText.trim() })}
                              className="outline-none cursor-text"
                            >
                              {w.title || "Button"}
                            </span>
                          ) : (
                            w.title || "Button"
                          )}
                        </Link>
                      </div>
                    )}

                    {w.type === "product" && boundProduct && (
                      <ProductCard
                        product={boundProduct}
                        editorInteractive={editable}
                        onEditorSelect={(prod) => {
                          onSelectWidget?.({ colId: col.id, widgetId: w.id });
                          onSelectProduct?.(prod);
                        }}
                      />
                    )}

                    {w.type === "icon_box" && (
                      <div
                        style={{
                          backgroundColor: w.bgColor || "#FFF4EB",
                          borderRadius: w.borderRadius !== undefined ? `${w.borderRadius}px` : "14px",
                        }}
                        className="p-4 flex items-start gap-3 border border-gray-200/60"
                      >
                        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-xs">
                          <ShieldCheck className="w-5 h-5" style={{ color: primaryColor }} />
                        </div>
                        <div className="space-y-1 min-w-0 flex-1">
                          {editable ? (
                            <>
                              <div
                                contentEditable
                                suppressContentEditableWarning
                                onClick={(e) => e.stopPropagation()}
                                onBlur={(e) => patchWidget(colIdx, wIdx, { title: e.currentTarget.innerText.trim() })}
                                className="font-extrabold text-sm text-[#1e1e1e] outline-none cursor-text"
                              >
                                {w.title}
                              </div>
                              <div
                                contentEditable
                                suppressContentEditableWarning
                                onClick={(e) => e.stopPropagation()}
                                onBlur={(e) => patchWidget(colIdx, wIdx, { content: e.currentTarget.innerText.trim() })}
                                className="text-xs text-gray-600 outline-none cursor-text"
                              >
                                {w.content}
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="font-extrabold text-sm text-[#1e1e1e]">{w.title}</div>
                              <div className="text-xs text-gray-600">{w.content}</div>
                            </>
                          )}
                        </div>
                      </div>
                    )}

                    {w.type === "video" && (
                      <div
                        style={{
                          height: w.height ? `${w.height}px` : "240px",
                          borderRadius: w.borderRadius !== undefined ? `${w.borderRadius}px` : "14px",
                        }}
                        className="overflow-hidden bg-black"
                      >
                        <iframe src={w.href} title={w.title || "Video"} className="w-full h-full" allowFullScreen />
                      </div>
                    )}

                    {w.type === "countdown" && (
                      <div className="p-3 rounded-xl bg-[#1e1e1e] text-white flex items-center justify-between gap-2 text-xs font-bold">
                        <span>{w.title || "Offer Ends Soon"}</span>
                        <span className="font-mono text-[#f8b400]">
                          {w.countdownEndsAt ? new Date(w.countdownEndsAt).toLocaleDateString() : "24h Left"}
                        </span>
                      </div>
                    )}

                    {w.type === "divider" && (
                      <div style={{ height: w.height || 24 }} className="flex items-center">
                        <div className="w-full border-t border-gray-200" />
                      </div>
                    )}

                    {w.type === "html" && (
                      <div dangerouslySetInnerHTML={{ __html: w.content || "" }} />
                    )}
                  </div>
                );
              })}

              {/* "+ Add Widget" Button Inside Every Column */}
              {editable && (
                <div className="relative pt-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenAddMenuCol(openAddMenuCol === col.id ? null : col.id);
                    }}
                    className="w-full py-2 rounded-xl border border-dashed border-gray-300 hover:border-[#ff9149] hover:bg-[#FFF4EB]/60 text-[11px] font-extrabold text-gray-600 hover:text-[#ff9149] inline-flex items-center justify-center gap-1 transition"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Widget to Column {colIdx + 1}
                  </button>

                  {openAddMenuCol === col.id && (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="mt-1.5 p-2 rounded-xl bg-white border border-gray-200 shadow-xl grid grid-cols-2 gap-1.5 z-40 relative"
                    >
                      {WIDGET_PALETTE.map((wp) => {
                        const Icon = wp.icon;
                        return (
                          <button
                            key={wp.type}
                            type="button"
                            onClick={() => addWidgetToColumn(colIdx, wp.type)}
                            className="px-2.5 py-1.5 rounded-lg border border-gray-100 hover:border-[#ff9149] hover:bg-[#FFF4EB] text-[11px] font-bold text-[#1e1e1e] inline-flex items-center gap-1.5 text-left"
                          >
                            <Icon className="w-3.5 h-3.5 text-[#ff9149] shrink-0" />
                            <span className="truncate">{wp.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
