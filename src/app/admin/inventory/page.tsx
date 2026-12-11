"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowDownCircle,
  ArrowUpCircle,
  Boxes,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  DollarSign,
  Plus,
  RefreshCw,
  Sparkles,
  Trash2,
  Truck,
} from "lucide-react";
import { apiRequest, formatTaka } from "@/lib/api";
import type { Product } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import SafeImage from "@/components/storefront/SafeImage";
import {
  Badge,
  Button,
  DataTable,
  Drawer,
  Field,
  PageHeader,
  SegmentedControl,
  StatCard,
  inputClass,
  statusTone,
  useConfirm,
} from "@/components/admin/ui";

interface StockMovementRecord {
  id: number;
  productId: number;
  type: string;
  quantityDelta: number;
  stockBefore: number;
  stockAfter: number;
  unitCost?: number | null;
  referenceType?: string | null;
  referenceId?: string | null;
  note?: string | null;
  actorName?: string | null;
  createdAt: string;
  product?: { id: number; name: string; sku?: string | null; stock: number; thumbnail: string };
}

interface SupplierRecord {
  id: number;
  name: string;
  contactName?: string | null;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  notes?: string | null;
  _count?: { purchaseOrders: number };
}

interface PurchaseOrderRecord {
  id: number;
  poNumber: string;
  status: "DRAFT" | "ORDERED" | "RECEIVED" | "CANCELLED";
  totalCost: number;
  notes?: string | null;
  receivedAt?: string | null;
  createdAt: string;
  supplier: SupplierRecord;
  items: { id: number; productId: number; productName: string; quantity: number; unitCost: number; lineTotal: number }[];
}

