"use client";

import React, { useCallback, useEffect, useState } from "react";
import { DollarSign, Percent, Plus, Receipt, RefreshCw, Trash2, TrendingUp, Wallet } from "lucide-react";
import { apiRequest, formatTaka } from "@/lib/api";
import { useStore } from "@/context/StoreContext";
import {
  AreaChart,
  Badge,
  BarList,
  Button,
  Card,
  DataTable,
  Drawer,
  DonutChart,
  Field,
  PageHeader,
  Skeleton,
  StatCard,
  inputClass,
  useConfirm,
} from "@/components/admin/ui";

interface ExpenseRecord {
  id: number;
  title: string;
  category: string;
  amount: number;
  expenseDate: string;
  referenceNo?: string | null;
  notes?: string | null;
  recordedBy?: string | null;
}

interface FinanceReport {
  summary: {
    grossRevenue: number;
    subtotalRevenue: number;
    totalCogs: number;
    grossProfit: number;
    operatingExpenses?: number;
    netProfit: number;
    profitMargin: number;
    totalDiscounts: number;
    shippingCollected: number;
    courierCodFees: number;
    refundedTotal: number;
    inventoryValuation: number;
    activeOrdersCount: number;
  };
  paymentBreakdown: Record<string, { count: number; total: number }>;
  channelBreakdown?: Record<string, { count: number; total: number }>;
  expenseByCategory?: Record<string, number>;
  categoryBreakdown: { category: string; revenue: number; cogs: number; qty: number }[];
  dailyPnL: { date: string; label: string; revenue: number; profit: number; orders: number }[];
}

const EXPENSE_CATS = [
  "ADS_MARKETING",
  "PACKAGING",
  "COURIER_LOGISTICS",
  "RENT_UTILITIES",
  "SALARIES",
  "SOURCING_MISC",
  "OTHER",
] as const;

const CH_COLORS: Record<string, string> = { WEB: "#ff9149", POS: "#168755", CAMPAIGN: "#6366f1", PHONE: "#0ea5e9" };
const PM_COLORS: Record<string, string> = { COD: "#ff9149", BKASH: "#e11d48", NAGAD: "#ea580c", SSLCOMMERZ: "#2563eb", CASH: "#168755" };

