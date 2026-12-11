"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  DollarSign,
  Package,
  RefreshCw,
  RotateCcw,
  Search,
  ShoppingBag,
  Sparkles,
  Store,
  TrendingUp,
  Users,
} from "lucide-react";
import { apiRequest, formatTaka } from "@/lib/api";
import SafeImage from "@/components/storefront/SafeImage";
import {
  AreaChart,
  Badge,
  BarList,
  Button,
  Card,
  DateRangePicker,
  DonutChart,
  Heatmap,
  PageHeader,
  Skeleton,
  StatCard,
  rangeFromPreset,
  statusTone,
  type DateRange,
} from "@/components/admin/ui";

interface KpiMetric {
  value: number;
  prev?: number;
  delta?: number | null;
}

interface OverviewResponse {
  success: boolean;
  range: { from: string; to: string; days: number };
  kpis: {
    revenue: KpiMetric;
    profit: KpiMetric;
    orders: KpiMetric;
    aov: KpiMetric;
    units: KpiMetric;
    newCustomers: KpiMetric;
    cancelRate: KpiMetric;
    posRevenue: KpiMetric;
    margin: { value: number };
    recovery: { captured: number; recovered: number; recoveredValue: number };
  };
  series: { date: string; label: string; revenue: number; profit: number; orders: number; aov: number }[];
  channel: Record<string, { orders: number; revenue: number }>;
  payment: Record<string, { orders: number; revenue: number }>;
  statusCounts: Record<string, number>;
  heatmap: number[][];
  topProducts: { name: string; image: string | null; qty: number; revenue: number }[];
  topCategories: { name: string; revenue: number }[];
  lowStock: { id: number; name: string; stock: number; reorderLevel: number; thumbnail: string; sku?: string | null }[];
  recentOrders: {
    id: number;
    orderNo: string;
    customerName: string;
    totalAmount: number;
    status: string;
    channel: string;
    createdAt: string;
  }[];
  activity: { id: number; actorName: string; action: string; summary: string; createdAt: string }[];
}

interface LegacySearchLog {
  id: number;
  keyword: string;
  resultCount: number;
  hits: number;
}

const CHANNEL_COLORS: Record<string, string> = {
  WEB: "#ff9149",
  POS: "#168755",
  CAMPAIGN: "#6366f1",
  PHONE: "#0ea5e9",
};

const PAYMENT_COLORS: Record<string, string> = {
  COD: "#ff9149",
  BKASH: "#e11d48",
  NAGAD: "#ea580c",
  SSLCOMMERZ: "#2563eb",
  CASH: "#168755",
  CARD: "#7c3aed",
  MIXED: "#0d9488",
};