export default function AdminInventoryPage() {
  const { showToast } = useStore();
  const confirm = useConfirm();

  const [tab, setTab] = useState<"stock" | "ledger" | "batches" | "pos" | "suppliers">("stock");
  const [movements, setMovements] = useState<StockMovementRecord[]>([]);
  const [suppliers, setSuppliers] = useState<SupplierRecord[]>([]);
  const [pos, setPos] = useState<PurchaseOrderRecord[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [adjustOpen, setAdjustOpen] = useState(false);
  const [adjustForm, setAdjustForm] = useState({
    productId: "",
    type: "IN" as "IN" | "OUT" | "ADJUSTMENT" | "DAMAGE",
    quantity: "10",
    unitCost: "",
    note: "",
  });

  const [poOpen, setPoOpen] = useState(false);
  const [selectedPo, setSelectedPo] = useState<PurchaseOrderRecord | null>(null);
  const [poSupplierId, setPoSupplierId] = useState("");
  const [poNotes, setPoNotes] = useState("");
  const [poLines, setPoLines] = useState<{ productId: string; quantity: number; unitCost: number }[]>([
    { productId: "", quantity: 20, unitCost: 400 },
  ]);

  const [supplierDrawer, setSupplierDrawer] = useState(false);
  const [supplierForm, setSupplierForm] = useState({
    name: "",
    contactName: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [mRes, sRes, poRes, pRes] = await Promise.all([
        apiRequest<{ success: boolean; movements: StockMovementRecord[] }>("/api/admin/inventory/movements"),
        apiRequest<{ success: boolean; suppliers: SupplierRecord[] }>("/api/admin/suppliers"),
        apiRequest<{ success: boolean; purchaseOrders: PurchaseOrderRecord[] }>("/api/admin/purchase-orders"),
        apiRequest<{ success: boolean; products: Product[] }>("/api/admin/products"),
      ]);
      setMovements(mRes.movements || []);
      setSuppliers(sRes.suppliers || []);
      setPos(poRes.purchaseOrders || []);
      setProducts(pRes.products || []);
      if (pRes.products?.length > 0) {
        setAdjustForm((f) => (f.productId ? f : { ...f, productId: String(pRes.products[0].id) }));
      }
      if (sRes.suppliers?.length > 0) {
        setPoSupplierId((cur) => cur || String(sRes.suppliers[0].id));
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to load inventory", "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const metrics = useMemo(() => {
    const cogsValue = products.reduce((s, p) => s + (p.costPrice || Math.round(p.price * 0.72)) * Math.max(0, p.stock), 0);
    const lowCount = products.filter((p) => p.stock <= (p.reorderLevel || 15)).length;
    const expiringSoon = products.filter((p) => {
      if (!p.expiryDate) return false;
      const days = Math.ceil((new Date(p.expiryDate).getTime() - Date.now()) / 86400000);
      return days <= 45;
    }).length;
    const openPos = pos.filter((x) => x.status !== "RECEIVED" && x.status !== "CANCELLED").length;
    return { cogsValue, lowCount, expiringSoon, openPos };
  }, [products, pos]);

  const handleAdjust = async (e?: React.FormEvent) => {
    e?.preventDefault();
    try {
      await apiRequest("/api/admin/inventory/adjust", {
        method: "POST",
        body: JSON.stringify({
          productId: Number(adjustForm.productId),
          type: adjustForm.type,
          quantity: Number(adjustForm.quantity),
          unitCost: adjustForm.unitCost ? Number(adjustForm.unitCost) : null,
          note: adjustForm.note || null,
        }),
      });
      showToast("Stock movement recorded and warehouse inventory synced", "success");
      setAdjustOpen(false);
      setAdjustForm((f) => ({ ...f, quantity: "10", unitCost: "", note: "" }));
      loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Adjustment failed", "error");
    }
  };

  const handleAutoRestock = async () => {
    try {
      const res = await apiRequest<{ success: boolean; purchaseOrder: { poNumber: string; items: unknown[] } }>(
        "/api/admin/inventory/auto-restock-po",
        { method: "POST", body: JSON.stringify({}) }
      );
      showToast(
        `Generated ${res.purchaseOrder.poNumber} for ${res.purchaseOrder.items.length} low-stock SKU(s)!`,
        "success"
      );
      setTab("pos");
      loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "All SKUs are above reorder threshold", "info");
    }
  };

  const handleCreatePo = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const validLines = poLines
      .filter((l) => l.productId && l.quantity > 0 && l.unitCost > 0)
      .map((l) => ({ productId: Number(l.productId), quantity: l.quantity, unitCost: l.unitCost }));
    if (!poSupplierId || validLines.length === 0) {
      showToast("Select a supplier and at least one valid product line", "error");
      return;
    }
    try {
      await apiRequest("/api/admin/purchase-orders", {
        method: "POST",
        body: JSON.stringify({
          supplierId: Number(poSupplierId),
          notes: poNotes || null,
          items: validLines,
        }),
      });
      showToast("Purchase Order issued", "success");
      setPoOpen(false);
      setPoNotes("");
      loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to create PO", "error");
    }
  };

  const handleReceivePo = async (po: PurchaseOrderRecord) => {
    if (
      !(await confirm({
        title: `Receive ${po.poNumber} into warehouse?`,
        description: `Adds ${po.items.reduce((s, i) => s + i.quantity, 0)} units across ${po.items.length} SKU(s) and updates COGS.`,
        confirmText: "Receive & Restock",
      }))
    ) {
      return;
    }
    try {
      await apiRequest(`/api/admin/purchase-orders/${po.id}/receive`, { method: "POST" });
      showToast(`${po.poNumber} received — inventory & COGS updated!`, "success");
      setSelectedPo(null);
      loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to receive PO", "error");
    }
  };

  const handleCreateSupplier = async (e?: React.FormEvent) => {
    e?.preventDefault();
    try {
      await apiRequest("/api/admin/suppliers", {
        method: "POST",
        body: JSON.stringify(supplierForm),
      });
      showToast("Supplier added to directory", "success");
      setSupplierDrawer(false);
      setSupplierForm({ name: "", contactName: "", phone: "", email: "", address: "", notes: "" });
      loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to create supplier", "error");
    }
  };

  const handleDeleteSupplier = async (s: SupplierRecord) => {
    if (
      !(await confirm({
        title: `Remove supplier "${s.name}"?`,
        description: "Suppliers with historical purchase orders should remain in the directory for auditability.",
        confirmText: "Delete Supplier",
        tone: "danger",
      }))
    ) {
      return;
    }
    try {
      await apiRequest(`/api/admin/suppliers/${s.id}`, { method: "DELETE" });
      showToast("Supplier removed", "info");
      loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Cannot remove supplier with linked POs", "error");
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Warehouse Inventory, Batches & Procurement"
        description="Stock replenishment coverage, immutable movement ledger, food batch expiry alerts, supplier directory, and PO receiving."
        icon={Boxes}
        actions={
          <>
            <Button variant="secondary" icon={RefreshCw} onClick={loadAll}>
              Refresh
            </Button>
            <Button variant="secondary" icon={Sparkles} onClick={handleAutoRestock}>
              Auto-Restock PO
            </Button>
            <Button variant="dark" icon={Plus} onClick={() => setAdjustOpen(true)}>
              Adjust Stock
            </Button>
            <Button
              variant="primary"
              icon={ClipboardList}
              onClick={() => {
                if (poLines.length === 1 && !poLines[0].productId && products[0]) {
                  setPoLines([{ productId: String(products[0].id), quantity: 20, unitCost: products[0].costPrice || 400 }]);
                }
                setPoOpen(true);
              }}
            >
              New Purchase Order
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatCard label="Warehouse Valuation (COGS)" value={formatTaka(metrics.cogsValue)} icon={DollarSign} hint="On-hand procurement value" />
        <StatCard label="Low Stock Watchlist" value={String(metrics.lowCount)} icon={AlertTriangle} hint="At or below reorder point" />
        <StatCard label="Expiring Batches (≤45d)" value={String(metrics.expiringSoon)} icon={CalendarClock} hint="Prioritize FEFO dispatch" />
        <StatCard label="Open Purchase Orders" value={`${metrics.openPos} / ${pos.length}`} icon={ClipboardList} hint={`${suppliers.length} verified suppliers`} />
      </div>

      <SegmentedControl
        value={tab}
        onChange={setTab}
        options={[
          { value: "stock", label: "Stock & Reorder", icon: Boxes, count: products.length },
          { value: "ledger", label: "Movement Ledger", count: movements.length },
          { value: "batches", label: "Batches & Expiry", icon: CalendarClock },
          { value: "pos", label: "Purchase Orders", icon: ClipboardList, count: pos.length },
          { value: "suppliers", label: "Suppliers", icon: Truck, count: suppliers.length },
        ]}
      />

      {tab === "stock" && (
        <DataTable
          rows={products}
          rowKey={(p) => p.id}
          loading={loading}
          selectable={false}
          storageKey="inv_stock_v5"
          exportFileName="warehouse-stock-levels"
          initialSort={{ key: "stock", dir: "asc" }}
          searchPlaceholder="Search SKU, product name, barcode… (/)"
          searchFn={(p, q) =>
            p.name.toLowerCase().includes(q) || (p.sku || "").toLowerCase().includes(q) || (p.barcode || "").includes(q)
          }
          columns={[
            {
              key: "name",
              header: "SKU / Product",
              hideable: false,
              sortValue: (p) => p.name,
              cell: (p) => (
                <div className="flex items-center gap-3">
                  <SafeImage src={p.thumbnail} alt="" className="w-9 h-9 rounded-lg border object-cover shrink-0" />
                  <div>
                    <div className="font-bold text-[#1e1e1e]">{p.name}</div>
                    <div className="text-[10px] font-mono text-gray-400">
                      {p.sku || `#${p.id}`} • EAN {p.barcode || "—"}
                    </div>
                  </div>
                </div>
              ),
            },
            {
              key: "stock",
              header: "On Hand",
              align: "center",
              sortValue: (p) => p.stock,
              cell: (p) => {
                const reorder = p.reorderLevel || 15;
                return (
                  <Badge tone={p.stock <= 0 ? "red" : p.stock <= reorder ? "amber" : "green"} dot>
                    {p.stock} units
                  </Badge>
                );
              },
            },
            {
              key: "reorder",
              header: "Reorder Level",
              align: "center",
              sortValue: (p) => p.reorderLevel || 15,
              cell: (p) => <span className="font-mono text-gray-500">{p.reorderLevel || 15}</span>,
            },
            {
              key: "cogs",
              header: "Unit COGS",
              align: "right",
              sortValue: (p) => p.costPrice || Math.round(p.price * 0.72),
              cell: (p) => <span className="font-semibold">{formatTaka(p.costPrice || Math.round(p.price * 0.72))}</span>,
            },
            {
              key: "valuation",
              header: "Stock Value",
              align: "right",
              sortValue: (p) => (p.costPrice || Math.round(p.price * 0.72)) * Math.max(0, p.stock),
              cell: (p) => (
                <span className="font-extrabold text-[#1e1e1e]">
                  {formatTaka((p.costPrice || Math.round(p.price * 0.72)) * Math.max(0, p.stock))}
                </span>
              ),
            },
            {
              key: "action",
              header: "",
              align: "right",
              cell: (p) => (
                <Button
                  variant="secondary"
                  size="sm"
                  icon={Plus}
                  onClick={() => {
                    setAdjustForm({
                      productId: String(p.id),
                      type: "IN",
                      quantity: "20",
                      unitCost: p.costPrice ? String(p.costPrice) : "",
                      note: "",
                    });
                    setAdjustOpen(true);
                  }}
                >
                  Adjust
                </Button>
              ),
            },
          ]}
        />
      )}

      {tab === "ledger" && (
        <DataTable
          rows={movements}
          rowKey={(m) => m.id}
          loading={loading}
          selectable={false}
          storageKey="inv_ledger_v5"
          exportFileName="stock-movement-ledger"
          searchPlaceholder="Search product, PO/Order reference, actor… (/)"
          searchFn={(m, q) =>
            (m.product?.name || "").toLowerCase().includes(q) ||
            (m.referenceId || "").toLowerCase().includes(q) ||
            (m.type || "").toLowerCase().includes(q) ||
            (m.actorName || "").toLowerCase().includes(q)
          }
          columns={[
            {
              key: "time",
              header: "Timestamp",
              sortValue: (m) => m.createdAt,
              cell: (m) => <span className="text-[11px] text-gray-500">{new Date(m.createdAt).toLocaleString()}</span>,
            },
            {
              key: "product",
              header: "Product",
              sortValue: (m) => m.product?.name || "",
              cell: (m) => (
                <div>
                  <div className="font-bold text-[#1e1e1e]">{m.product?.name || `Product #${m.productId}`}</div>
                  <div className="text-[10px] font-mono text-gray-400">{m.product?.sku || ""}</div>
                </div>
              ),
            },
            {
              key: "type",
              header: "Event",
              sortValue: (m) => m.type,
              cell: (m) => <Badge tone={m.quantityDelta >= 0 ? "green" : "orange"}>{m.type}</Badge>,
            },
            {
              key: "delta",
              header: "Delta",
              align: "right",
              sortValue: (m) => m.quantityDelta,
              cell: (m) =>
                m.quantityDelta >= 0 ? (
                  <span className="font-extrabold text-emerald-600 inline-flex items-center gap-1">
                    <ArrowUpCircle className="w-3.5 h-3.5" /> +{m.quantityDelta}
                  </span>
                ) : (
                  <span className="font-extrabold text-rose-600 inline-flex items-center gap-1">
                    <ArrowDownCircle className="w-3.5 h-3.5" /> {m.quantityDelta}
                  </span>
                ),
            },
            {
              key: "balance",
              header: "Before → After",
              align: "center",
              cell: (m) => (
                <span className="font-mono text-[11px]">
                  {m.stockBefore} → <strong className="text-[#1e1e1e]">{m.stockAfter}</strong>
                </span>
              ),
            },
            {
              key: "ref",
              header: "Reference & Note",
              cell: (m) => (
                <div>
                  {m.referenceId && (
                    <Badge tone="amber" className="mr-1.5">
                      {m.referenceType}: {m.referenceId}
                    </Badge>
                  )}
                  <span className="text-gray-600">{m.note}</span>
                </div>
              ),
            },
            {
              key: "actor",
              header: "Actor",
              cell: (m) => <span className="text-gray-500">{m.actorName || "System"}</span>,
            },
          ]}
        />
      )}

      {tab === "batches" && (
        <DataTable
          rows={products}
          rowKey={(p) => p.id}
          loading={loading}
          selectable={false}
          exportFileName="food-batches-expiry"
          initialSort={{ key: "days", dir: "asc" }}
          searchFn={(p, q) =>
            p.name.toLowerCase().includes(q) || (p.batchNo || "").toLowerCase().includes(q) || (p.barcode || "").includes(q)
          }
          columns={[
            { key: "name", header: "Product", sortValue: (p) => p.name, cell: (p) => <span className="font-bold text-[#1e1e1e]">{p.name}</span> },
            { key: "barcode", header: "EAN-13 Barcode", cell: (p) => <span className="font-mono text-[11px]">{p.barcode || "—"}</span> },
            { key: "batch", header: "Batch #", sortValue: (p) => p.batchNo || "", cell: (p) => <Badge tone="gray">{p.batchNo || "—"}</Badge> },
            { key: "stock", header: "Units", align: "center", sortValue: (p) => p.stock, cell: (p) => <span className="font-extrabold">{p.stock}</span> },
            {
              key: "expiry",
              header: "Expiry Date",
              sortValue: (p) => p.expiryDate || "9999",
              cell: (p) => <span>{p.expiryDate ? new Date(p.expiryDate).toLocaleDateString() : "Non-perishable"}</span>,
            },
            {
              key: "days",
              header: "FEFO Shelf-Life",
              sortValue: (p) => (p.expiryDate ? Math.ceil((new Date(p.expiryDate).getTime() - Date.now()) / 86400000) : 9999),
              cell: (p) => {
                if (!p.expiryDate) return <Badge tone="gray">Stable</Badge>;
                const d = Math.ceil((new Date(p.expiryDate).getTime() - Date.now()) / 86400000);
                return (
                  <Badge tone={d <= 0 ? "red" : d <= 45 ? "amber" : "green"} dot>
                    {d <= 0 ? "Expired" : `${d}d remaining`}
                  </Badge>
                );
              },
            },
          ]}
        />
      )}

      {tab === "pos" && (
        <DataTable
          rows={pos}
          rowKey={(po) => po.id}
          loading={loading}
          selectable={false}
          exportFileName="purchase-orders"
          onRowClick={(po) => setSelectedPo(po)}
          searchFn={(po, q) => po.poNumber.toLowerCase().includes(q) || (po.supplier?.name || "").toLowerCase().includes(q)}
          columns={[
            { key: "po", header: "PO Number", sortValue: (po) => po.poNumber, cell: (po) => <span className="font-mono font-extrabold text-[#1e1e1e]">{po.poNumber}</span> },
            { key: "supplier", header: "Supplier", sortValue: (po) => po.supplier?.name || "", cell: (po) => <span className="font-bold">{po.supplier?.name}</span> },
            { key: "lines", header: "Lines / Units", align: "center", cell: (po) => <span>{po.items.length} SKUs ({po.items.reduce((s, i) => s + i.quantity, 0)} pcs)</span> },
            { key: "cost", header: "Total Cost", align: "right", sortValue: (po) => po.totalCost, cell: (po) => <span className="font-extrabold">{formatTaka(po.totalCost)}</span> },
            { key: "status", header: "Status", sortValue: (po) => po.status, cell: (po) => <Badge tone={statusTone(po.status)} dot>{po.status}</Badge> },
            {
              key: "action",
              header: "",
              align: "right",
              cell: (po) =>
                po.status !== "RECEIVED" ? (
                  <div onClick={(e) => e.stopPropagation()}>
                    <Button variant="primary" size="sm" icon={CheckCircle2} onClick={() => handleReceivePo(po)}>
                      Receive Stock
                    </Button>
                  </div>
                ) : (
                  <span className="text-[11px] text-gray-400">
                    {po.receivedAt ? new Date(po.receivedAt).toLocaleDateString() : "Received"}
                  </span>
                ),
            },
          ]}
        />
      )}

      {tab === "suppliers" && (
        <DataTable
          rows={suppliers}
          rowKey={(s) => s.id}
          loading={loading}
          selectable={false}
          exportFileName="suppliers"
          actions={
            <Button variant="primary" size="sm" icon={Plus} onClick={() => setSupplierDrawer(true)}>
              Add Supplier
            </Button>
          }
          searchFn={(s, q) => s.name.toLowerCase().includes(q) || (s.address || "").toLowerCase().includes(q)}
          columns={[
            { key: "name", header: "Supplier / Cooperative", sortValue: (s) => s.name, cell: (s) => <span className="font-bold text-[#1e1e1e]">{s.name}</span> },
            { key: "contact", header: "Contact Person", cell: (s) => <span>{s.contactName || "—"}</span> },
            { key: "phone", header: "Phone & Email", cell: (s) => <div><div>{s.phone || "—"}</div><div className="text-[10px] text-gray-400">{s.email || ""}</div></div> },
            { key: "origin", header: "Origin / Hub", cell: (s) => <span>{s.address || "—"}</span> },
            { key: "pos", header: "POs", align: "center", sortValue: (s) => s._count?.purchaseOrders ?? 0, cell: (s) => <Badge tone="orange">{s._count?.purchaseOrders ?? 0} POs</Badge> },
            {
              key: "del",
              header: "",
              align: "right",
              cell: (s) => <Button variant="ghost" size="sm" icon={Trash2} onClick={() => handleDeleteSupplier(s)} />,
            },
          ]}
        />
      )}

      {/* Stock Adjustment Drawer */}
      <Drawer
        open={adjustOpen}
        onClose={() => setAdjustOpen(false)}
        title="Manual Warehouse Stock Adjustment"
        subtitle="Writes an immutable StockMovement entry and updates live SKU stock"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setAdjustOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => handleAdjust()}>
              Record Movement
            </Button>
          </div>
        }
      >
        <form onSubmit={handleAdjust} className="space-y-3.5 text-xs">
          <Field label="Target Product *">
            <select
              required
              value={adjustForm.productId}
              onChange={(e) => setAdjustForm((f) => ({ ...f, productId: e.target.value }))}
              className={inputClass}
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} (On hand: {p.stock})
                </option>
              ))}
            </select>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Movement Type">
              <select
                value={adjustForm.type}
                onChange={(e) => setAdjustForm((f) => ({ ...f, type: e.target.value as typeof adjustForm.type }))}
                className={inputClass}
              >
                <option value="IN">Stock IN (+)</option>
                <option value="OUT">Stock OUT (-)</option>
                <option value="DAMAGE">DAMAGE Write-off (-)</option>
                <option value="ADJUSTMENT">Cycle Count ADJUSTMENT (-)</option>
              </select>
            </Field>
            <Field label="Quantity *">
              <input
                type="number"
                min={1}
                required
                value={adjustForm.quantity}
                onChange={(e) => setAdjustForm((f) => ({ ...f, quantity: e.target.value }))}
                className={inputClass}
              />
            </Field>
          </div>
          <Field label="Updated Unit COGS (৳ Optional)">
            <input
              type="number"
              min={0}
              value={adjustForm.unitCost}
              onChange={(e) => setAdjustForm((f) => ({ ...f, unitCost: e.target.value }))}
              placeholder="Leave blank to retain current COGS"
              className={inputClass}
            />
          </Field>
          <Field label="Audit Reason / Batch Reference">
            <input
              value={adjustForm.note}
              onChange={(e) => setAdjustForm((f) => ({ ...f, note: e.target.value }))}
              placeholder="e.g. Monthly cycle count verification"
              className={inputClass}
            />
          </Field>
        </form>
      </Drawer>

      {/* New Purchase Order Drawer */}
      <Drawer
        open={poOpen}
        onClose={() => setPoOpen(false)}
        width="xl"
        title="Issue Supplier Purchase Order"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setPoOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => handleCreatePo()}>
              Issue Purchase Order
            </Button>
          </div>
        }
      >
        <form onSubmit={handleCreatePo} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Supplier *">
              <select required value={poSupplierId} onChange={(e) => setPoSupplierId(e.target.value)} className={inputClass}>
                <option value="">Select Supplier...</option>
                {suppliers.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Delivery / Batch Notes">
              <input value={poNotes} onChange={(e) => setPoNotes(e.target.value)} className={inputClass} />
            </Field>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-extrabold">PO Line Items</span>
              <Button
                variant="secondary"
                size="sm"
                icon={Plus}
                onClick={() =>
                  setPoLines((l) => [
                    ...l,
                    { productId: products[0] ? String(products[0].id) : "", quantity: 10, unitCost: 350 },
                  ])
                }
              >
                Add Line
              </Button>
            </div>
            {poLines.map((line, idx) => (
              <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                <select
                  value={line.productId}
                  onChange={(e) =>
                    setPoLines((prev) => prev.map((x, i) => (i === idx ? { ...x, productId: e.target.value } : x)))
                  }
                  className={`col-span-6 ${inputClass}`}
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={1}
                  value={line.quantity}
                  onChange={(e) =>
                    setPoLines((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, quantity: Number(e.target.value) || 1 } : x))
                    )
                  }
                  className={`col-span-2 ${inputClass}`}
                />
                <input
                  type="number"
                  min={1}
                  value={line.unitCost}
                  onChange={(e) =>
                    setPoLines((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, unitCost: Number(e.target.value) || 0 } : x))
                    )
                  }
                  className={`col-span-3 ${inputClass}`}
                />
                <Button
                  variant="danger"
                  size="sm"
                  icon={Trash2}
                  onClick={() => setPoLines((prev) => prev.filter((_, i) => i !== idx))}
                />
              </div>
            ))}
          </div>
        </form>
      </Drawer>

      {/* PO Detail Drawer */}
      <Drawer
        open={Boolean(selectedPo)}
        onClose={() => setSelectedPo(null)}
        title={selectedPo ? `Purchase Order ${selectedPo.poNumber}` : "PO"}
        subtitle={selectedPo?.supplier?.name}
        footer={
          selectedPo && selectedPo.status !== "RECEIVED" ? (
            <div className="flex justify-end">
              <Button variant="primary" icon={CheckCircle2} onClick={() => handleReceivePo(selectedPo)}>
                Receive Goods &amp; Auto-Restock
              </Button>
            </div>
          ) : undefined
        }
      >
        {selectedPo && (
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border">
              <Badge tone={statusTone(selectedPo.status)} dot>
                {selectedPo.status}
              </Badge>
              <span className="text-base font-extrabold text-[#1e1e1e]">{formatTaka(selectedPo.totalCost)}</span>
            </div>
            {selectedPo.items.map((it) => (
              <div key={it.id} className="p-3 rounded-xl border flex justify-between items-center">
                <div>
                  <div className="font-bold text-[#1e1e1e]">{it.productName}</div>
                  <div className="text-gray-500">
                    {it.quantity} units × {formatTaka(it.unitCost)}
                  </div>
                </div>
                <div className="font-extrabold">{formatTaka(it.lineTotal)}</div>
              </div>
            ))}
          </div>
        )}
      </Drawer>

      {/* New Supplier Drawer */}
      <Drawer
        open={supplierDrawer}
        onClose={() => setSupplierDrawer(false)}
        title="Register Verified Farm / Mill Supplier"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setSupplierDrawer(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => handleCreateSupplier()}>
              Save Supplier
            </Button>
          </div>
        }
      >
        <form onSubmit={handleCreateSupplier} className="space-y-3 text-xs">
          <Field label="Supplier / Cooperative Name *">
            <input required value={supplierForm.name} onChange={(e) => setSupplierForm((f) => ({ ...f, name: e.target.value }))} className={inputClass} />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Contact Person">
              <input value={supplierForm.contactName} onChange={(e) => setSupplierForm((f) => ({ ...f, contactName: e.target.value }))} className={inputClass} />
            </Field>
            <Field label="Phone">
              <input value={supplierForm.phone} onChange={(e) => setSupplierForm((f) => ({ ...f, phone: e.target.value }))} className={inputClass} />
            </Field>
          </div>
          <Field label="Email">
            <input type="email" value={supplierForm.email} onChange={(e) => setSupplierForm((f) => ({ ...f, email: e.target.value }))} className={inputClass} />
          </Field>
          <Field label="Origin / Hub Address">
            <input value={supplierForm.address} onChange={(e) => setSupplierForm((f) => ({ ...f, address: e.target.value }))} className={inputClass} />
          </Field>
          <Field label="Sourcing & Quality Notes">
            <textarea rows={2} value={supplierForm.notes} onChange={(e) => setSupplierForm((f) => ({ ...f, notes: e.target.value }))} className={inputClass} />
          </Field>
        </form>
      </Drawer>
    </div>
  );
}
