"use client";

import React from "react";
import { ArrowDownRight, ArrowUpRight, Inbox } from "lucide-react";
import { Sparkline } from "./charts";

/* ---------------------------------------------------------------------------
 * Badge
 * ------------------------------------------------------------------------- */
export type Tone = "gray" | "orange" | "green" | "red" | "amber" | "blue" | "indigo" | "teal" | "purple" | "dark";

const TONES: Record<Tone, string> = {
  gray: "bg-gray-100 text-gray-700 ring-gray-200",
  orange: "bg-orange-50 text-[#b84e0a] ring-orange-200",
  green: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  red: "bg-rose-50 text-rose-700 ring-rose-200",
  amber: "bg-amber-50 text-amber-800 ring-amber-200",
  blue: "bg-blue-50 text-blue-700 ring-blue-200",
  indigo: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  teal: "bg-teal-50 text-teal-800 ring-teal-200",
  purple: "bg-purple-50 text-purple-700 ring-purple-200",
  dark: "bg-[#1e1e1e] text-white ring-[#1e1e1e]",
};

export function Badge({
  tone = "gray",
  children,
  dot = false,
  className = "",
}: {
  tone?: Tone;
  children: React.ReactNode;
  dot?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-bold ring-1 ring-inset whitespace-nowrap ${TONES[tone]} ${className}`}
    >
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />}
      {children}
    </span>
  );
}

/** Canonical status → tone mapping shared by orders, RMAs, POs, etc. */
export function statusTone(status: string | null | undefined): Tone {
  switch ((status || "").toUpperCase()) {
    case "DELIVERED":
    case "PAID":
    case "RECEIVED":
    case "REFUNDED":
    case "RECOVERED":
    case "ACTIVE":
    case "COMPLETED":
    case "EXCHANGED":
      return "green";
    case "PENDING":
    case "NEW":
    case "REQUESTED":
    case "UNPAID":
    case "DRAFT":
      return "amber";
    case "CONFIRMED":
    case "APPROVED":
    case "CALLED":
    case "ORDERED":
      return "blue";
    case "PROCESSING":
      return "indigo";
    case "SHIPPED":
    case "IN_TRANSIT":
      return "teal";
    case "CANCELLED":
    case "RETURNED":
    case "REJECTED":
    case "DISMISSED":
    case "BLOCKED":
      return "red";
    default:
      return "gray";
  }
}

/* ---------------------------------------------------------------------------
 * PageHeader
 * ------------------------------------------------------------------------- */
export function PageHeader({
  title,
  description,
  icon: Icon,
  actions,
  meta,
}: {
  title: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
  actions?: React.ReactNode;
  meta?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="flex items-start gap-3 min-w-0">
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 shadow-xs flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5 text-[#ff9149]" />
          </div>
        )}
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-lg font-extrabold text-[#1e1e1e] tracking-tight">{title}</h1>
            {meta}
          </div>
          {description && <p className="text-xs text-gray-500 mt-0.5 max-w-3xl">{description}</p>}
        </div>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Buttons
 * ------------------------------------------------------------------------- */
type BtnVariant = "primary" | "secondary" | "dark" | "danger" | "ghost";
const BTN: Record<BtnVariant, string> = {
  primary: "bg-[#ff9149] text-white hover:bg-[#e6762e] shadow-sm",
  secondary: "bg-white text-[#1e1e1e] border border-gray-300 hover:border-[#ff9149] hover:text-[#b84e0a]",
  dark: "bg-[#1e1e1e] text-white hover:bg-[#2d2b29]",
  danger: "bg-rose-600 text-white hover:bg-rose-700",
  ghost: "text-gray-600 hover:bg-gray-100",
};

export function Button({
  variant = "secondary",
  size = "md",
  icon: Icon,
  children,
  className = "",
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: BtnVariant;
  size?: "sm" | "md";
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <button
      type="button"
      {...rest}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
        size === "sm" ? "px-2.5 py-1.5 text-[11px]" : "px-3.5 py-2 text-xs"
      } ${BTN[variant]} ${className}`}
    >
      {Icon && <Icon className={size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4"} />}
      {children}
    </button>
  );
}

/* ---------------------------------------------------------------------------
 * Card
 * ------------------------------------------------------------------------- */
export function Card({
  title,
  description,
  actions,
  children,
  className = "",
  bodyClassName = "p-5",
}: {
  title?: React.ReactNode;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <div className={`bg-white border border-gray-200 rounded-2xl shadow-xs ${className}`}>
      {(title || actions) && (
        <div className="flex items-start justify-between gap-3 px-5 pt-4 pb-3 border-b border-gray-100">
          <div className="min-w-0">
            {title && <div className="text-sm font-extrabold text-[#1e1e1e]">{title}</div>}
            {description && <div className="text-[11px] text-gray-500 mt-0.5">{description}</div>}
          </div>
          {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * StatCard — KPI with period-over-period delta and sparkline
 * ------------------------------------------------------------------------- */
export function StatCard({
  label,
  value,
  delta,
  deltaLabel = "vs previous period",
  invertDelta = false,
  icon: Icon,
  spark,
  sparkColor = "#ff9149",
  hint,
  onClick,
}: {
  label: string;
  value: string;
  delta?: number | null;
  deltaLabel?: string;
  invertDelta?: boolean;
  icon?: React.ComponentType<{ className?: string }>;
  spark?: number[];
  sparkColor?: string;
  hint?: string;
  onClick?: () => void;
}) {
  const hasDelta = typeof delta === "number" && Number.isFinite(delta);
  const positive = hasDelta && (invertDelta ? (delta as number) < 0 : (delta as number) >= 0);
  return (
    <div
      onClick={onClick}
      className={`bg-white border border-gray-200 rounded-2xl p-4 shadow-xs flex flex-col justify-between gap-2 ${
        onClick ? "cursor-pointer hover:border-[#ff9149] transition-colors" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="text-[11px] font-semibold text-gray-500 truncate">{label}</div>
          <div className="text-xl font-extrabold text-[#1e1e1e] mt-0.5 tracking-tight">{value}</div>
        </div>
        {Icon && (
          <div className="w-8 h-8 rounded-lg bg-[#FFF4EB] flex items-center justify-center shrink-0">
            <Icon className="w-4 h-4 text-[#ff9149]" />
          </div>
        )}
      </div>
      {spark && spark.length > 1 && <Sparkline values={spark} color={sparkColor} />}
      <div className="flex items-center gap-1.5 text-[11px]">
        {hasDelta ? (
          <span
            className={`inline-flex items-center gap-0.5 font-extrabold ${positive ? "text-emerald-600" : "text-rose-600"}`}
          >
            {(delta as number) >= 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
            {Math.abs(delta as number).toFixed(1)}%
          </span>
        ) : null}
        <span className="text-gray-400 truncate">{hasDelta ? deltaLabel : hint}</span>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * SegmentedControl
 * ------------------------------------------------------------------------- */
export function SegmentedControl<V extends string>({
  value,
  onChange,
  options,
  size = "md",
}: {
  value: V;
  onChange: (v: V) => void;
  options: { value: V; label: string; icon?: React.ComponentType<{ className?: string }>; count?: number }[];
  size?: "sm" | "md";
}) {
  return (
    <div className="inline-flex items-center bg-gray-100 rounded-xl p-1 gap-0.5 flex-wrap">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            className={`inline-flex items-center gap-1.5 rounded-lg font-bold transition ${
              size === "sm" ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-xs"
            } ${active ? "bg-white text-[#1e1e1e] shadow-sm" : "text-gray-500 hover:text-[#1e1e1e]"}`}
          >
            {o.icon && <o.icon className="w-3.5 h-3.5" />}
            {o.label}
            {typeof o.count === "number" && (
              <span
                className={`min-w-[18px] px-1 rounded-full text-[10px] ${
                  active ? "bg-[#ff9149] text-white" : "bg-gray-200 text-gray-600"
                }`}
              >
                {o.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * EmptyState & Skeleton
 * ------------------------------------------------------------------------- */
export function EmptyState({
  title = "Nothing here yet",
  description,
  icon: Icon = Inbox,
  action,
}: {
  title?: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
  action?: React.ReactNode;
}) {
  return (
    <div className="py-12 px-6 flex flex-col items-center text-center">
      <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center mb-3">
        <Icon className="w-6 h-6 text-gray-400" />
      </div>
      <div className="text-sm font-extrabold text-[#1e1e1e]">{title}</div>
      {description && <div className="text-xs text-gray-500 mt-1 max-w-sm">{description}</div>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-gray-200/70 ${className}`} />;
}

/* ---------------------------------------------------------------------------
 * Form primitives
 * ------------------------------------------------------------------------- */
export function Field({
  label,
  hint,
  children,
  className = "",
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-[11px] font-bold text-gray-700 mb-1">{label}</span>
      {children}
      {hint && <span className="block text-[10px] text-gray-400 mt-1">{hint}</span>}
    </label>
  );
}

export const inputClass =
  "w-full border border-gray-300 rounded-lg px-3 py-2 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#ff9149]/30 focus:border-[#ff9149]";

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="inline-flex items-center gap-2 text-xs font-semibold text-gray-700"
    >
      <span
        className={`relative w-9 h-5 rounded-full transition-colors ${checked ? "bg-[#ff9149]" : "bg-gray-300"}`}
      >
        <span
          className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${
            checked ? "left-[18px]" : "left-0.5"
          }`}
        />
      </span>
      {label}
    </button>
  );
}
