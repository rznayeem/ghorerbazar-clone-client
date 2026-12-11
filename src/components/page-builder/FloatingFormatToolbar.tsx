"use client";

import React, { useEffect, useState } from "react";
import { Bold, Eraser, Highlighter, Italic, Link2, Strikethrough, Underline } from "lucide-react";

const TEXT_COLORS = ["#1e1e1e", "#1e1e1e", "#ff9149", "#168755", "#dc2626", "#2563eb", "#ffffff"];
const BG_HIGHLIGHTS = ["#fef08a", "#FFF4EB", "#dcfce7", "#dbeafe", "transparent"];

/**
 * WordPress Gutenberg / Notion-style Floating Rich Formatting Toolbar.
 * Appears automatically above any selected text inside a contentEditable element on the live canvas.
 */
export default function FloatingFormatToolbar({ active }: { active: boolean }) {
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const [showColorMenu, setShowColorMenu] = useState(false);
  const [showHighlightMenu, setShowHighlightMenu] = useState(false);

  useEffect(() => {
    if (!active) {
      setPos(null);
      return;
    }

    const updateSelection = () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0 || !sel.toString().trim()) {
        setPos(null);
        setShowColorMenu(false);
        setShowHighlightMenu(false);
        return;
      }
      const anchorEl =
        sel.anchorNode instanceof HTMLElement ? sel.anchorNode : sel.anchorNode?.parentElement || null;
      const editableHost = anchorEl?.closest?.('[contenteditable="true"]');
      if (!editableHost) {
        setPos(null);
        return;
      }
      const rect = sel.getRangeAt(0).getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) {
        setPos(null);
        return;
      }
      setPos({
        top: Math.max(12, rect.top - 48),
        left: Math.min(window.innerWidth - 220, Math.max(160, rect.left + rect.width / 2)),
      });
    };

    document.addEventListener("selectionchange", updateSelection);
    window.addEventListener("scroll", updateSelection, true);
    return () => {
      document.removeEventListener("selectionchange", updateSelection);
      window.removeEventListener("scroll", updateSelection, true);
    };
  }, [active]);

  if (!active || !pos) return null;

  const exec = (cmd: string, value?: string) => {
    document.execCommand(cmd, false, value);
    // Notify active contentEditable host so React state captures formatted HTML
    const sel = window.getSelection();
    const anchorEl =
      sel?.anchorNode instanceof HTMLElement ? sel.anchorNode : sel?.anchorNode?.parentElement || null;
    const host = anchorEl?.closest?.('[contenteditable="true"]') as HTMLElement | null;
    if (host) {
      host.dispatchEvent(new Event("input", { bubbles: true }));
    }
  };

  return (
    <div
      style={{ top: pos.top, left: pos.left }}
      onMouseDown={(e) => {
        // Keep text selection alive inside contentEditable
        e.preventDefault();
        e.stopPropagation();
      }}
      className="fixed -translate-x-1/2 z-[120] bg-[#0f172a] text-white rounded-xl px-2 py-1.5 shadow-2xl border border-white/15 flex items-center gap-1 text-xs"
    >
      <button
        type="button"
        title="Bold (Ctrl+B)"
        onClick={() => exec("bold")}
        className="p-1.5 rounded-lg hover:bg-white/15"
      >
        <Bold className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        title="Italic (Ctrl+I)"
        onClick={() => exec("italic")}
        className="p-1.5 rounded-lg hover:bg-white/15"
      >
        <Italic className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        title="Underline (Ctrl+U)"
        onClick={() => exec("underline")}
        className="p-1.5 rounded-lg hover:bg-white/15"
      >
        <Underline className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        title="Strikethrough"
        onClick={() => exec("strikeThrough")}
        className="p-1.5 rounded-lg hover:bg-white/15"
      >
        <Strikethrough className="w-3.5 h-3.5" />
      </button>

      <span className="w-px h-4 bg-white/20 mx-0.5" />

      {/* Text Color Picker */}
      <div className="relative">
        <button
          type="button"
          title="Text Color"
          onClick={() => {
            setShowColorMenu((v) => !v);
            setShowHighlightMenu(false);
          }}
          className="px-2 py-1 rounded-lg hover:bg-white/15 font-extrabold inline-flex items-center gap-1"
        >
          <span className="underline decoration-[#ff9149] decoration-2">A</span>
        </button>
        {showColorMenu && (
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1.5 p-2 rounded-xl bg-[#0f172a] border border-white/15 shadow-xl flex items-center gap-1.5">
            {TEXT_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  exec("foreColor", c);
                  setShowColorMenu(false);
                }}
                style={{ backgroundColor: c }}
                className="w-5 h-5 rounded-full border border-white/40 hover:scale-110 transition"
              />
            ))}
          </div>
        )}
      </div>

      {/* Highlight Color */}
      <div className="relative">
        <button
          type="button"
          title="Highlight Background"
          onClick={() => {
            setShowHighlightMenu((v) => !v);
            setShowColorMenu(false);
          }}
          className="p-1.5 rounded-lg hover:bg-white/15 text-amber-300"
        >
          <Highlighter className="w-3.5 h-3.5" />
        </button>
        {showHighlightMenu && (
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1.5 p-2 rounded-xl bg-[#0f172a] border border-white/15 shadow-xl flex items-center gap-1.5">
            {BG_HIGHLIGHTS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  exec("hiliteColor", c);
                  setShowHighlightMenu(false);
                }}
                style={{ backgroundColor: c === "transparent" ? "#334155" : c }}
                className="w-5 h-5 rounded border border-white/40 hover:scale-110 transition text-[9px] font-bold text-white"
              >
                {c === "transparent" ? "×" : ""}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Link */}
      <button
        type="button"
        title="Insert Link"
        onClick={() => {
          const url = window.prompt("Enter link URL (e.g. /shop or https://...):", "/shop");
          if (url) exec("createLink", url);
        }}
        className="p-1.5 rounded-lg hover:bg-white/15"
      >
        <Link2 className="w-3.5 h-3.5" />
      </button>

      {/* Clear Formatting */}
      <button
        type="button"
        title="Clear Formatting"
        onClick={() => exec("removeFormat")}
        className="p-1.5 rounded-lg hover:bg-white/15 text-gray-300"
      >
        <Eraser className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
