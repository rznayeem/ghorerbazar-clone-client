"use client";

import React, { useCallback, useEffect, useState } from "react";
import { CheckCircle2, DollarSign, PackageCheck, Plus, RefreshCw, RotateCcw } from "lucide-react";
import { apiRequest, formatTaka } from "@/lib/api";
import { useStore } from "@/context/StoreContext";
import {
  Badge,
  Button,
  DataTable,
  Drawer,
  Field,
  PageHeader,
  SegmentedControl,
  StatCard,
  Toggle,
  inputClass,
  statusTone,
} from "@/components/admin/ui";

interface ReturnRequestRecord {
  id: number;
  rmaNo: string;
  orderId: number;
  orderNo: string;
  customerName: string;
  customerPhone: string;
  type: "RETURN" | "EXCHANGE" | "REFUND";
  status: "REQUESTED" | "APPROVED" | "RECEIVED" | "REFUNDED" | "EXCHANGED" | "REJECTED";
  reason: string;
  refundAmount: number;
  restockItems: boolean;
  restocked: boolean;
  adminNote?: string | null;
  items?: { productId?: number; productName: string; quantity: number; unitPrice: number }[];
  order?: { orderNo: string; totalAmount: number; status: string; paymentStatus: string };
  createdAt: string;
}

const RMA_STEPS: ReturnRequestRecord["status"][] = ["REQUESTED", "APPROVED", "RECEIVED", "REFUNDED", "EXCHANGED", "REJECTED"];

