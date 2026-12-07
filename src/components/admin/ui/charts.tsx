"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";

/* ---------------------------------------------------------------------------
 * Responsive measurement
 * ------------------------------------------------------------------------- */
export function useElementWidth<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setWidth(el.getBoundingClientRect().width);
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) setWidth(e.contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

export function niceCeil(v: number): number {
  if (v <= 0) return 1;
  const mag = Math.pow(10, Math.floor(Math.log10(v)));
  const norm = v / mag;
  const nice = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
  return nice * mag;
}

export function formatCompact(v: number): string {
  const abs = Math.abs(v);
  if (abs >= 1_000_000) return `${(v / 1_000_000).toFixed(abs >= 10_000_000 ? 0 : 1)}M`;
  if (abs >= 1_000) return `${(v / 1_000).toFixed(abs >= 10_000 ? 0 : 1)}k`;
  return String(Math.round(v));
}

export interface ChartSeries {
  key: string;
  label: string;
  color: string;
}

type Datum = { label: string } & Record<string, number | string>;

/* ---------------------------------------------------------------------------
 * AreaChart — multi-series area/line chart with crosshair tooltip
 * ------------------------------------------------------------------------- */
export function AreaChart({
  data,
  series,
  height = 260,
  formatValue = (v: number) => String(v),
  showLegend = true,
}: {
  data: Datum[];
  series: ChartSeries[];
  height?: number;
  formatValue?: (v: number) => string;
  showLegend?: boolean;
}) {
  const [ref, width] = useElementWidth<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);
  const gid = useId().replace(/:/g, "");

  const padL = 44;
  const padR = 12;
  const padT = 12;
  const padB = 26;
  const w = Math.max(0, width - padL - padR);
  const h = height - padT - padB;

  const maxV = niceCeil(Math.max(1, ...data.flatMap((d) => series.map((s) => Number(d[s.key]) || 0))));
  const xAt = (i: number) => (data.length <= 1 ? padL + w / 2 : padL + (i * w) / (data.length - 1));
  const yAt = (v: number) => padT + h - (Math.max(0, v) / maxV) * h;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * maxV);
  const labelEvery = Math.max(1, Math.ceil(data.length / Math.max(2, Math.floor(w / 70))));

  const onMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!data.length || w <= 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left - padL;
    const idx = data.length <= 1 ? 0 : Math.round((px / w) * (data.length - 1));
    setHover(Math.min(data.length - 1, Math.max(0, idx)));
  };

  return (
    <div ref={ref} className="relative w-full select-none">
      {showLegend && (
        <div className="flex flex-wrap items-center gap-4 mb-2 text-[11px] font-semibold text-gray-600">
          {series.map((s) => (
            <span key={s.key} className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
              {s.label}
            </span>
          ))}
        </div>
      )}
      {width > 0 && (
        <svg width={width} height={height} onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
          <defs>
            {series.map((s) => (
              <linearGradient key={s.key} id={`${gid}-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={s.color} stopOpacity={0.28} />
                <stop offset="100%" stopColor={s.color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={padL} x2={padL + w} y1={yAt(t)} y2={yAt(t)} stroke="#eef0f3" />
              <text x={padL - 8} y={yAt(t) + 3} textAnchor="end" fontSize={10} fill="#9ca3af">
                {formatCompact(t)}
              </text>
            </g>
          ))}
          {data.map((d, i) =>
            i % labelEvery === 0 || i === data.length - 1 ? (
              <text key={i} x={xAt(i)} y={height - 8} textAnchor="middle" fontSize={10} fill="#9ca3af">
                {d.label}
              </text>
            ) : null
          )}
          {series.map((s) => {
            if (!data.length) return null;
            const line = data
              .map((d, i) => `${i ? "L" : "M"}${xAt(i).toFixed(1)},${yAt(Number(d[s.key]) || 0).toFixed(1)}`)
              .join(" ");
            const area = `${line} L${xAt(data.length - 1)},${padT + h} L${xAt(0)},${padT + h} Z`;
            return (
              <g key={s.key}>
                <path d={area} fill={`url(#${gid}-${s.key})`} />
                <path d={line} fill="none" stroke={s.color} strokeWidth={2.25} strokeLinejoin="round" strokeLinecap="round" />
              </g>
            );
          })}
          {hover !== null && data[hover] && (
            <g>
              <line x1={xAt(hover)} x2={xAt(hover)} y1={padT} y2={padT + h} stroke="#cbd5e1" strokeDasharray="3 3" />
              {series.map((s) => (
                <circle
                  key={s.key}
                  cx={xAt(hover)}
                  cy={yAt(Number(data[hover][s.key]) || 0)}
                  r={4}
                  fill="#fff"
                  stroke={s.color}
                  strokeWidth={2}
                />
              ))}
            </g>
          )}
        </svg>
      )}
      {hover !== null && data[hover] && width > 0 && (
        <div
          className="pointer-events-none absolute z-10 bg-[#0b1f1e] text-white text-[11px] rounded-lg shadow-xl px-3 py-2 min-w-[140px]"
          style={{
            left: Math.min(Math.max(xAt(hover) - 70, 0), width - 150),
            top: (showLegend ? 22 : 0) + 4,
          }}
        >
          <div className="font-bold mb-1 text-gray-300">{data[hover].label}</div>
          {series.map((s) => (
            <div key={s.key} className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                {s.label}
              </span>
              <span className="font-extrabold">{formatValue(Number(data[hover][s.key]) || 0)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * ColumnChart — single-series vertical bars with hover tooltip
 * ------------------------------------------------------------------------- */
export function ColumnChart({
  data,
  valueKey,
  color = "#f48721",
  height = 200,
  formatValue = (v: number) => String(v),
}: {
  data: Datum[];
  valueKey: string;
  color?: string;
  height?: number;
  formatValue?: (v: number) => string;
}) {
  const [ref, width] = useElementWidth<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);
  const padL = 36;
  const padB = 22;
  const padT = 8;
  const w = Math.max(0, width - padL - 4);
  const h = height - padB - padT;
  const maxV = niceCeil(Math.max(1, ...data.map((d) => Number(d[valueKey]) || 0)));
  const slot = data.length ? w / data.length : 0;
  const barW = Math.max(2, Math.min(28, slot * 0.62));
  const labelEvery = Math.max(1, Math.ceil(data.length / Math.max(2, Math.floor(w / 56))));

  return (
    <div ref={ref} className="relative w-full select-none">
      {width > 0 && (
        <svg width={width} height={height} onMouseLeave={() => setHover(null)}>
          {[0, 0.5, 1].map((t) => (
            <g key={t}>
              <line x1={padL} x2={padL + w} y1={padT + h - t * h} y2={padT + h - t * h} stroke="#eef0f3" />
              <text x={padL - 6} y={padT + h - t * h + 3} textAnchor="end" fontSize={10} fill="#9ca3af">
                {formatCompact(t * maxV)}
              </text>
            </g>
          ))}
          {data.map((d, i) => {
            const v = Number(d[valueKey]) || 0;
            const bh = (v / maxV) * h;
            const x = padL + i * slot + (slot - barW) / 2;
            return (
              <g key={i} onMouseEnter={() => setHover(i)}>
                <rect x={padL + i * slot} y={padT} width={slot} height={h} fill="transparent" />
                <rect
                  x={x}
                  y={padT + h - bh}
                  width={barW}
                  height={Math.max(bh, v > 0 ? 2 : 0)}
                  rx={Math.min(4, barW / 2)}
                  fill={color}
                  opacity={hover === null || hover === i ? 1 : 0.45}
                />
                {(i % labelEvery === 0 || i === data.length - 1) && (
                  <text x={padL + i * slot + slot / 2} y={height - 6} textAnchor="middle" fontSize={10} fill="#9ca3af">
                    {d.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      )}
      {hover !== null && data[hover] && (
        <div
          className="pointer-events-none absolute top-0 z-10 bg-[#0b1f1e] text-white text-[11px] rounded-lg px-2.5 py-1.5 shadow-xl"
          style={{ left: Math.min(Math.max(padL + hover * slot + slot / 2 - 50, 0), width - 110) }}
        >
          <div className="text-gray-300 font-semibold">{data[hover].label}</div>
          <div className="font-extrabold">{formatValue(Number(data[hover][valueKey]) || 0)}</div>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Sparkline — tiny trend line for KPI cards
 * ------------------------------------------------------------------------- */
export function Sparkline({
  values,
  color = "#f48721",
  height = 34,
}: {
  values: number[];
  color?: string;
  height?: number;
}) {
  const gid = useId().replace(/:/g, "");
  if (!values.length) return <div style={{ height }} />;
  const W = 100;
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const span = max - min || 1;
  const pts = values.map((v, i) => {
    const x = values.length === 1 ? W / 2 : (i / (values.length - 1)) * W;
    const y = height - 2 - ((v - min) / span) * (height - 4);
    return [x, y] as const;
  });
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
  const area = `${line} L${W},${height} L0,${height} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${height}`} preserveAspectRatio="none" className="w-full" style={{ height }}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.25} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gid})`} />
      <path d={line} fill="none" stroke={color} strokeWidth={1.75} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/* ---------------------------------------------------------------------------
 * DonutChart — proportional ring with legend
 * ------------------------------------------------------------------------- */
export function DonutChart({
  segments,
  size = 160,
  thickness = 22,
  centerLabel,
  centerValue,
  formatValue = (v: number) => String(v),
}: {
  segments: { label: string; value: number; color: string }[];
  size?: number;
  thickness?: number;
  centerLabel?: string;
  centerValue?: string;
  formatValue?: (v: number) => string;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const total = segments.reduce((s, x) => s + Math.max(0, x.value), 0);
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-5">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#f1f3f5" strokeWidth={thickness} />
          {total > 0 &&
            segments.map((s, i) => {
              const len = (Math.max(0, s.value) / total) * c;
              const el = (
                <circle
                  key={s.label}
                  cx={size / 2}
                  cy={size / 2}
                  r={r}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={hover === i ? thickness + 4 : thickness}
                  strokeDasharray={`${len} ${c - len}`}
                  strokeDashoffset={-offset}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                  style={{ transition: "stroke-width 120ms" }}
                />
              );
              offset += len;
              return el;
            })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <div className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide">
            {hover !== null ? segments[hover].label : centerLabel}
          </div>
          <div className="text-base font-extrabold text-[#222831]">
            {hover !== null ? formatValue(segments[hover].value) : centerValue}
          </div>
        </div>
      </div>
      <div className="flex-1 w-full space-y-2">
        {segments.map((s, i) => {
          const pct = total ? Math.round((s.value / total) * 100) : 0;
          return (
            <div
              key={s.label}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              className={`flex items-center justify-between gap-3 text-xs rounded-lg px-2 py-1 ${hover === i ? "bg-gray-50" : ""}`}
            >
              <span className="inline-flex items-center gap-2 font-semibold text-gray-700 min-w-0">
                <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: s.color }} />
                <span className="truncate">{s.label}</span>
              </span>
              <span className="font-bold text-[#222831] whitespace-nowrap">
                {formatValue(s.value)} <span className="text-gray-400 font-semibold">· {pct}%</span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * BarList — ranked horizontal bars (top products, categories, …)
 * ------------------------------------------------------------------------- */
export function BarList({
  items,
  color = "#f48721",
  formatValue = (v: number) => String(v),
}: {
  items: { label: string; value: number; sub?: string; href?: string }[];
  color?: string;
  formatValue?: (v: number) => string;
}) {
  const max = Math.max(1, ...items.map((i) => i.value));
  return (
    <div className="space-y-2">
      {items.map((it, idx) => (
        <div key={`${it.label}-${idx}`} className="relative">
          <div
            className="absolute inset-y-0 left-0 rounded-md"
            style={{ width: `${(it.value / max) * 100}%`, backgroundColor: color, opacity: 0.12 }}
          />
          <div className="relative flex items-center justify-between gap-3 px-2.5 py-1.5 text-xs">
            <span className="font-semibold text-[#222831] truncate">
              <span className="text-gray-400 mr-1.5">{idx + 1}.</span>
              {it.label}
              {it.sub ? <span className="text-gray-400 font-normal ml-1.5">{it.sub}</span> : null}
            </span>
            <span className="font-extrabold text-[#222831] whitespace-nowrap">{formatValue(it.value)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Heatmap — weekday × hour intensity grid
 * ------------------------------------------------------------------------- */
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export function Heatmap({
  matrix,
  color = "#f48721",
  formatValue = (v: number) => `${v} orders`,
}: {
  matrix: number[][];
  color?: string;
  formatValue?: (v: number) => string;
}) {
  const [hover, setHover] = useState<{ d: number; h: number } | null>(null);
  const max = useMemo(() => Math.max(1, ...matrix.flat()), [matrix]);
  return (
    <div className="space-y-1.5">
      <div className="overflow-x-auto">
        <div className="min-w-[560px]">
          {matrix.map((row, d) => (
            <div key={d} className="flex items-center gap-[3px] mb-[3px]">
              <span className="w-8 text-[10px] font-semibold text-gray-400">{WEEKDAYS[d]}</span>
              {row.map((v, h) => (
                <div
                  key={h}
                  onMouseEnter={() => setHover({ d, h })}
                  onMouseLeave={() => setHover(null)}
                  className="flex-1 aspect-square rounded-[3px] border border-white"
                  style={{
                    backgroundColor: v ? color : "#f1f3f5",
                    opacity: v ? 0.18 + 0.82 * (v / max) : 1,
                  }}
                />
              ))}
            </div>
          ))}
          <div className="flex items-center gap-[3px] pl-8">
            {Array.from({ length: 24 }).map((_, h) => (
              <span key={h} className="flex-1 text-center text-[9px] text-gray-400">
                {h % 3 === 0 ? h : ""}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="h-4 text-[11px] font-semibold text-gray-600">
        {hover
          ? `${WEEKDAYS[hover.d]} ${String(hover.h).padStart(2, "0")}:00 — ${formatValue(matrix[hover.d]?.[hover.h] || 0)}`
          : "Hover a cell to inspect order density"}
      </div>
    </div>
  );
}