export default function AdminDashboardPage() {
  const [range, setRange] = useState<DateRange>(() => rangeFromPreset("30d"));
  const [data, setData] = useState<OverviewResponse | null>(null);
  const [searchLogs, setSearchLogs] = useState<LegacySearchLog[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async (r: DateRange) => {
    setLoading(true);
    try {
      const [ov, legacy] = await Promise.all([
        apiRequest<OverviewResponse>(`/api/admin/analytics/overview?from=${r.from}&to=${r.to}`),
        apiRequest<{ searchLogs?: LegacySearchLog[] }>("/api/admin/analytics").catch(() => ({ searchLogs: [] })),
      ]);
      setData(ov);
      setSearchLogs(legacy.searchLogs || []);
    } catch {
      // Handled by empty fallback below
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(range);
  }, [load, range]);

  const revSpark = data?.series.map((s) => s.revenue) || [];
  const profitSpark = data?.series.map((s) => s.profit) || [];
  const ordSpark = data?.series.map((s) => s.orders) || [];
  const aovSpark = data?.series.map((s) => s.aov) || [];

  const channelSegments = Object.entries(data?.channel || {}).map(([k, v]) => ({
    label: k,
    value: v.revenue,
    color: CHANNEL_COLORS[k] || "#64748b",
  }));

  const paymentSegments = Object.entries(data?.payment || {}).map(([k, v]) => ({
    label: k,
    value: v.revenue,
    color: PAYMENT_COLORS[k] || "#64748b",
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Executive BI & Operations Cockpit"
        description="Real-time omnichannel revenue, unit economics, fulfillment velocity, and demand intelligence."
        icon={BarChart3}
        meta={
          data ? (
            <Badge tone="green" dot>
              {data.range.days}d window
            </Badge>
          ) : null
        }
        actions={
          <>
            <DateRangePicker value={range} onChange={setRange} />
            <Button variant="secondary" icon={RefreshCw} onClick={() => load(range)}>
              Refresh
            </Button>
            <Link href="/admin/pos">
              <Button variant="dark" icon={Store}>
                Open POS Counter
              </Button>
            </Link>
          </>
        }
      />

      {loading && !data ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-32 bg-white border border-gray-200 rounded-2xl" />
          ))}
        </div>
      ) : !data ? (
        <Card>
          <div className="text-center py-8 text-xs text-gray-500">
            Unable to load analytics overview. Ensure the backend API server is running and connected to PostgreSQL.
          </div>
        </Card>
      ) : (
        <>
          {/* 8 Executive KPI Tiles with Period-over-Period Deltas & Sparklines */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Net Merchandise Revenue"
              value={formatTaka(data.kpis.revenue.value)}
              delta={data.kpis.revenue.delta}
              icon={TrendingUp}
              spark={revSpark}
              sparkColor="#ff9149"
            />
            <StatCard
              label={`Gross Profit (${data.kpis.margin.value}% margin)`}
              value={formatTaka(data.kpis.profit.value)}
              delta={data.kpis.profit.delta}
              icon={DollarSign}
              spark={profitSpark}
              sparkColor="#168755"
            />
            <StatCard
              label="Completed / Active Orders"
              value={data.kpis.orders.value.toLocaleString()}
              delta={data.kpis.orders.delta}
              icon={ShoppingBag}
              spark={ordSpark}
              sparkColor="#2563eb"
            />
            <StatCard
              label="Average Order Value (AOV)"
              value={formatTaka(data.kpis.aov.value)}
              delta={data.kpis.aov.delta}
              icon={Sparkles}
              spark={aovSpark}
              sparkColor="#7c3aed"
            />
            <StatCard
              label="Retail POS Counter Sales"
              value={formatTaka(data.kpis.posRevenue.value)}
              delta={data.kpis.posRevenue.delta}
              icon={Store}
              hint="Flagship walk-in counter"
            />
            <StatCard
              label="Total Units Dispatched"
              value={data.kpis.units.value.toLocaleString()}
              delta={data.kpis.units.delta}
              icon={Package}
            />
            <StatCard
              label="New Customers Acquired"
              value={data.kpis.newCustomers.value.toLocaleString()}
              delta={data.kpis.newCustomers.delta}
              icon={Users}
            />
            <StatCard
              label="Cancel / Return Rate"
              value={`${data.kpis.cancelRate.value}%`}
              delta={data.kpis.cancelRate.delta}
              invertDelta
              icon={RotateCcw}
              hint="Lower is healthier"
            />
          </div>

          {/* Primary Multi-Series Area Chart + Fulfillment Status Funnel */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            <Card
              className="xl:col-span-8"
              title="Revenue vs. Gross Profit Trajectory"
              description="Daily realized revenue and COGS-adjusted gross profit across selected period"
              actions={
                <Link href="/admin/finance" className="text-xs font-bold text-[#ff9149] hover:underline">
                  P&amp;L Statement →
                </Link>
              }
            >
              <AreaChart
                data={data.series}
                series={[
                  { key: "revenue", label: "Net Revenue", color: "#ff9149" },
                  { key: "profit", label: "Gross Profit", color: "#168755" },
                ]}
                height={270}
                formatValue={(v) => formatTaka(v)}
              />
            </Card>

            <Card
              className="xl:col-span-4"
              title="Fulfillment Pipeline & Recovery"
              description="Order status distribution + abandoned cart recovery"
              actions={
                <Link href="/admin/orders" className="text-xs font-bold text-[#ff9149] hover:underline">
                  Kanban →
                </Link>
              }
            >
              <div className="space-y-3">
                {Object.entries(data.statusCounts).length === 0 ? (
                  <div className="text-xs text-gray-400 py-6 text-center">No orders in selected date window.</div>
                ) : (
                  Object.entries(data.statusCounts).map(([st, cnt]) => {
                    const total = Object.values(data.statusCounts).reduce((a, b) => a + b, 0) || 1;
                    const pct = Math.round((cnt / total) * 100);
                    return (
                      <div key={st} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <Badge tone={statusTone(st)} dot>
                            {st}
                          </Badge>
                          <span className="font-extrabold text-[#1e1e1e]">
                            {cnt} <span className="text-gray-400 font-semibold">({pct}%)</span>
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
                          <div className="h-full rounded-full bg-[#ff9149]" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })
                )}

                <div className="pt-3 mt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-[#1e1e1e]">Cart Recovery Desk</div>
                    <div className="text-[11px] text-gray-500">
                      {data.kpis.recovery.recovered}/{data.kpis.recovery.captured} leads converted
                    </div>
                  </div>
                  <Link href="/admin/incomplete-orders" className="font-extrabold text-emerald-700 hover:underline">
                    {formatTaka(data.kpis.recovery.recoveredValue)} →
                  </Link>
                </div>
              </div>
            </Card>
          </div>

          {/* Channel & Payment Donut Breakdowns + 7x24 Order Density Heatmap */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <Card className="lg:col-span-4" title="Omnichannel Revenue Mix" description="Web storefront vs. POS vs. Ad funnels">
              <DonutChart
                segments={channelSegments.length ? channelSegments : [{ label: "No sales", value: 1, color: "#e5e7eb" }]}
                centerLabel="Total"
                centerValue={formatTaka(data.kpis.revenue.value)}
                formatValue={(v) => formatTaka(v)}
              />
            </Card>

            <Card className="lg:col-span-4" title="Payment Tender Split" description="COD vs. bKash, Nagad, Cards & POS Cash">
              <DonutChart
                segments={paymentSegments.length ? paymentSegments : [{ label: "No payments", value: 1, color: "#e5e7eb" }]}
                centerLabel="Paid + COD"
                centerValue={`${data.kpis.orders.value} ord`}
                formatValue={(v) => formatTaka(v)}
              />
            </Card>

            <Card className="lg:col-span-4" title="Top Revenue Categories" description="Category contribution in period">
              {data.topCategories.length === 0 ? (
                <div className="text-xs text-gray-400 py-8 text-center">No category sales in range.</div>
              ) : (
                <BarList
                  items={data.topCategories.map((c) => ({ label: c.name, value: c.revenue }))}
                  formatValue={(v) => formatTaka(v)}
                />
              )}
            </Card>
          </div>

          {/* Hourly Demand Heatmap + Top SKUs */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            <Card
              className="xl:col-span-7"
              title="Order Velocity Heatmap (Weekday × Hour)"
              description="Staff call-center & warehouse packing shifts around peak customer checkout hours"
            >
              <Heatmap matrix={data.heatmap} />
            </Card>

            <Card
              className="xl:col-span-5"
              title="Top Performing SKUs"
              description="Ranked by net line-item revenue"
              actions={
                <Link href="/admin/products" className="text-xs font-bold text-[#ff9149] hover:underline">
                  Catalog →
                </Link>
              }
            >
              {data.topProducts.length === 0 ? (
                <div className="text-xs text-gray-400 py-8 text-center">No SKU velocity recorded in this window.</div>
              ) : (
                <BarList
                  items={data.topProducts.map((p) => ({
                    label: p.name,
                    sub: `${p.qty} units`,
                    value: p.revenue,
                  }))}
                  formatValue={(v) => formatTaka(v)}
                />
              )}
            </Card>
          </div>

          {/* Recent Orders + Low Stock Action Queue + Live Audit Stream */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            <Card
              className="xl:col-span-6"
              title="Latest Omnichannel Orders"
              actions={
                <Link href="/admin/orders" className="text-xs font-bold text-[#ff9149] hover:underline">
                  Open All Orders →
                </Link>
              }
              bodyClassName="p-0"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-gray-50 text-gray-500 text-[10.5px] uppercase border-b border-gray-100">
                    <tr>
                      <th className="py-2.5 px-4">Order</th>
                      <th className="py-2.5 px-3">Customer</th>
                      <th className="py-2.5 px-3">Channel</th>
                      <th className="py-2.5 px-3 text-right">Amount</th>
                      <th className="py-2.5 px-4 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {data.recentOrders.map((o) => (
                      <tr key={o.id} className="hover:bg-gray-50/70">
                        <td className="py-2.5 px-4 font-mono font-extrabold text-[#1e1e1e]">{o.orderNo}</td>
                        <td className="py-2.5 px-3 font-semibold text-[#1e1e1e]">{o.customerName}</td>
                        <td className="py-2.5 px-3">
                          <Badge tone={o.channel === "POS" ? "teal" : "orange"}>{o.channel}</Badge>
                        </td>
                        <td className="py-2.5 px-3 text-right font-extrabold text-[#1e1e1e]">
                          {formatTaka(o.totalAmount)}
                        </td>
                        <td className="py-2.5 px-4 text-right">
                          <Badge tone={statusTone(o.status)} dot>
                            {o.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            <Card
              className="xl:col-span-3"
              title={
                <span className="inline-flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-500" /> Low Stock Watchlist
                </span>
              }
              actions={
                <Link href="/admin/inventory" className="text-xs font-bold text-[#ff9149] hover:underline">
                  Restock →
                </Link>
              }
            >
              {data.lowStock.length === 0 ? (
                <div className="text-xs text-emerald-700 font-semibold py-4">
                  All active SKUs are above 20 units.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {data.lowStock.map((p) => (
                    <div key={p.id} className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        <SafeImage src={p.thumbnail} alt="" className="w-8 h-8 rounded-lg object-cover border shrink-0" />
                        <div className="min-w-0">
                          <div className="font-bold text-[#1e1e1e] truncate">{p.name}</div>
                          <div className="text-[10px] text-gray-400 font-mono">{p.sku || `#${p.id}`}</div>
                        </div>
                      </div>
                      <Badge tone={p.stock <= (p.reorderLevel || 10) ? "red" : "amber"}>{p.stock} left</Badge>
                    </div>
                  ))}
                </div>
              )}

              {searchLogs.length > 0 && (
                <div className="mt-4 pt-3 border-t border-gray-100 space-y-1.5">
                  <div className="text-[10.5px] font-extrabold uppercase text-gray-400 flex items-center gap-1">
                    <Search className="w-3 h-3 text-[#ff9149]" /> Top Search Queries
                  </div>
                  {searchLogs.slice(0, 4).map((s) => (
                    <div key={s.id} className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-gray-700 truncate">&ldquo;{s.keyword}&rdquo;</span>
                      <Badge tone={s.resultCount === 0 ? "red" : "gray"}>
                        {s.resultCount === 0 ? `0 match (${s.hits})` : `${s.hits} hits`}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            <Card
              className="xl:col-span-3"
              title={
                <span className="inline-flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#ff9149]" /> Live Audit Stream
                </span>
              }
              actions={
                <Link href="/admin/staff" className="text-xs font-bold text-[#ff9149] hover:underline">
                  Full Log →
                </Link>
              }
            >
              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {data.activity.map((a) => (
                  <div key={a.id} className="border-l-2 border-[#ff9149]/60 pl-2.5 py-0.5 text-xs">
                    <div className="font-semibold text-[#1e1e1e] leading-snug">{a.summary}</div>
                    <div className="text-[10px] text-gray-400 mt-0.5">
                      {a.actorName} • {new Date(a.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
