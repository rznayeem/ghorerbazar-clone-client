"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ArrowRightCircle, Copy, DollarSign, MessageCircle, Phone, PhoneMissed, RefreshCw, TrendingUp } from "lucide-react";
import { apiRequest, formatTaka } from "@/lib/api";
import { useStore } from "@/context/StoreContext";
import {
  Badge,
  Button,
  DataTable,
  Drawer,
  PageHeader,
  SegmentedControl,
  StatCard,
  statusTone,
  useConfirm,
} from "@/components/admin/ui";

interface IncompleteOrderRecord {
  id: number;
  phone: string;
  customerName?: string | null;
  shippingAddress?: string | null;
  deliveryZone: string;
  cartItems: { name?: string; price?: number; quantity?: number }[];
  cartTotal: number;
  status: "NEW" | "CALLED" | "RECOVERED" | "DISMISSED";
  notes?: string | null;
  convertedOrderNo?: string | null;
  updatedAt: string;
}

export default function AdminIncompleteOrdersPage() {
  const { showToast } = useStore();
  const confirm = useConfirm();

  const [items, setItems] = useState<IncompleteOrderRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedLead, setSelectedLead] = useState<IncompleteOrderRecord | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiRequest<{ success: boolean; incompleteOrders: IncompleteOrderRecord[] }>(
        "/api/admin/incomplete-orders"
      );
      setItems(res.incompleteOrders || []);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to load incomplete checkouts", "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    load();
  }, [load]);

  const updateStatus = async (id: number, status: IncompleteOrderRecord["status"]) => {
    setBusyId(id);
    try {
      const res = await apiRequest<{ success: boolean; incompleteOrder: IncompleteOrderRecord }>(
        `/api/admin/incomplete-orders/${id}`,
        { method: "PATCH", body: JSON.stringify({ status }) }
      );
      setItems((prev) => prev.map((x) => (x.id === id ? res.incompleteOrder : x)));
      if (selectedLead?.id === id) setSelectedLead(res.incompleteOrder);
      showToast(`Lead marked ${status}`, "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Update failed", "error");
    } finally {
      setBusyId(null);
    }
  };

  const convertToOrder = async (lead: IncompleteOrderRecord) => {
    if (
      !(await confirm({
        title: `Convert ${lead.phone} cart (${formatTaka(lead.cartTotal)}) into a live order?`,
        description: "Creates a confirmed COD order, deducts inventory, and marks this abandoned lead RECOVERED.",
        confirmText: "Convert to Order",
      }))
    ) {
      return;
    }
    setBusyId(lead.id);
    try {
      const res = await apiRequest<{ success: boolean; order: { orderNo: string } }>(
        `/api/admin/incomplete-orders/${lead.id}/convert`,
        { method: "POST" }
      );
      showToast(`Recovered! Created Order ${res.order.orderNo}`, "success");
      setSelectedLead(null);
      load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Conversion failed", "error");
    } finally {
      setBusyId(null);
    }
  };

  const visible = statusFilter === "ALL" ? items : items.filter((i) => i.status === statusFilter);
  const totalValue = items.reduce((s, x) => s + x.cartTotal, 0);
  const pipelineValue = items.filter((i) => i.status === "NEW" || i.status === "CALLED").reduce((s, x) => s + x.cartTotal, 0);
  const recoveredValue = items.filter((i) => i.status === "RECOVERED").reduce((s, x) => s + x.cartTotal, 0);
  const rate = items.length ? Math.round((items.filter((i) => i.status === "RECOVERED").length / items.length) * 100) : 0;

  const waUrlFor = (lead: IncompleteOrderRecord) => {
    const clean = lead.phone.replace(/\D/g, "");
    const num = clean.startsWith("0") ? `88${clean}` : clean;
    const msg = encodeURIComponent(
      `Assalamu Alaikum ${lead.customerName || ""}, your Adi Swad cart (${formatTaka(
        lead.cartTotal
      )}) is reserved! Reply YES or use code WELCOME10 to confirm fast delivery.`
    );
    return `https://wa.me/${num}?text=${msg}`;
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Abandoned Checkout Recovery & Tele-Sales Desk"
        description="Real-time checkout capture when shoppers enter a mobile number without completing payment — 1-click WhatsApp & order conversion."
        icon={PhoneMissed}
        actions={
          <Button variant="secondary" icon={RefreshCw} onClick={load}>
            Refresh Leads
          </Button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatCard label="Captured Cart Value" value={formatTaka(totalValue)} icon={DollarSign} hint={`${items.length} checkouts`} />
        <StatCard label="Active Tele-Sales Pipeline" value={formatTaka(pipelineValue)} icon={PhoneMissed} hint="NEW + CALLED leads" />
        <StatCard label="Recovered Revenue" value={formatTaka(recoveredValue)} icon={TrendingUp} hint="Converted to orders" />
        <StatCard label="Recovery Conversion Rate" value={`${rate}%`} icon={TrendingUp} />
      </div>

      <SegmentedControl
        size="sm"
        value={statusFilter}
        onChange={setStatusFilter}
        options={[
          { value: "ALL", label: "All Leads", count: items.length },
          { value: "NEW", label: "New", count: items.filter((i) => i.status === "NEW").length },
          { value: "CALLED", label: "Called", count: items.filter((i) => i.status === "CALLED").length },
          { value: "RECOVERED", label: "Recovered", count: items.filter((i) => i.status === "RECOVERED").length },
          { value: "DISMISSED", label: "Dismissed", count: items.filter((i) => i.status === "DISMISSED").length },
        ]}
      />

      <DataTable
        rows={visible}
        rowKey={(l) => l.id}
        loading={loading}
        selectable={false}
        storageKey="incomplete_v5"
        exportFileName="abandoned-checkouts"
        onRowClick={(l) => setSelectedLead(l)}
        searchPlaceholder="Search shopper name, phone, address… (/)"
        searchFn={(l, q) =>
          l.phone.includes(q) || (l.customerName || "").toLowerCase().includes(q) || (l.shippingAddress || "").toLowerCase().includes(q)
        }
        columns={[
          {
            key: "shopper",
            header: "Shopper & Phone",
            sortValue: (l) => l.customerName || l.phone,
            cell: (l) => (
              <div>
                <div className="font-bold text-[#1e1e1e]">{l.customerName || "Guest Shopper"}</div>
                <div className="font-mono text-[11px] text-[#ff9149] font-bold">{l.phone}</div>
              </div>
            ),
          },
          {
            key: "cart",
            header: "Cart Items",
            cell: (l) => (
              <div className="text-[11px] text-gray-600 max-w-xs truncate">
                {(l.cartItems || []).map((c) => `${c.name} ×${c.quantity || 1}`).join(", ") || "—"}
              </div>
            ),
          },
          {
            key: "value",
            header: "Cart Value",
            align: "right",
            sortValue: (l) => l.cartTotal,
            cell: (l) => <span className="font-extrabold text-[#1e1e1e]">{formatTaka(l.cartTotal)}</span>,
          },
          {
            key: "status",
            header: "Status",
            sortValue: (l) => l.status,
            cell: (l) =>
              l.convertedOrderNo ? (
                <Badge tone="green" dot>
                  Order {l.convertedOrderNo}
                </Badge>
              ) : (
                <Badge tone={statusTone(l.status)} dot>
                  {l.status}
                </Badge>
              ),
          },
          {
            key: "actions",
            header: "Tele-Sales Action",
            align: "right",
            cell: (l) => (
              <div className="inline-flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                <a
                  href={`tel:${l.phone}`}
                  className="px-2.5 py-1.5 rounded-lg border text-[11px] font-bold hover:border-[#ff9149] inline-flex items-center gap-1"
                >
                  <Phone className="w-3 h-3 text-[#ff9149]" /> Call
                </a>
                <a
                  href={waUrlFor(l)}
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1.5 rounded-lg bg-[#25D366] text-white text-[11px] font-bold inline-flex items-center gap-1"
                >
                  <MessageCircle className="w-3 h-3" /> WA
                </a>
                {!l.convertedOrderNo && (
                  <Button
                    variant="dark"
                    size="sm"
                    icon={ArrowRightCircle}
                    disabled={busyId === l.id}
                    onClick={() => convertToOrder(l)}
                  >
                    Convert
                  </Button>
                )}
              </div>
            ),
          },
        ]}
      />

      <Drawer
        open={Boolean(selectedLead)}
        onClose={() => setSelectedLead(null)}
        title={selectedLead ? `${selectedLead.customerName || "Guest"} • ${selectedLead.phone}` : "Lead"}
        subtitle={selectedLead ? `Captured ${new Date(selectedLead.updatedAt).toLocaleString()}` : undefined}
        footer={
          selectedLead && !selectedLead.convertedOrderNo ? (
            <div className="flex justify-between gap-2">
              <div className="flex gap-1.5">
                <Button variant="secondary" size="sm" onClick={() => updateStatus(selectedLead.id, "CALLED")}>
                  Mark Called
                </Button>
                <Button variant="ghost" size="sm" onClick={() => updateStatus(selectedLead.id, "DISMISSED")}>
                  Dismiss
                </Button>
              </div>
              <Button variant="primary" icon={ArrowRightCircle} onClick={() => convertToOrder(selectedLead)}>
                Convert to Order ({formatTaka(selectedLead.cartTotal)})
              </Button>
            </div>
          ) : undefined
        }
      >
        {selectedLead && (
          <div className="space-y-4 text-xs">
            <div className="p-3.5 rounded-xl bg-[#FDF6EE] border space-y-1">
              <div className="font-bold text-[#1e1e1e]">Shipping Draft</div>
              <div>{selectedLead.shippingAddress || "Address not entered yet"}</div>
              <Badge tone="gray">{selectedLead.deliveryZone}</Badge>
            </div>

            <div className="space-y-2">
              <div className="font-extrabold text-[#1e1e1e]">Abandoned Cart Items</div>
              {(selectedLead.cartItems || []).map((c, idx) => (
                <div key={idx} className="p-2.5 rounded-xl border flex justify-between">
                  <span className="font-semibold">
                    {c.name} × {c.quantity || 1}
                  </span>
                  <span className="font-extrabold">{formatTaka((c.price || 0) * (c.quantity || 1))}</span>
                </div>
              ))}
            </div>

            <div className="p-3.5 rounded-xl border bg-[#FFF4EB]/70 border-[#FFD9BD] space-y-2">
              <div className="font-extrabold text-[#1e1e1e]">1-Click Recovery Script (Bangla / English)</div>
              <p className="text-gray-700">
                &ldquo;আসসালামু আলাইকুম {selectedLead.customerName || "স্যার/ম্যাম"}, আদি স্বাদে আপনার{" "}
                {formatTaka(selectedLead.cartTotal)} টাকার অর্ডারটি অসম্পূর্ণ রয়েছে। আমরা কি ক্যাশ অন ডেলিভারিতে অর্ডারটি কনফার্ম করে দেব?&rdquo;
              </p>
              <Button
                variant="secondary"
                size="sm"
                icon={Copy}
                onClick={() => {
                  navigator.clipboard?.writeText(
                    `আসসালামু আলাইকুম ${selectedLead.customerName || ""}, আদি স্বাদে আপনার ${formatTaka(
                      selectedLead.cartTotal
                    )} টাকার অর্ডারটি কনফার্ম করতে সাহায্য করতে পারি?`
                  );
                  showToast("Copied Bangla recovery script!", "success");
                }}
              >
                Copy Script
              </Button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
