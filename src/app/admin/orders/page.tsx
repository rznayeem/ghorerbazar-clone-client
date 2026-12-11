"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Barcode,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  DollarSign,
  Download,
  Edit3,
  Kanban,
  ListFilter,
  PackageCheck,
  Plus,
  Printer,
  RefreshCw,
  ShieldAlert,
  ShoppingBag,
  Trash2,
  Truck,
} from "lucide-react";
import { API_BASE, apiRequest, formatTaka, getStoredToken } from "@/lib/api";
import type { OrderRecord, Product } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import SafeImage from "@/components/storefront/SafeImage";
import BarcodeSvg from "@/components/admin/BarcodeSvg";
import {
  Badge,
  Button,
  DataTable,
  DateRangePicker,
  Drawer,
  Field,
  Modal,
  PageHeader,
  SegmentedControl,
  StatCard,
  inRange,
  inputClass,
  rangeFromPreset,
  statusTone,
  useConfirm,
  type DateRange,
} from "@/components/admin/ui";

const ALL_STATUSES: OrderRecord["status"][] = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
  "RETURNED",
];
const KANBAN_COLS: OrderRecord["status"][] = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];
const COURIERS = ["STEADFAST", "PATHAO", "REDX", "PAPERFLY", "OWN_RIDER"] as const;

interface FraudReport {
  totalOrders: number;
  deliveredCount: number;
  cancelledCount: number;
  returnedCount: number;
  successRate: number;
  fraudScore: number;
  riskLevel: "LOW" | "MEDIUM" | "HIGH";
  notes: string;
}

