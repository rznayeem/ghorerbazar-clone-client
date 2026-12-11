"use client";

import React, { useState } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";

export type RangePreset = "today" | "7d" | "30d" | "90d" | "mtd" | "ytd" | "custom";

export interface DateRange {
  from: string; // YYYY-MM-DD (inclusive)
  to: string; // YYYY-MM-DD (inclusive)
  preset: RangePreset;
}

const PRESET_LABEL: Record<RangePreset, string> = {
  today: "Today",
  "7d": "Last 7 days",
  "30d": "Last 30 days",
  "90d": "Last 90 days",
  mtd: "Month to date",
  ytd: "Year to date",
  custom: "Custom range",
};

export function toYmd(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function rangeFromPreset(preset: Exclude<RangePreset, "custom">): DateRange {
  const today = new Date();
  const to = toYmd(today);
  const start = new Date(today);
  if (preset === "7d") start.setDate(start.getDate() - 6);
  else if (preset === "30d") start.setDate(start.getDate() - 29);
  else if (preset === "90d") start.setDate(start.getDate() - 89);
  else if (preset === "mtd") start.setDate(1);
  else if (preset === "ytd") start.setMonth(0, 1);
  return { from: toYmd(start), to, preset };
}

/** True when an ISO timestamp falls within the inclusive [from, to] day range. */
export function inRange(iso: string, range: DateRange): boolean {
  const d = toYmd(new Date(iso));
  return d >= range.from && d <= range.to;
}

export function DateRangePicker({
  value,
  onChange,
  align = "right",
}: {
  value: DateRange;
  onChange: (r: DateRange) => void;
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const [from, setFrom] = useState(value.from);
  const [to, setTo] = useState(value.to);

  const label =
    value.preset === "custom"
      ? `${new Date(value.from).toLocaleDateString("en-GB", { day: "numeric", month: "short" })} – ${new Date(
          value.to
        ).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}`
      : PRESET_LABEL[value.preset];

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => {
          setFrom(value.from);
          setTo(value.to);
          setOpen((v) => !v);
        }}
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-bold text-[#1e1e1e] hover:border-[#ff9149]"
      >
        <CalendarDays className="w-3.5 h-3.5 text-[#ff9149]" />
        {label}
        <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <div
            className={`absolute top-full mt-1 z-40 w-64 bg-white border border-gray-200 rounded-xl shadow-2xl p-2 ${
              align === "right" ? "right-0" : "left-0"
            }`}
          >
            {(["today", "7d", "30d", "90d", "mtd", "ytd"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  onChange(rangeFromPreset(p));
                  setOpen(false);
                }}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                  value.preset === p ? "bg-[#FFF4EB] text-[#b84e0a]" : "hover:bg-gray-50 text-gray-700"
                }`}
              >
                {PRESET_LABEL[p]}
              </button>
            ))}
            <div className="border-t border-gray-100 mt-1.5 pt-2 px-1 space-y-1.5">
              <div className="text-[10px] font-bold uppercase text-gray-400">Custom range</div>
              <div className="grid grid-cols-2 gap-1.5">
                <input
                  type="date"
                  value={from}
                  max={to}
                  onChange={(e) => setFrom(e.target.value)}
                  className="border border-gray-200 rounded-md px-1.5 py-1 text-[11px]"
                />
                <input
                  type="date"
                  value={to}
                  min={from}
                  onChange={(e) => setTo(e.target.value)}
                  className="border border-gray-200 rounded-md px-1.5 py-1 text-[11px]"
                />
              </div>
              <button
                type="button"
                disabled={!from || !to || from > to}
                onClick={() => {
                  onChange({ from, to, preset: "custom" });
                  setOpen(false);
                }}
                className="w-full py-1.5 rounded-lg bg-[#1e1e1e] text-white text-[11px] font-bold disabled:opacity-40"
              >
                Apply range
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