export default function AdminReturnsPage() {
  const { showToast } = useStore();
  const [returns, setReturns] = useState<ReturnRequestRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [selectedRma, setSelectedRma] = useState<ReturnRequestRecord | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    orderNo: "",
    type: "RETURN" as "RETURN" | "EXCHANGE" | "REFUND",
    reason: "",
    refundAmount: "",
    restockItems: true,
    adminNote: "",
  });

  const loadReturns = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiRequest<{ success: boolean; returns: ReturnRequestRecord[] }>("/api/admin/returns");
      setReturns(res.returns || []);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to load returns", "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadReturns();
  }, [loadReturns]);

  const handleCreate = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setSubmitting(true);
    try {
      await apiRequest("/api/admin/returns", {
        method: "POST",
        body: JSON.stringify({
          orderNo: form.orderNo.trim(),
          type: form.type,
          reason: form.reason.trim(),
          refundAmount: form.refundAmount ? Number(form.refundAmount) : 0,
          restockItems: form.restockItems,
          adminNote: form.adminNote.trim() || null,
        }),
      });
      showToast("RMA request created", "success");
      setCreateOpen(false);
      setForm({ orderNo: "", type: "RETURN", reason: "", refundAmount: "", restockItems: true, adminNote: "" });
      loadReturns();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to create RMA", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const updateStatus = async (rma: ReturnRequestRecord, status: ReturnRequestRecord["status"]) => {
    try {
      const res = await apiRequest<{ success: boolean; returnRequest: ReturnRequestRecord }>(`/api/admin/returns/${rma.id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      const merged = { ...rma, ...res.returnRequest };
      setReturns((prev) => prev.map((item) => (item.id === rma.id ? merged : item)));
      if (selectedRma?.id === rma.id) setSelectedRma(merged);
      showToast(
        `${rma.rmaNo} → ${status}${res.returnRequest.restocked && !rma.restocked ? " (warehouse stock restored!)" : ""}`,
        "success"
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to update RMA", "error");
    }
  };

  const visible = filterStatus === "ALL" ? returns : returns.filter((r) => r.status === filterStatus);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Happy Return, Exchange & Refund Desk (RMA)"
        description="Inspect returned parcels, trigger automatic warehouse stock restoration on receipt, and reconcile order refunds."
        icon={RotateCcw}
        actions={
          <>
            <Button variant="secondary" icon={RefreshCw} onClick={loadReturns}>
              Refresh
            </Button>
            <Button variant="primary" icon={Plus} onClick={() => setCreateOpen(true)}>
              Log RMA Request
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatCard label="Total RMAs" value={String(returns.length)} icon={RotateCcw} />
        <StatCard
          label="Open / Needs Action"
          value={String(returns.filter((r) => r.status === "REQUESTED" || r.status === "APPROVED").length)}
          icon={RotateCcw}
          hint="Pending inspection"
        />
        <StatCard
          label="Auto-Restocked RMAs"
          value={String(returns.filter((r) => r.restocked).length)}
          icon={PackageCheck}
          hint="Synced to stock ledger"
        />
        <StatCard
          label="Refunded Total"
          value={formatTaka(returns.filter((r) => r.status === "REFUNDED").reduce((s, r) => s + r.refundAmount, 0))}
          icon={DollarSign}
        />
      </div>

      <SegmentedControl
        size="sm"
        value={filterStatus}
        onChange={setFilterStatus}
        options={[
          { value: "ALL", label: "All", count: returns.length },
          ...RMA_STEPS.map((s) => ({ value: s, label: s, count: returns.filter((r) => r.status === s).length })),
        ]}
      />

      <DataTable
        rows={visible}
        rowKey={(r) => r.id}
        loading={loading}
        selectable={false}
        storageKey="returns_v5"
        exportFileName="ghorerbazar-rmas"
        onRowClick={(r) => setSelectedRma(r)}
        searchPlaceholder="Search RMA #, Order #, customer, phone… (/)"
        searchFn={(r, q) =>
          r.rmaNo.toLowerCase().includes(q) ||
          r.orderNo.toLowerCase().includes(q) ||
          r.customerName.toLowerCase().includes(q) ||
          r.customerPhone.includes(q)
        }
        columns={[
          {
            key: "rma",
            header: "RMA / Order",
            sortValue: (r) => r.rmaNo,
            cell: (r) => (
              <div>
                <div className="font-mono font-extrabold text-[#041f1e]">{r.rmaNo}</div>
                <div className="text-[11px] font-mono text-gray-500">Order {r.orderNo}</div>
              </div>
            ),
          },
          {
            key: "customer",
            header: "Customer",
            sortValue: (r) => r.customerName,
            cell: (r) => (
              <div>
                <div className="font-bold text-[#222831]">{r.customerName}</div>
                <div className="text-[11px] text-gray-500">{r.customerPhone}</div>
              </div>
            ),
          },
          {
            key: "reason",
            header: "Type & Reason",
            cell: (r) => (
              <div className="max-w-xs">
                <Badge tone={r.type === "REFUND" ? "red" : r.type === "EXCHANGE" ? "blue" : "orange"}>{r.type}</Badge>
                <p className="text-gray-700 mt-1 line-clamp-2">{r.reason}</p>
              </div>
            ),
          },
          {
            key: "refund",
            header: "Refund ৳",
            align: "right",
            sortValue: (r) => r.refundAmount,
            cell: (r) => <span className="font-extrabold">{formatTaka(r.refundAmount)}</span>,
          },
          {
            key: "stock",
            header: "Inventory Sync",
            cell: (r) =>
              r.restocked ? (
                <Badge tone="green" dot>
                  Restocked
                </Badge>
              ) : r.restockItems ? (
                <Badge tone="amber">On Receive</Badge>
              ) : (
                <Badge tone="gray">Write-off</Badge>
              ),
          },
          {
            key: "status",
            header: "Status",
            sortValue: (r) => r.status,
            cell: (r) => (
              <div onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-2">
                <Badge tone={statusTone(r.status)} dot>
                  {r.status}
                </Badge>
                <select
                  value={r.status}
                  onChange={(e) => updateStatus(r, e.target.value as ReturnRequestRecord["status"])}
                  className="border border-gray-200 rounded-md px-2 py-1 text-[11px] font-bold bg-white"
                >
                  {RMA_STEPS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            ),
          },
        ]}
      />

      {/* RMA Inspection Drawer */}
      <Drawer
        open={Boolean(selectedRma)}
        onClose={() => setSelectedRma(null)}
        title={selectedRma ? `${selectedRma.rmaNo} — Order ${selectedRma.orderNo}` : "RMA"}
        subtitle={selectedRma ? `${selectedRma.customerName} (${selectedRma.customerPhone})` : undefined}
      >
        {selectedRma && (
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-xl bg-[#FBF9F5] border space-y-2">
              <div className="text-[10px] font-extrabold uppercase text-gray-400">RMA Lifecycle Transitions</div>
              <div className="grid grid-cols-3 gap-1.5">
                {RMA_STEPS.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => updateStatus(selectedRma, st)}
                    className={`py-2 px-2.5 rounded-lg border font-extrabold text-[11px] inline-flex items-center justify-center gap-1 transition ${
                      selectedRma.status === st
                        ? "bg-[#041f1e] text-white border-[#041f1e]"
                        : "bg-white hover:border-[#f48721]"
                    }`}
                  >
                    {selectedRma.status === st && <CheckCircle2 className="w-3.5 h-3.5 text-[#f48721]" />}
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border space-y-1.5">
              <div className="font-extrabold text-[#222831]">Customer Claim Reason</div>
              <p className="text-gray-700 leading-relaxed">{selectedRma.reason}</p>
              <div className="pt-2 border-t flex justify-between">
                <span>Refund Amount:</span>
                <span className="font-extrabold text-[#f48721]">{formatTaka(selectedRma.refundAmount)}</span>
              </div>
            </div>
          </div>
        )}
      </Drawer>

      {/* Create RMA Drawer */}
      <Drawer
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Log Customer Return / Exchange (RMA)"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" disabled={submitting} onClick={() => handleCreate()}>
              {submitting ? "Creating..." : "Create RMA"}
            </Button>
          </div>
        }
      >
        <form onSubmit={handleCreate} className="space-y-3.5 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Order Number *">
              <input
                required
                placeholder="GB-2026-1001"
                value={form.orderNo}
                onChange={(e) => setForm((f) => ({ ...f, orderNo: e.target.value }))}
                className={`${inputClass} font-mono`}
              />
            </Field>
            <Field label="Request Type">
              <select
                value={form.type}
                onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as typeof form.type }))}
                className={inputClass}
              >
                <option value="RETURN">RETURN</option>
                <option value="EXCHANGE">EXCHANGE</option>
                <option value="REFUND">REFUND</option>
              </select>
            </Field>
          </div>
          <Field label="Customer Reason *">
            <textarea
              required
              rows={3}
              value={form.reason}
              onChange={(e) => setForm((f) => ({ ...f, reason: e.target.value }))}
              className={inputClass}
            />
          </Field>
          <Field label="Refund Amount (৳ — 0 for exchange)">
            <input
              type="number"
              min={0}
              value={form.refundAmount}
              onChange={(e) => setForm((f) => ({ ...f, refundAmount: e.target.value }))}
              className={inputClass}
            />
          </Field>
          <Toggle
            checked={form.restockItems}
            onChange={(v) => setForm((f) => ({ ...f, restockItems: v }))}
            label="Automatically restock undamaged items when marked RECEIVED"
          />
          <Field label="Internal Admin Note">
            <input value={form.adminNote} onChange={(e) => setForm((f) => ({ ...f, adminNote: e.target.value }))} className={inputClass} />
          </Field>
        </form>
      </Drawer>
    </div>
  );
}