export default function AdminOrdersPage() {
  const { showToast } = useStore();
  const confirm = useConfirm();

  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [catalog, setCatalog] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [viewMode, setViewMode] = useState<"table" | "kanban">("table");
  const [range, setRange] = useState<DateRange>(() => rangeFromPreset("90d"));
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [channelFilter, setChannelFilter] = useState("ALL");

  // Bulk toolbar state
  const [bulkStatusTarget, setBulkStatusTarget] = useState<OrderRecord["status"]>("CONFIRMED");
  const [bulkCourier, setBulkCourier] = useState<(typeof COURIERS)[number]>("STEADFAST");
  const [labelOrders, setLabelOrders] = useState<OrderRecord[]>([]);
  const [dragOrderId, setDragOrderId] = useState<number | null>(null);

  // Order Detail Drawer
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);
  const [drawerTab, setDrawerTab] = useState<"overview" | "fulfilment" | "timeline" | "items">("overview");
  const [fraudReport, setFraudReport] = useState<FraudReport | null>(null);
  const [editStatus, setEditStatus] = useState<OrderRecord["status"]>("PENDING");
  const [editPaymentStatus, setEditPaymentStatus] = useState<OrderRecord["paymentStatus"]>("UNPAID");
  const [editAdminNotes, setEditAdminNotes] = useState("");
  const [trackingNote, setTrackingNote] = useState("");
  const [courierProvider, setCourierProvider] = useState<(typeof COURIERS)[number]>("STEADFAST");
  const [savingOrder, setSavingOrder] = useState(false);

  // Scan-to-Pack inside Drawer
  const [packScanInput, setPackScanInput] = useState("");
  const [packedCounts, setPackedCounts] = useState<Record<number, number>>({});
  const [verifyingPack, setVerifyingPack] = useState(false);

  // Post-Order Item Editor
  const [editRows, setEditRows] = useState<{ productId: number; quantity: number; unitPrice: number }[]>([]);
  const [editShipFee, setEditShipFee] = useState("60");
  const [editDisc, setEditDisc] = useState("0");

  // Manual Phone Order Drawer
  const [manualOpen, setManualOpen] = useState(false);
  const [mName, setMName] = useState("");
  const [mPhone, setMPhone] = useState("");
  const [mAddress, setMAddress] = useState("");
  const [mZone, setMZone] = useState<"INSIDE_DHAKA" | "OUTSIDE_DHAKA">("INSIDE_DHAKA");
  const [mPayment, setMPayment] = useState<"COD" | "BKASH" | "NAGAD" | "SSLCOMMERZ">("COD");
  const [mDiscount, setMDiscount] = useState("0");
  const [mItems, setMItems] = useState<{ productId: number; quantity: number }[]>([]);

  const loadOrders = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiRequest<{ success: boolean; orders: OrderRecord[] }>("/api/admin/orders");
      setOrders(res.orders || []);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to load orders", "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const ensureCatalog = async () => {
    if (catalog.length) return catalog;
    const res = await apiRequest<{ success: boolean; products: Product[] }>("/api/admin/products").catch(() => null);
    if (res?.products) {
      setCatalog(res.products);
      return res.products;
    }
    return [];
  };

  const visibleOrders = useMemo(
    () =>
      orders.filter((o) => {
        if (!inRange(o.createdAt, range)) return false;
        if (statusFilter !== "ALL" && o.status !== statusFilter) return false;
        if (channelFilter !== "ALL" && (o.channel || "WEB") !== channelFilter) return false;
        return true;
      }),
    [orders, range, statusFilter, channelFilter]
  );

  const stats = useMemo(() => {
    const valid = visibleOrders.filter((o) => o.status !== "CANCELLED" && o.status !== "RETURNED");
    return {
      count: visibleOrders.length,
      revenue: valid.reduce((s, o) => s + o.totalAmount, 0),
      pending: visibleOrders.filter((o) => o.status === "PENDING" || o.status === "CONFIRMED").length,
      shipped: visibleOrders.filter((o) => o.status === "SHIPPED" || o.status === "DELIVERED").length,
      packed: visibleOrders.filter((o) => o.packedVerified).length,
    };
  }, [visibleOrders]);

  const openOrder = async (o: OrderRecord, tab: typeof drawerTab = "overview") => {
    setSelectedOrder(o);
    setDrawerTab(tab);
    setEditStatus(o.status);
    setEditPaymentStatus(o.paymentStatus);
    setEditAdminNotes(o.adminNotes || "");
    setTrackingNote("");
    setPackScanInput("");
    setPackedCounts({});
    setFraudReport(null);
    setEditRows(
      o.items.filter((i) => i.productId).map((i) => ({ productId: i.productId!, quantity: i.quantity, unitPrice: i.unitPrice }))
    );
    setEditShipFee(String(o.shippingFee));
    setEditDisc(String(o.discountAmount));
    ensureCatalog();
    apiRequest<{ success: boolean; report: FraudReport }>(`/api/admin/fraud-check/${encodeURIComponent(o.customerPhone)}`)
      .then((res) => setFraudReport(res.report))
      .catch(() => {});
  };

  const applyBulkStatus = async (ids: number[], nextStatus: OrderRecord["status"], clear?: () => void) => {
    if (!ids.length) return;
    if (
      nextStatus === "CANCELLED" &&
      !(await confirm({
        title: `Cancel ${ids.length} order(s)?`,
        description: "Cancelling automatically restores deducted product & variant stock to the warehouse ledger.",
        confirmText: "Cancel & Restock",
        tone: "danger",
      }))
    ) {
      return;
    }
    // Optimistic UI update
    const prevOrders = orders;
    setOrders((cur) => cur.map((o) => (ids.includes(o.id) ? { ...o, status: nextStatus } : o)));
    try {
      const res = await apiRequest<{ success: boolean; updated: { id: number }[]; failed: { id: number }[] }>(
        "/api/admin/orders/bulk-status",
        {
          method: "POST",
          body: JSON.stringify({ orderIds: ids, status: nextStatus }),
        }
      );
      showToast(`Moved ${res.updated.length} order(s) to ${nextStatus}`, "success");
      clear?.();
      loadOrders();
    } catch (err) {
      setOrders(prevOrders);
      showToast(err instanceof Error ? err.message : "Bulk status update failed", "error");
    }
  };

  const handleBulkCourier = async (ids: number[], clear?: () => void) => {
    if (!ids.length) return;
    setSavingOrder(true);
    try {
      const res = await apiRequest<{ success: boolean; results: { trackingCode?: string }[] }>("/api/admin/orders/bulk-courier", {
        method: "POST",
        body: JSON.stringify({ orderIds: ids, provider: bulkCourier }),
      });
      const booked = res.results.filter((r) => r.trackingCode).length;
      showToast(`Booked ${booked}/${ids.length} parcels via ${bulkCourier}`, "success");
      clear?.();
      loadOrders();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Bulk booking failed", "error");
    } finally {
      setSavingOrder(false);
    }
  };

  const handleUpdateOrder = async () => {
    if (!selectedOrder) return;
    setSavingOrder(true);
    try {
      const res = await apiRequest<{ success: boolean; order: OrderRecord }>(`/api/admin/orders/${selectedOrder.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          status: editStatus,
          paymentStatus: editPaymentStatus,
          adminNotes: editAdminNotes,
          trackingNote: trackingNote || undefined,
        }),
      });
      setOrders((prev) => prev.map((o) => (o.id === res.order.id ? res.order : o)));
      setSelectedOrder(res.order);
      setTrackingNote("");
      showToast(`Order ${res.order.orderNo} saved`, "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Update failed", "error");
    } finally {
      setSavingOrder(false);
    }
  };

  const handleBookCourier = async () => {
    if (!selectedOrder) return;
    setSavingOrder(true);
    try {
      const res = await apiRequest<{ success: boolean; booking: { message: string }; order: OrderRecord }>(
        `/api/admin/orders/${selectedOrder.id}/book-courier`,
        { method: "POST", body: JSON.stringify({ provider: courierProvider }) }
      );
      setOrders((prev) => prev.map((o) => (o.id === res.order.id ? res.order : o)));
      setSelectedOrder(res.order);
      showToast(res.booking.message, "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Courier booking failed", "error");
    } finally {
      setSavingOrder(false);
    }
  };

  const handlePackScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder || !packScanInput.trim()) return;
    const code = packScanInput.trim().toLowerCase();
    let matched = selectedOrder.items.find((it) => {
      const p = catalog.find((x) => x.id === it.productId);
      if (!p) return false;
      const varHit = (p.variants || []).some((v) => v.barcode?.toLowerCase() === code || v.sku?.toLowerCase() === code);
      return p.barcode?.toLowerCase() === code || p.sku?.toLowerCase() === code || varHit;
    });
    if (!matched) {
      matched = selectedOrder.items.find((it) => String(it.productId) === code || it.productName.toLowerCase().includes(code));
    }
    if (!matched) {
      showToast(`Barcode "${packScanInput}" does not match any SKU in ${selectedOrder.orderNo}!`, "error");
      setPackScanInput("");
      return;
    }
    const cur = packedCounts[matched.id] || 0;
    if (cur >= matched.quantity) {
      showToast(`Already scanned ${matched.quantity}× ${matched.productName}`, "warning");
      setPackScanInput("");
      return;
    }
    setPackedCounts((prev) => ({ ...prev, [matched!.id]: cur + 1 }));
    showToast(`Scanned ${cur + 1}/${matched.quantity} — ${matched.productName}`, "success");
    setPackScanInput("");
  };

  const handleConfirmPackVerified = async () => {
    if (!selectedOrder) return;
    setVerifyingPack(true);
    try {
      const res = await apiRequest<{ success: boolean; order: OrderRecord }>(
        `/api/admin/orders/${selectedOrder.id}/verify-pack`,
        { method: "POST" }
      );
      setOrders((prev) => prev.map((o) => (o.id === res.order.id ? res.order : o)));
      setSelectedOrder(res.order);
      showToast(`${res.order.orderNo} marked 100% Scan-to-Pack verified!`, "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Pack verification failed", "error");
    } finally {
      setVerifyingPack(false);
    }
  };

  const handleSaveEditedItems = async () => {
    if (!selectedOrder || !editRows.length) return;
    setSavingOrder(true);
    try {
      const res = await apiRequest<{ success: boolean; order: OrderRecord }>(
        `/api/admin/orders/${selectedOrder.id}/items`,
        {
          method: "PUT",
          body: JSON.stringify({
            shippingFee: Number(editShipFee) || 0,
            discountAmount: Number(editDisc) || 0,
            items: editRows,
          }),
        }
      );
      setOrders((prev) => prev.map((o) => (o.id === res.order.id ? res.order : o)));
      setSelectedOrder(res.order);
      setDrawerTab("overview");
      showToast(`Order ${res.order.orderNo} items & stock ledger reconciled!`, "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Item edit failed", "error");
    } finally {
      setSavingOrder(false);
    }
  };

  const handleServerExportCsv = async () => {
    const token = getStoredToken();
    const res = await fetch(`${API_BASE}/api/admin/export/orders.csv`, {
      credentials: "include",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    const text = await res.text();
    const blob = new Blob([text], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `adiswad-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const openManualModal = async () => {
    setManualOpen(true);
    const prods = await ensureCatalog();
    if (prods[0] && !mItems.length) setMItems([{ productId: prods[0].id, quantity: 1 }]);
  };

  const handleCreateManualOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mItems.length) return;
    setSavingOrder(true);
    try {
      const res = await apiRequest<{ success: boolean; order: OrderRecord }>("/api/admin/orders/manual", {
        method: "POST",
        body: JSON.stringify({
          customerName: mName,
          customerPhone: mPhone,
          shippingAddress: mAddress,
          deliveryZone: mZone,
          paymentMethod: mPayment,
          discountAmount: Number(mDiscount) || 0,
          items: mItems,
        }),
      });
      setOrders((prev) => [res.order, ...prev]);
      setManualOpen(false);
      setMName("");
      setMPhone("");
      setMAddress("");
      setMDiscount("0");
      showToast(`Manual Order ${res.order.orderNo} created!`, "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to create order", "error");
    } finally {
      setSavingOrder(false);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Omnichannel Order & Fulfillment Desk"
        description="Kanban dispatch board, barcode Scan-to-Pack verification, Bangladesh courier booking, fraud ratio scoring, and post-order item editing."
        icon={ShoppingBag}
        actions={
          <>
            <DateRangePicker value={range} onChange={setRange} />
            <SegmentedControl
              value={viewMode}
              onChange={setViewMode}
              options={[
                { value: "table", label: "Data Table", icon: ListFilter },
                { value: "kanban", label: "Kanban Board", icon: Kanban },
              ]}
            />
            <Button variant="secondary" icon={Download} onClick={handleServerExportCsv}>
              Full CSV
            </Button>
            <Button variant="primary" icon={Plus} onClick={openManualModal}>
              Phone Order
            </Button>
          </>
        }
      />

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        <StatCard label="Orders in Window" value={stats.count.toLocaleString()} icon={ShoppingBag} hint={`${range.from} → ${range.to}`} />
        <StatCard label="Active Merchandise Value" value={formatTaka(stats.revenue)} icon={DollarSign} hint="Excl. cancelled/returned" />
        <StatCard label="Pending / Needs Call" value={String(stats.pending)} icon={Clock} hint="Awaiting confirmation" />
        <StatCard label="Shipped & Delivered" value={String(stats.shipped)} icon={Truck} hint="Carrier / POS fulfilled" />
        <StatCard label="Scan-to-Pack Verified" value={String(stats.packed)} icon={PackageCheck} hint="Barcode checked" />
      </div>

      {/* Status Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SegmentedControl
          size="sm"
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { value: "ALL", label: "All", count: orders.filter((o) => inRange(o.createdAt, range)).length },
            ...ALL_STATUSES.map((s) => ({
              value: s,
              label: s,
              count: orders.filter((o) => inRange(o.createdAt, range) && o.status === s).length,
            })),
          ]}
        />
        <div className="flex items-center gap-2">
          <select
            value={channelFilter}
            onChange={(e) => setChannelFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-2.5 py-1.5 text-xs font-bold bg-white"
          >
            <option value="ALL">All Channels</option>
            <option value="WEB">Web Storefront</option>
            <option value="POS">POS Counter</option>
            <option value="CAMPAIGN">Ad Funnel</option>
            <option value="PHONE">Phone Desk</option>
          </select>
          <Button variant="secondary" size="sm" icon={RefreshCw} onClick={loadOrders}>
            Sync
          </Button>
        </div>
      </div>

      {/* ==================== VIEW 1: ENTERPRISE DATA TABLE ==================== */}
      {viewMode === "table" ? (
        <DataTable
          rows={visibleOrders}
          rowKey={(o) => o.id}
          loading={loading}
          storageKey="orders_v5"
          exportFileName="adiswad-orders"
          searchPlaceholder="Search Order #, customer, phone, tracking… (/)"
          searchFn={(o, q) =>
            o.orderNo.toLowerCase().includes(q) ||
            o.customerName.toLowerCase().includes(q) ||
            o.customerPhone.includes(q) ||
            (o.courierTrackingCode || "").toLowerCase().includes(q)
          }
          onRowClick={(o) => openOrder(o, "overview")}
          bulkActions={(selected, clear) => (
            <>
              <select
                value={bulkStatusTarget}
                onChange={(e) => setBulkStatusTarget(e.target.value as OrderRecord["status"])}
                className="bg-white text-[#1e1e1e] rounded-md px-2 py-1 text-xs font-bold"
              >
                {ALL_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    Move → {s}
                  </option>
                ))}
              </select>
              <Button
                variant="primary"
                size="sm"
                onClick={() => applyBulkStatus(selected.map((s) => s.id), bulkStatusTarget, clear)}
              >
                Apply Status
              </Button>
              <select
                value={bulkCourier}
                onChange={(e) => setBulkCourier(e.target.value as (typeof COURIERS)[number])}
                className="bg-white text-[#1e1e1e] rounded-md px-2 py-1 text-xs font-bold"
              >
                {COURIERS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <Button
                variant="secondary"
                size="sm"
                icon={Truck}
                onClick={() => handleBulkCourier(selected.map((s) => s.id), clear)}
              >
                Book Courier
              </Button>
              <Button variant="secondary" size="sm" icon={Printer} onClick={() => setLabelOrders(selected)}>
                Labels ({selected.length})
              </Button>
            </>
          )}
          columns={[
            {
              key: "orderNo",
              header: "Order",
              hideable: false,
              sortValue: (o) => o.orderNo,
              cell: (o) => (
                <div>
                  <div className="font-mono font-extrabold text-[#1e1e1e] flex items-center gap-1.5">
                    {o.orderNo}
                    <Badge tone={o.channel === "POS" ? "teal" : o.channel === "CAMPAIGN" ? "indigo" : "gray"}>
                      {o.channel || "WEB"}
                    </Badge>
                  </div>
                  <div className="text-[10px] text-gray-400">{new Date(o.createdAt).toLocaleString()}</div>
                </div>
              ),
            },
            {
              key: "customer",
              header: "Customer & Risk",
              sortValue: (o) => o.customerName,
              cell: (o) => (
                <div>
                  <div className="font-bold text-[#1e1e1e]">{o.customerName}</div>
                  <div className="text-[11px] text-gray-500 flex items-center gap-1.5">
                    <span>{o.customerPhone}</span>
                    {o.fraudRisk && o.fraudRisk !== "LOW" && <Badge tone="red">{o.fraudRisk} RISK</Badge>}
                  </div>
                </div>
              ),
            },
            {
              key: "items",
              header: "Items",
              align: "center",
              sortValue: (o) => o.items.reduce((s, i) => s + i.quantity, 0),
              cell: (o) => (
                <span className="font-bold text-gray-700">{o.items.reduce((s, i) => s + i.quantity, 0)} pcs</span>
              ),
            },
            {
              key: "courier",
              header: "Courier & Pack",
              sortValue: (o) => o.courierProvider || "",
              cell: (o) => (
                <div className="space-y-0.5" onClick={(e) => e.stopPropagation()}>
                  {o.courierProvider ? (
                    <div className="text-[11px]">
                      <span className="font-extrabold text-teal-800">{o.courierProvider}</span>{" "}
                      <span className="font-mono text-gray-500">{o.courierTrackingCode}</span>
                    </div>
                  ) : (
                    <span className="text-[11px] text-gray-400">Unbooked</span>
                  )}
                  {o.packedVerified ? (
                    <div className="text-[10px] font-extrabold text-emerald-700 inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Scan-Packed
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openOrder(o, "fulfilment")}
                      className="block text-[10px] font-bold text-[#ff9149] hover:underline"
                    >
                      Scan-to-Pack →
                    </button>
                  )}
                </div>
              ),
            },
            {
              key: "payment",
              header: "Payment",
              sortValue: (o) => o.paymentStatus,
              cell: (o) => (
                <div>
                  <div className="font-bold text-[11px]">{o.paymentMethod}</div>
                  <Badge tone={statusTone(o.paymentStatus)}>{o.paymentStatus}</Badge>
                </div>
              ),
            },
            {
              key: "total",
              header: "Total",
              align: "right",
              sortValue: (o) => o.totalAmount,
              cell: (o) => <span className="font-extrabold text-[#1e1e1e]">{formatTaka(o.totalAmount)}</span>,
            },
            {
              key: "status",
              header: "Status",
              sortValue: (o) => o.status,
              cell: (o) => (
                <Badge tone={statusTone(o.status)} dot>
                  {o.status}
                </Badge>
              ),
            },
          ]}
        />
      ) : (
        /* ==================== VIEW 2: DRAG-AND-DROP KANBAN DISPATCH BOARD ==================== */
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-6 gap-3 items-start overflow-x-auto pb-2">
          {KANBAN_COLS.map((colStatus) => {
            const colOrders = visibleOrders.filter((o) => o.status === colStatus);
            const colTotal = colOrders.reduce((s, o) => s + o.totalAmount, 0);
            return (
              <div
                key={colStatus}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragOrderId !== null) {
                    const dragged = orders.find((x) => x.id === dragOrderId);
                    if (dragged && dragged.status !== colStatus) {
                      applyBulkStatus([dragOrderId], colStatus);
                    }
                    setDragOrderId(null);
                  }
                }}
                className="bg-gray-100/90 border border-gray-200 rounded-2xl p-2.5 min-h-[480px] flex flex-col gap-2"
              >
                <div className="flex items-center justify-between px-1 py-1">
                  <Badge tone={statusTone(colStatus)} dot>
                    {colStatus} ({colOrders.length})
                  </Badge>
                  <span className="text-[10.5px] font-extrabold text-gray-600">{formatTaka(colTotal)}</span>
                </div>

                <div className="space-y-2 flex-1">
                  {colOrders.map((o) => (
                    <div
                      key={o.id}
                      draggable
                      onDragStart={() => setDragOrderId(o.id)}
                      onClick={() => openOrder(o, "overview")}
                      className="bg-white border border-gray-200 hover:border-[#ff9149] rounded-xl p-3 shadow-xs cursor-grab active:cursor-grabbing space-y-1.5 text-xs transition"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-mono font-extrabold text-[#1e1e1e] text-[11px]">{o.orderNo}</span>
                        <Badge tone={o.paymentStatus === "PAID" ? "green" : "amber"}>{o.paymentMethod}</Badge>
                      </div>
                      <div className="font-bold text-[#1e1e1e] truncate">{o.customerName}</div>
                      <div className="text-[10.5px] text-gray-500">{o.customerPhone}</div>
                      <div className="flex items-center justify-between pt-1.5 border-t border-gray-100">
                        <span className="text-[10px] text-gray-400">
                          {o.items.reduce((s, i) => s + i.quantity, 0)} items
                        </span>
                        <span className="font-extrabold text-[#ff9149]">{formatTaka(o.totalAmount)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ==================== ORDER DETAIL SLIDE-OVER DRAWER ==================== */}
      <Drawer
        open={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        width="xl"
        title={selectedOrder ? `Order ${selectedOrder.orderNo}` : "Order"}
        subtitle={
          selectedOrder
            ? `${new Date(selectedOrder.createdAt).toLocaleString()} • ${selectedOrder.channel || "WEB"} Channel`
            : undefined
        }
        headerExtra={
          selectedOrder ? (
            <Button variant="secondary" size="sm" icon={Printer} onClick={() => setLabelOrders([selectedOrder])}>
              Label / Print
            </Button>
          ) : null
        }
        footer={
          selectedOrder && drawerTab === "overview" ? (
            <div className="flex items-center justify-between gap-2">
              <Badge tone={statusTone(selectedOrder.status)} dot>
                Current: {selectedOrder.status}
              </Badge>
              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => setSelectedOrder(null)}>
                  Close
                </Button>
                <Button variant="primary" disabled={savingOrder} onClick={handleUpdateOrder}>
                  {savingOrder ? "Saving..." : "Save Order Update"}
                </Button>
              </div>
            </div>
          ) : undefined
        }
      >
        {selectedOrder && (
          <div className="space-y-4 text-xs">
            <SegmentedControl
              size="sm"
              value={drawerTab}
              onChange={setDrawerTab}
              options={[
                { value: "overview", label: "Overview & Status" },
                { value: "fulfilment", label: "Courier & Scan-to-Pack", icon: Barcode },
                { value: "timeline", label: "Audit Timeline", count: selectedOrder.trackingHistory?.length || 0 },
                { value: "items", label: "Edit Items", icon: Edit3 },
              ]}
            />

            {fraudReport && (
              <div
                className={`p-3 rounded-xl border flex flex-wrap items-center justify-between gap-2 ${
                  fraudReport.riskLevel === "HIGH"
                    ? "bg-rose-50 border-rose-200 text-rose-900"
                    : fraudReport.riskLevel === "MEDIUM"
                      ? "bg-amber-50 border-amber-200 text-amber-900"
                      : "bg-emerald-50 border-emerald-200 text-emerald-900"
                }`}
              >
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <div>
                    <div className="font-extrabold">
                      Courier Fraud Intelligence: {fraudReport.riskLevel} RISK ({fraudReport.successRate}% Delivery Ratio)
                    </div>
                    <div className="text-[11px] opacity-80">{fraudReport.notes}</div>
                  </div>
                </div>
                <div className="font-bold text-[11px]">
                  ✓ {fraudReport.deliveredCount} • ✕ {fraudReport.cancelledCount} • ↺ {fraudReport.returnedCount}
                </div>
              </div>
            )}

            {drawerTab === "overview" && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#FDF6EE] border space-y-1">
                    <div className="text-[10px] font-extrabold uppercase text-gray-400">Customer &amp; Destination</div>
                    <div className="font-extrabold text-sm text-[#1e1e1e]">{selectedOrder.customerName}</div>
                    <div className="font-semibold">{selectedOrder.customerPhone}</div>
                    <div className="text-gray-600">{selectedOrder.shippingAddress}</div>
                    <Badge tone="gray">{selectedOrder.deliveryZone}</Badge>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#FDF6EE] border space-y-1.5">
                    <div className="text-[10px] font-extrabold uppercase text-gray-400">Order Economics</div>
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-bold">{formatTaka(selectedOrder.subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Discount</span>
                      <span className="font-bold text-emerald-700">-{formatTaka(selectedOrder.discountAmount)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery Fee</span>
                      <span className="font-bold">{formatTaka(selectedOrder.shippingFee)}</span>
                    </div>
                    <div className="flex justify-between pt-1.5 border-t text-sm font-extrabold">
                      <span>Grand Total</span>
                      <span className="text-[#ff9149]">{formatTaka(selectedOrder.totalAmount)}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="font-extrabold text-[#1e1e1e]">Line Items ({selectedOrder.items.length})</div>
                  {selectedOrder.items.map((it) => (
                    <div key={it.id} className="flex items-center gap-3 p-2.5 rounded-xl border">
                      <SafeImage src={it.productImage} alt="" className="w-10 h-10 rounded-lg object-cover border shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-[#1e1e1e] truncate">{it.productName}</div>
                        <div className="text-gray-500">
                          {formatTaka(it.unitPrice)} × {it.quantity}
                        </div>
                      </div>
                      <div className="font-extrabold">{formatTaka(it.lineTotal)}</div>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-gray-50 border space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Fulfillment Status">
                      <select
                        value={editStatus}
                        onChange={(e) => setEditStatus(e.target.value as OrderRecord["status"])}
                        className={inputClass}
                      >
                        {ALL_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Payment Status">
                      <select
                        value={editPaymentStatus}
                        onChange={(e) => setEditPaymentStatus(e.target.value as OrderRecord["paymentStatus"])}
                        className={inputClass}
                      >
                        <option value="UNPAID">UNPAID</option>
                        <option value="PAID">PAID</option>
                        <option value="REFUNDED">REFUNDED</option>
                      </select>
                    </Field>
                  </div>
                  <Field label="Customer Tracking Note (Optional)">
                    <input
                      value={trackingNote}
                      onChange={(e) => setTrackingNote(e.target.value)}
                      placeholder="e.g. Dispatched from Rampura cold-storage hub"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Internal Operations Notes">
                    <textarea
                      rows={2}
                      value={editAdminNotes}
                      onChange={(e) => setEditAdminNotes(e.target.value)}
                      className={inputClass}
                    />
                  </Field>
                </div>
              </div>
            )}

            {drawerTab === "fulfilment" && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 space-y-3">
                  <div className="font-extrabold text-[#1e1e1e] flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-[#ff9149]" /> 1-Click Carrier Consignment Booking
                  </div>
                  {selectedOrder.courierTrackingCode ? (
                    <div className="text-teal-900">
                      Carrier: <strong>{selectedOrder.courierProvider}</strong> • Tracking:{" "}
                      <code className="bg-white px-2 py-0.5 rounded border font-extrabold">
                        {selectedOrder.courierTrackingCode}
                      </code>
                    </div>
                  ) : (
                    <div className="text-gray-600">Parcel has not been booked with a courier yet.</div>
                  )}
                  <div className="flex items-center gap-2">
                    <select
                      value={courierProvider}
                      onChange={(e) => setCourierProvider(e.target.value as (typeof COURIERS)[number])}
                      className={`${inputClass} max-w-[180px] font-bold`}
                    >
                      {COURIERS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <Button variant="dark" disabled={savingOrder} onClick={handleBookCourier}>
                      {selectedOrder.courierTrackingCode ? "Re-Book Carrier" : "Book Consignment"}
                    </Button>
                  </div>
                </div>

                {/* Barcode Scan-to-Pack Station */}
                <div className="p-4 rounded-xl border space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-extrabold text-[#1e1e1e] flex items-center gap-1.5">
                        <Barcode className="w-4 h-4 text-[#ff9149]" /> Warehouse Barcode Scan-to-Pack
                      </div>
                      <div className="text-[11px] text-gray-500">
                        Scan EAN-13 jar stickers or SKUs to guarantee zero wrong-item dispatches.
                      </div>
                    </div>
                    {selectedOrder.packedVerified && (
                      <Badge tone="green" dot>
                        VERIFIED BY {selectedOrder.packedBy || "STAFF"}
                      </Badge>
                    )}
                  </div>

                  <form onSubmit={handlePackScan} className="flex gap-2">
                    <input
                      value={packScanInput}
                      onChange={(e) => setPackScanInput(e.target.value)}
                      placeholder="Focus & scan EAN-13 barcode or SKU..."
                      className="flex-1 border-2 border-[#ff9149] rounded-lg px-3 py-2 font-mono font-bold focus:outline-none"
                    />
                    <Button variant="dark" type="submit">
                      Verify Scan
                    </Button>
                  </form>

                  <div className="space-y-2">
                    {selectedOrder.items.map((it) => {
                      const scanned = selectedOrder.packedVerified ? it.quantity : packedCounts[it.id] || 0;
                      const done = scanned >= it.quantity;
                      const prod = catalog.find((p) => p.id === it.productId);
                      return (
                        <div
                          key={it.id}
                          className={`p-2.5 rounded-xl border flex items-center justify-between ${
                            done ? "bg-emerald-50 border-emerald-200" : "bg-gray-50"
                          }`}
                        >
                          <div>
                            <div className="font-bold">{it.productName}</div>
                            <div className="font-mono text-[10px] text-gray-500">
                              EAN: {prod?.barcode || "—"} • SKU: {prod?.sku || "—"}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge tone={done ? "green" : "amber"}>
                              {scanned} / {it.quantity}
                            </Badge>
                            {!done && (
                              <button
                                type="button"
                                onClick={() => setPackedCounts((p) => ({ ...p, [it.id]: it.quantity }))}
                                className="text-[10px] font-bold underline text-[#ff9149]"
                              >
                                Check ✓
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {!selectedOrder.packedVerified && (
                    <Button
                      variant="primary"
                      icon={ClipboardCheck}
                      disabled={
                        verifyingPack || !selectedOrder.items.every((it) => (packedCounts[it.id] || 0) >= it.quantity)
                      }
                      onClick={handleConfirmPackVerified}
                    >
                      {verifyingPack ? "Recording..." : "Confirm 100% Packed & Seal Carton"}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {drawerTab === "timeline" && (
              <div className="space-y-3 pl-2">
                {(selectedOrder.trackingHistory || []).map((ev, i) => (
                  <div key={i} className="border-l-2 border-[#ff9149] pl-3 py-1">
                    <div className="flex items-center gap-2">
                      <Badge tone={statusTone(ev.status)}>{ev.status}</Badge>
                      <span className="text-[10px] text-gray-400">{new Date(ev.timestamp).toLocaleString()}</span>
                    </div>
                    <div className="font-semibold text-[#1e1e1e] mt-1">{ev.note}</div>
                  </div>
                ))}
              </div>
            )}

            {drawerTab === "items" && (
              <div className="space-y-3">
                <div className="text-[11px] text-gray-500">
                  Adding or removing items automatically reconciles product inventory and logs a stock movement.
                </div>
                {editRows.map((row, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <select
                      value={row.productId}
                      onChange={(e) => {
                        const pid = Number(e.target.value);
                        const prod = catalog.find((p) => p.id === pid);
                        setEditRows((prev) =>
                          prev.map((r, i) =>
                            i === idx ? { ...r, productId: pid, unitPrice: prod?.price ?? r.unitPrice } : r
                          )
                        );
                      }}
                      className={inputClass}
                    >
                      {catalog.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({formatTaka(p.price)})
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min={1}
                      value={row.quantity}
                      onChange={(e) =>
                        setEditRows((prev) =>
                          prev.map((r, i) => (i === idx ? { ...r, quantity: Number(e.target.value) || 1 } : r))
                        )
                      }
                      className="w-20 border rounded-lg px-2 py-2 text-center font-bold"
                    />
                    <input
                      type="number"
                      value={row.unitPrice}
                      onChange={(e) =>
                        setEditRows((prev) =>
                          prev.map((r, i) => (i === idx ? { ...r, unitPrice: Number(e.target.value) || 0 } : r))
                        )
                      }
                      className="w-24 border rounded-lg px-2 py-2 font-bold"
                    />
                    <Button
                      variant="danger"
                      size="sm"
                      icon={Trash2}
                      onClick={() => setEditRows((prev) => prev.filter((_, i) => i !== idx))}
                    />
                  </div>
                ))}
                <Button
                  variant="secondary"
                  size="sm"
                  icon={Plus}
                  onClick={() =>
                    catalog[0] &&
                    setEditRows((prev) => [...prev, { productId: catalog[0].id, quantity: 1, unitPrice: catalog[0].price }])
                  }
                >
                  Add SKU Line
                </Button>
                <div className="grid grid-cols-2 gap-3 pt-2 border-t">
                  <Field label="Shipping Fee (৳)">
                    <input type="number" value={editShipFee} onChange={(e) => setEditShipFee(e.target.value)} className={inputClass} />
                  </Field>
                  <Field label="Discount Amount (৳)">
                    <input type="number" value={editDisc} onChange={(e) => setEditDisc(e.target.value)} className={inputClass} />
                  </Field>
                </div>
                <Button variant="primary" disabled={savingOrder} onClick={handleSaveEditedItems}>
                  Save Items &amp; Reconcile Stock
                </Button>
              </div>
            )}
          </div>
        )}
      </Drawer>

      {/* Manual Phone Order Drawer */}
      <Drawer
        open={manualOpen}
        onClose={() => setManualOpen(false)}
        title="Create Manual Phone / WhatsApp Order"
        subtitle="Deducts live stock immediately and marks order CONFIRMED"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setManualOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" disabled={savingOrder} onClick={handleCreateManualOrder}>
              {savingOrder ? "Creating..." : "Create Confirmed Order"}
            </Button>
          </div>
        }
      >
        <form onSubmit={handleCreateManualOrder} className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Customer Name *">
              <input required value={mName} onChange={(e) => setMName(e.target.value)} className={inputClass} />
            </Field>
            <Field label="Mobile Number *">
              <input required value={mPhone} onChange={(e) => setMPhone(e.target.value)} placeholder="017XXXXXXXX" className={inputClass} />
            </Field>
          </div>
          <Field label="Delivery Address *">
            <textarea required rows={2} value={mAddress} onChange={(e) => setMAddress(e.target.value)} className={inputClass} />
          </Field>
          <div className="grid grid-cols-3 gap-2">
            <Field label="Zone">
              <select value={mZone} onChange={(e) => setMZone(e.target.value as "INSIDE_DHAKA" | "OUTSIDE_DHAKA")} className={inputClass}>
                <option value="INSIDE_DHAKA">Inside Dhaka</option>
                <option value="OUTSIDE_DHAKA">Outside Dhaka</option>
              </select>
            </Field>
            <Field label="Tender">
              <select value={mPayment} onChange={(e) => setMPayment(e.target.value as "COD" | "BKASH" | "NAGAD" | "SSLCOMMERZ")} className={inputClass}>
                <option value="COD">COD</option>
                <option value="BKASH">bKash</option>
                <option value="NAGAD">Nagad</option>
                <option value="SSLCOMMERZ">SSLCommerz</option>
              </select>
            </Field>
            <Field label="Discount ৳">
              <input type="number" min={0} value={mDiscount} onChange={(e) => setMDiscount(e.target.value)} className={inputClass} />
            </Field>
          </div>
          <div className="space-y-2 pt-2 border-t">
            <div className="flex items-center justify-between">
              <span className="font-extrabold">Order Items</span>
              <Button
                variant="secondary"
                size="sm"
                icon={Plus}
                onClick={() => catalog[0] && setMItems((p) => [...p, { productId: catalog[0].id, quantity: 1 }])}
              >
                Add SKU
              </Button>
            </div>
            {mItems.map((row, idx) => (
              <div key={idx} className="flex gap-2">
                <select
                  value={row.productId}
                  onChange={(e) => setMItems((p) => p.map((r, i) => (i === idx ? { ...r, productId: Number(e.target.value) } : r)))}
                  className={inputClass}
                >
                  {catalog.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({formatTaka(p.price)})
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={1}
                  value={row.quantity}
                  onChange={(e) => setMItems((p) => p.map((r, i) => (i === idx ? { ...r, quantity: Number(e.target.value) || 1 } : r)))}
                  className="w-20 border rounded-lg px-2 text-center font-bold"
                />
                <Button variant="danger" size="sm" icon={Trash2} onClick={() => setMItems((p) => p.filter((_, i) => i !== idx))} />
              </div>
            ))}
          </div>
        </form>
      </Drawer>

      {/* Printable Courier Barcode Labels Modal */}
      <Modal
        open={labelOrders.length > 0}
        onClose={() => setLabelOrders([])}
        size="xl"
        title={`Printable Courier Barcode Labels (${labelOrders.length})`}
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setLabelOrders([])}>
              Close
            </Button>
            <Button variant="primary" icon={Printer} onClick={() => window.print()}>
              Print All Labels
            </Button>
          </div>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {labelOrders.map((o) => (
            <div key={o.id} className="border-2 border-dashed border-gray-800 rounded-xl p-4 text-xs space-y-2 break-inside-avoid">
              <div className="flex justify-between items-center border-b pb-2">
                <span className="font-extrabold text-sm">AdiSwad.com (আদি স্বাদ)</span>
                <span className="font-mono font-bold bg-gray-100 px-2 py-0.5 rounded">
                  {o.courierProvider || "DISPATCH"}: {o.courierTrackingCode || o.orderNo}
                </span>
              </div>
              <div>
                <div className="font-extrabold text-sm">{o.customerName}</div>
                <div className="font-bold">{o.customerPhone}</div>
                <div className="text-gray-700">{o.shippingAddress}</div>
              </div>
              <div className="flex justify-center py-1">
                <BarcodeSvg value={o.courierTrackingCode || o.orderNo} format="CODE128" height={34} width={1.3} fontSize={10} />
              </div>
              <div className="border-t pt-2 flex justify-between items-center">
                <span>
                  Order: <strong>{o.orderNo}</strong> ({o.items.reduce((s, i) => s + i.quantity, 0)} pcs)
                </span>
                <span className="text-sm font-extrabold">
                  COD: {o.paymentStatus === "PAID" ? "৳0 (PAID)" : formatTaka(o.totalAmount)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