export default function AdminFinancePage() {
  const { showToast, hasPermission } = useStore();
  const confirm = useConfirm();

  const [report, setReport] = useState<FinanceReport | null>(null);
  const [expenses, setExpenses] = useState<ExpenseRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [expDrawer, setExpDrawer] = useState(false);
  const [expForm, setExpForm] = useState({
    title: "",
    category: "ADS_MARKETING" as (typeof EXPENSE_CATS)[number],
    amount: "",
    referenceNo: "",
    notes: "",
  });

  const loadFinance = useCallback(async () => {
    setLoading(true);
    try {
      const [finRes, expRes] = await Promise.all([
        apiRequest<{ success: boolean } & FinanceReport>("/api/admin/reports/finance"),
        apiRequest<{ success: boolean; expenses: ExpenseRecord[] }>("/api/admin/expenses"),
      ]);
      setReport(finRes);
      setExpenses(expRes.expenses || []);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to load financial P&L report", "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadFinance();
  }, [loadFinance]);

  const handleAddExpense = async (e?: React.FormEvent) => {
    e?.preventDefault();
    try {
      await apiRequest("/api/admin/expenses", {
        method: "POST",
        body: JSON.stringify({
          title: expForm.title,
          category: expForm.category,
          amount: Number(expForm.amount),
          referenceNo: expForm.referenceNo || null,
          notes: expForm.notes || null,
        }),
      });
      showToast("Operating expense logged & Net P&L updated!", "success");
      setExpDrawer(false);
      setExpForm({ title: "", category: "ADS_MARKETING", amount: "", referenceNo: "", notes: "" });
      loadFinance();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to log expense", "error");
    }
  };

  const handleDeleteExpense = async (ex: ExpenseRecord) => {
    if (
      !(await confirm({
        title: `Delete expense "${ex.title}" (${formatTaka(ex.amount)})?`,
        tone: "danger",
        confirmText: "Delete Expense",
      }))
    ) {
      return;
    }
    await apiRequest(`/api/admin/expenses/${ex.id}`, { method: "DELETE" });
    showToast("Expense removed", "info");
    loadFinance();
  };

  if (loading && !report) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-14 w-full" />
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <Card>
        <div className="py-10 text-center text-xs text-gray-500">Unable to load P&amp;L accounting ledger.</div>
      </Card>
    );
  }

  const { summary, paymentBreakdown, channelBreakdown = {}, categoryBreakdown, dailyPnL } = report;
  const pctOfRev = (v: number) => (summary.grossRevenue > 0 ? `${((v / summary.grossRevenue) * 100).toFixed(1)}%` : "0.0%");

  const statementRows = [
    { label: "Merchandise Subtotal", amount: summary.subtotalRevenue, pct: pctOfRev(summary.subtotalRevenue), bold: false },
    { label: "Less: Promotional & Coupon Discounts", amount: -summary.totalDiscounts, pct: pctOfRev(summary.totalDiscounts), bold: false },
    { label: "Plus: Delivery Fees Collected", amount: summary.shippingCollected, pct: pctOfRev(summary.shippingCollected), bold: false },
    { label: "Gross Realized Revenue", amount: summary.grossRevenue, pct: "100.0%", bold: true },
    { label: "Less: Cost of Goods Sold (COGS)", amount: -summary.totalCogs, pct: pctOfRev(summary.totalCogs), bold: false },
    { label: "Gross Merchandise Profit", amount: summary.grossProfit, pct: pctOfRev(summary.grossProfit), bold: true },
    { label: "Less: Courier COD Collection Fees", amount: -summary.courierCodFees, pct: pctOfRev(summary.courierCodFees), bold: false },
    { label: "Less: Operating Expenses (OpEx)", amount: -(summary.operatingExpenses || 0), pct: pctOfRev(summary.operatingExpenses || 0), bold: false },
    { label: "Less: Approved Customer Refunds", amount: -summary.refundedTotal, pct: pctOfRev(summary.refundedTotal), bold: false },
    { label: "True Net Operating Profit (EBITDA)", amount: summary.netProfit, pct: `${summary.profitMargin}%`, bold: true, highlight: true },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Financial Accounting, OpEx & Net Profit P&L"
        description="Unified omnichannel income statement computed from item COGS snapshots, operating bills, carrier COD fees, and RMA refunds."
        icon={Wallet}
        actions={
          <>
            <Button variant="secondary" icon={RefreshCw} onClick={loadFinance}>
              Recalculate Ledger
            </Button>
            {hasPermission("expenses:write") && (
              <Button variant="primary" icon={Plus} onClick={() => setExpDrawer(true)}>
                Log Operating Expense
              </Button>
            )}
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3.5">
        <StatCard label="Gross Revenue" value={formatTaka(summary.grossRevenue)} icon={DollarSign} spark={dailyPnL.map((d) => d.revenue)} />
        <StatCard label="Total COGS" value={formatTaka(summary.totalCogs)} hint="Procurement cost" />
        <StatCard label="Gross Profit" value={formatTaka(summary.grossProfit)} icon={TrendingUp} spark={dailyPnL.map((d) => d.profit)} sparkColor="#168755" />
        <StatCard label="Operating Expenses" value={`-${formatTaka(summary.operatingExpenses || 0)}`} icon={Receipt} hint={`${expenses.length} vouchers`} />
        <StatCard label={`True Net Profit (${summary.profitMargin}%)`} value={formatTaka(summary.netProfit)} icon={Percent} />
        <StatCard label="Stock Valuation" value={formatTaka(summary.inventoryValuation)} hint="On-hand at COGS" />
      </div>

      {/* Formal Income Statement + Multi-Series P&L Trajectory */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <Card className="xl:col-span-5" title="Formal Income Statement (P&L)" description="Real-time accrual breakdown" bodyClassName="p-0">
          <table className="w-full text-xs">
            <thead className="bg-gray-50 text-gray-500 text-[10.5px] uppercase border-b">
              <tr>
                <th className="py-2.5 px-4 text-left">Line Item</th>
                <th className="py-2.5 px-3 text-right">Amount</th>
                <th className="py-2.5 px-4 text-right">% Rev</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {statementRows.map((r) => (
                <tr key={r.label} className={r.highlight ? "bg-emerald-50/70" : r.bold ? "bg-gray-50/60" : ""}>
                  <td className={`py-2.5 px-4 ${r.bold ? "font-extrabold text-[#1e1e1e]" : "text-gray-600"}`}>{r.label}</td>
                  <td
                    className={`py-2.5 px-3 text-right font-mono ${
                      r.bold ? "font-extrabold" : "font-semibold"
                    } ${r.amount < 0 ? "text-rose-600" : r.highlight ? "text-emerald-800 text-sm" : "text-[#1e1e1e]"}`}
                  >
                    {r.amount < 0 ? `-${formatTaka(Math.abs(r.amount))}` : formatTaka(r.amount)}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono text-gray-500">{r.pct}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card className="xl:col-span-7" title="14-Day Revenue vs. Gross Profit Trend" description="Hover any point for exact daily figures">
          <AreaChart
            data={dailyPnL}
            series={[
              { key: "revenue", label: "Gross Revenue", color: "#ff9149" },
              { key: "profit", label: "Gross Profit", color: "#168755" },
            ]}
            height={280}
            formatValue={(v) => formatTaka(v)}
          />
        </Card>
      </div>

      {/* Donuts + Category Profit Contribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card title="Channel Revenue Split">
          <DonutChart
            segments={Object.entries(channelBreakdown).map(([k, v]) => ({
              label: k,
              value: v.total,
              color: CH_COLORS[k] || "#64748b",
            }))}
            centerLabel="Total"
            centerValue={formatTaka(summary.grossRevenue)}
            formatValue={(v) => formatTaka(v)}
          />
        </Card>
        <Card title="Payment Collection Mix">
          <DonutChart
            segments={Object.entries(paymentBreakdown).map(([k, v]) => ({
              label: k,
              value: v.total,
              color: PM_COLORS[k] || "#64748b",
            }))}
            centerLabel="Orders"
            centerValue={String(summary.activeOrdersCount)}
            formatValue={(v) => formatTaka(v)}
          />
        </Card>
        <Card title="Gross Profit by Category">
          <BarList
            items={categoryBreakdown.map((c) => ({
              label: c.category,
              sub: `${c.qty} pcs`,
              value: Math.max(0, c.revenue - c.cogs),
            }))}
            color="#168755"
            formatValue={(v) => formatTaka(v)}
          />
        </Card>
      </div>

      {/* Operating Expenses DataTable */}
      <DataTable
        rows={expenses}
        rowKey={(e) => e.id}
        loading={loading}
        selectable={false}
        storageKey="finance_expenses_v5"
        exportFileName="operating-expenses"
        searchPlaceholder="Search expense title, category, voucher ref… (/)"
        searchFn={(e, q) =>
          e.title.toLowerCase().includes(q) || e.category.toLowerCase().includes(q) || (e.referenceNo || "").toLowerCase().includes(q)
        }
        columns={[
          { key: "date", header: "Date", sortValue: (e) => e.expenseDate, cell: (e) => <span>{new Date(e.expenseDate).toLocaleDateString()}</span> },
          { key: "title", header: "Expense Voucher", sortValue: (e) => e.title, cell: (e) => <span className="font-bold text-[#1e1e1e]">{e.title}</span> },
          { key: "cat", header: "Cost Center", sortValue: (e) => e.category, cell: (e) => <Badge tone="gray">{e.category}</Badge> },
          { key: "ref", header: "Invoice Ref", cell: (e) => <span className="font-mono text-[11px] text-gray-500">{e.referenceNo || "—"}</span> },
          { key: "by", header: "Recorded By", cell: (e) => <span className="text-gray-500">{e.recordedBy || "Admin"}</span> },
          { key: "amount", header: "Amount", align: "right", sortValue: (e) => e.amount, cell: (e) => <span className="font-extrabold text-rose-600">-{formatTaka(e.amount)}</span> },
          {
            key: "del",
            header: "",
            align: "right",
            cell: (e) =>
              hasPermission("expenses:write") ? (
                <Button variant="ghost" size="sm" icon={Trash2} onClick={() => handleDeleteExpense(e)} />
              ) : null,
          },
        ]}
      />

      {/* Log Expense Drawer */}
      <Drawer
        open={expDrawer}
        onClose={() => setExpDrawer(false)}
        title="Log Operating Expense Voucher"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setExpDrawer(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => handleAddExpense()}>
              Record Expense
            </Button>
          </div>
        }
      >
        <form onSubmit={handleAddExpense} className="space-y-3.5 text-xs">
          <Field label="Expense Description *">
            <input required value={expForm.title} onChange={(e) => setExpForm((f) => ({ ...f, title: e.target.value }))} placeholder="Meta Conversion Ads" className={inputClass} />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Cost Category">
              <select value={expForm.category} onChange={(e) => setExpForm((f) => ({ ...f, category: e.target.value as (typeof EXPENSE_CATS)[number] }))} className={inputClass}>
                {EXPENSE_CATS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Amount (৳) *">
              <input type="number" required min={1} value={expForm.amount} onChange={(e) => setExpForm((f) => ({ ...f, amount: e.target.value }))} className={inputClass} />
            </Field>
          </div>
          <Field label="Invoice / Voucher Reference">
            <input value={expForm.referenceNo} onChange={(e) => setExpForm((f) => ({ ...f, referenceNo: e.target.value }))} className={`${inputClass} font-mono`} />
          </Field>
          <Field label="Notes">
            <textarea rows={2} value={expForm.notes} onChange={(e) => setExpForm((f) => ({ ...f, notes: e.target.value }))} className={inputClass} />
          </Field>
        </form>
      </Drawer>
    </div>
  );
}
