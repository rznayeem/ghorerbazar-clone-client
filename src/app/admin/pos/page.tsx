"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Award,
  Barcode,
  Calculator,
  CheckCircle2,
  Clock,
  CreditCard,
  History,
  Minus,
  PauseCircle,
  PlayCircle,
  Plus,
  Printer,
  RefreshCw,
  RotateCcw,
  Search,
  ShoppingCart,
  Store,
  Trash2,
  UserPlus,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { apiRequest, formatTaka } from "@/lib/api";
import type { OrderRecord, Product, ProductVariant } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import SafeImage from "@/components/storefront/SafeImage";
import BarcodeSvg from "@/components/admin/BarcodeSvg";

function playPosBeep() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 1320;
    gain.gain.value = 0.06;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.07);
  } catch {}
}

interface PosCustomer {
  id: number;
  name: string;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  loyaltyPoints: number;
  loyaltyTier: string;
}

interface PosShift {
  id: number;
  shiftCode: string;
  cashierName: string;
  registerName: string;
  openingCash: number;
  expectedCash: number;
  closingCash?: number | null;
  cashDifference?: number | null;
  totalSales: number;
  totalOrders: number;
  status: "OPEN" | "CLOSED";
  openedAt: string;
  closedAt?: string | null;
  notes?: string | null;
}

interface PosCartLine {
  key: string;
  productId: number;
  name: string;
  image: string;
  variantKey: string;
  variantLabel?: string | null;
  unitPrice: number;
  stock: number;
  quantity: number;
}

interface HeldCart {
  id: string;
  label: string;
  createdAt: string;
  customer: PosCustomer | null;
  items: PosCartLine[];
}

export default function AdminPosPage() {
  const { settings, showToast } = useStore();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<{ id: number; name: string; slug: string }[]>([]);
  const [selectedCat, setSelectedCat] = useState("ALL");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Shift Register
  const [activeShift, setActiveShift] = useState<PosShift | null>(null);
  const [shifts, setShifts] = useState<PosShift[]>([]);
  const [shiftModal, setShiftModal] = useState<"open" | "close" | "history" | null>(null);
  const [registerName, setRegisterName] = useState("Rampura Flagship Counter #1");
  const [openingCash, setOpeningCash] = useState("5000");
  const [closingCash, setClosingCash] = useState("");
  const [shiftNote, setShiftNote] = useState("");

  // Cart & Multi-Hold Queue
  const [cart, setCart] = useState<PosCartLine[]>([]);
  const [heldCarts, setHeldCarts] = useState<HeldCart[]>([]);
  const [variantPicker, setVariantPicker] = useState<Product | null>(null);

  // Customer & Loyalty
  const [customer, setCustomer] = useState<PosCustomer | null>(null);
  const [custQuery, setCustQuery] = useState("");
  const [custResults, setCustResults] = useState<PosCustomer[]>([]);
  const [newCustOpen, setNewCustOpen] = useState(false);
  const [newCustForm, setNewCustForm] = useState({ name: "", phone: "", address: "" });

  // Payment & Checkout
  const [discountType, setDiscountType] = useState<"FIXED" | "PERCENT">("FIXED");
  const [discountValue, setDiscountValue] = useState("0");
  const [redeemPoints, setRedeemPoints] = useState("0");
  const [paymentMethod, setPaymentMethod] = useState<"CASH" | "BKASH" | "NAGAD" | "CARD" | "MIXED">("CASH");
  const [paidAmount, setPaidAmount] = useState("");
  const [splitCash, setSplitCash] = useState("0");
  const [splitBkash, setSplitBkash] = useState("0");
  const [splitCard, setSplitCard] = useState("0");
  const [submitting, setSubmitting] = useState(false);

  // Receipts, Recent Sales & POS Quick Return
  const [receiptOrder, setReceiptOrder] = useState<OrderRecord | null>(null);
  const [recentSales, setRecentSales] = useState<OrderRecord[]>([]);
  const [recentOpen, setRecentOpen] = useState(false);
  const [quickReturnOpen, setQuickReturnOpen] = useState(false);
  const [returnOrderNo, setReturnOrderNo] = useState("");
  const [returnReason, setReturnReason] = useState("Customer counter exchange / return");
  const [returnRestock, setReturnRestock] = useState(true);

  const loadCatalog = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      if (selectedCat !== "ALL") qs.set("categoryId", selectedCat);
      if (search.trim()) qs.set("q", search.trim());
      const res = await apiRequest<{
        success: boolean;
        products: Product[];
        categories: { id: number; name: string; slug: string }[];
      }>(`/api/admin/pos/catalog?${qs.toString()}`);
      setProducts(res.products || []);
      setCategories(res.categories || []);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to load POS catalog", "error");
    } finally {
      setLoading(false);
    }
  }, [selectedCat, search, showToast]);

  const loadShiftsAndRecent = useCallback(async () => {
    try {
      const [sRes, rRes] = await Promise.all([
        apiRequest<{ success: boolean; activeShift: PosShift | null; shifts: PosShift[] }>("/api/admin/pos/shifts"),
        apiRequest<{ success: boolean; orders: OrderRecord[] }>("/api/admin/pos/recent-sales"),
      ]);
      setActiveShift(sRes.activeShift);
      setShifts(sRes.shifts || []);
      setRecentSales(rRes.orders || []);
    } catch {
      // non-fatal
    }
  }, []);

  useEffect(() => {
    loadCatalog();
  }, [loadCatalog]);

  useEffect(() => {
    loadShiftsAndRecent();
    try {
      const savedHeld = localStorage.getItem("adiswad_pos_held_carts") || localStorage.getItem("gb_pos_held_carts");
      if (savedHeld) setHeldCarts(JSON.parse(savedHeld));
    } catch {}
  }, [loadShiftsAndRecent]);

  // F2 keyboard shortcut to jump to barcode / SKU scanner input
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "F2") {
        e.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const persistHeld = (next: HeldCart[]) => {
    setHeldCarts(next);
    try {
      localStorage.setItem("adiswad_pos_held_carts", JSON.stringify(next));
    } catch {}
  };

  const addLineToCart = (prod: Product, variant: ProductVariant | null = null) => {
    const variantKey = variant ? `${variant.colorId}-${variant.sizeId}` : "0-0";
    const variantLabel = variant ? [variant.colorName, variant.sizeName].filter(Boolean).join(" / ") : null;
    const stock = variant ? variant.stock : prod.stock;
    const unitPrice = variant ? variant.price : prod.price;
    if (stock <= 0) {
      showToast(`${prod.name} is out of stock!`, "error");
      return;
    }
    const key = `${prod.id}-${variantKey}`;
    setCart((prev) => {
      const existing = prev.find((l) => l.key === key);
      if (existing) {
        if (existing.quantity + 1 > stock) {
          showToast(`Only ${stock} unit(s) available in warehouse`, "warning");
          return prev;
        }
        return prev.map((l) => (l.key === key ? { ...l, quantity: l.quantity + 1 } : l));
      }
      return [
        ...prev,
        {
          key,
          productId: prod.id,
          name: prod.name,
          image: variant?.image || prod.thumbnail,
          variantKey,
          variantLabel,
          unitPrice,
          stock,
          quantity: 1,
        },
      ];
    });
  };

  const handleProductTileClick = (prod: Product) => {
    if (prod.variants && prod.variants.length > 0) {
      setVariantPicker(prod);
    } else {
      addLineToCart(prod, null);
    }
  };

  const handleBarcodeEnter = async (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter" || !search.trim()) return;
    e.preventDefault();
    const term = search.trim();
    const lower = term.toLowerCase();
    // 1. Check exact Variant barcode first (e.g. 500g vs 1kg pack!)
    for (const p of products) {
      const matchedVar = (p.variants || []).find(
        (v) => v.barcode?.toLowerCase() === lower || v.sku?.toLowerCase() === lower
      );
      if (matchedVar) {
        addLineToCart(p, matchedVar);
        playPosBeep();
        showToast(`Scanned Variant: ${p.name} (${matchedVar.sizeName || matchedVar.colorName})`, "success");
        setSearch("");
        return;
      }
    }
    // 2. Check exact Product barcode / SKU
    const exact = products.find((p) => p.barcode?.toLowerCase() === lower || p.sku?.toLowerCase() === lower);
    if (exact) {
      addLineToCart(exact, exact.variants?.[0] || null);
      playPosBeep();
      showToast(`Scanned: ${exact.name}`, "success");
      setSearch("");
      return;
    }
    // 3. Fallback server universal barcode lookup (works even when category filter is active!)
    try {
      const lookup = await apiRequest<{ success: boolean; product: Product; variant: ProductVariant | null }>(
        `/api/admin/barcodes/lookup/${encodeURIComponent(term)}`
      );
      if (lookup.product) {
        addLineToCart(lookup.product, lookup.variant);
        playPosBeep();
        showToast(`Scanned: ${lookup.product.name}`, "success");
        setSearch("");
        return;
      }
    } catch {
      if (products.length === 1) {
        handleProductTileClick(products[0]);
        playPosBeep();
        setSearch("");
      } else {
        showToast(`No SKU or variant matches barcode "${term}"`, "warning");
      }
    }
  };

  const handleQuickReturn = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await apiRequest<{ success: boolean; returnRequest: { rmaNo: string; refundAmount: number } }>(
        "/api/admin/pos/quick-return",
        {
          method: "POST",
          body: JSON.stringify({ orderNo: returnOrderNo.trim(), reason: returnReason, restock: returnRestock }),
        }
      );
      showToast(
        `Instant POS Refund ${res.returnRequest.rmaNo} (${formatTaka(res.returnRequest.refundAmount)}) processed & restocked!`,
        "success"
      );
      setQuickReturnOpen(false);
      setReturnOrderNo("");
      loadCatalog();
      loadShiftsAndRecent();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "POS return failed", "error");
    }
  };

  const updateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((l) => {
          if (l.key !== key) return l;
          const next = l.quantity + delta;
          if (next > l.stock) {
            showToast(`Max stock ${l.stock} reached`, "warning");
            return l;
          }
          return { ...l, quantity: next };
        })
        .filter((l) => l.quantity > 0)
    );
  };

  const handleHoldCart = () => {
    if (!cart.length) return;
    const held: HeldCart = {
      id: `HOLD-${Date.now().toString().slice(-4)}`,
      label: customer?.name || `Walk-in (${cart.length} items)`,
      createdAt: new Date().toLocaleTimeString(),
      customer,
      items: cart,
    };
    persistHeld([held, ...heldCarts]);
    setCart([]);
    setCustomer(null);
    showToast(`Parked cart ${held.id}`, "info");
  };

  const handleResumeCart = (held: HeldCart) => {
    setCart(held.items);
    setCustomer(held.customer);
    persistHeld(heldCarts.filter((h) => h.id !== held.id));
    showToast(`Resumed ${held.label}`, "success");
  };

  // Search Walk-in Customer
  useEffect(() => {
    if (custQuery.trim().length < 2) {
      setCustResults([]);
      return;
    }
    const t = setTimeout(() => {
      apiRequest<{ success: boolean; customers: PosCustomer[] }>(
        `/api/admin/pos/customers?q=${encodeURIComponent(custQuery.trim())}`
      )
        .then((res) => setCustResults(res.customers || []))
        .catch(() => {});
    }, 250);
    return () => clearTimeout(t);
  }, [custQuery]);

  const handleQuickCreateCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await apiRequest<{ success: boolean; customer: PosCustomer }>("/api/admin/pos/customers", {
        method: "POST",
        body: JSON.stringify(newCustForm),
      });
      setCustomer(res.customer);
      setNewCustOpen(false);
      setNewCustForm({ name: "", phone: "", address: "" });
      showToast(`Customer ${res.customer.name} selected (+50 welcome pts if new)`, "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to register customer", "error");
    }
  };

  // Totals
  const subtotal = cart.reduce((s, l) => s + l.unitPrice * l.quantity, 0);
  const manualDiscNum = Number(discountValue) || 0;
  const manualDiscount =
    discountType === "PERCENT"
      ? Math.round((subtotal * Math.min(100, manualDiscNum)) / 100)
      : Math.round(manualDiscNum);
  const maxRedeem = customer ? Math.min(customer.loyaltyPoints, Math.max(0, subtotal - manualDiscount)) : 0;
  const effectiveRedeem = Math.min(Number(redeemPoints) || 0, maxRedeem);
  const totalDiscount = Math.min(subtotal, manualDiscount + effectiveRedeem);
  const grandTotal = Math.max(0, Math.round(subtotal - totalDiscount));
  const paidNum =
    paymentMethod === "MIXED"
      ? (Number(splitCash) || 0) + (Number(splitBkash) || 0) + (Number(splitCard) || 0)
      : paidAmount !== ""
        ? Number(paidAmount) || 0
        : grandTotal;
  const changeDue = Math.max(0, Math.round(paidNum - grandTotal));

  const handleCompleteSale = async () => {
    if (!cart.length) {
      showToast("Add items to POS cart first", "warning");
      return;
    }
    if (paymentMethod === "CASH" && paidAmount !== "" && paidNum < grandTotal) {
      showToast("Cash tendered is less than payable total!", "error");
      return;
    }
    setSubmitting(true);
    try {
      const paymentSplit =
        paymentMethod === "MIXED"
          ? {
              CASH: Number(splitCash) || 0,
              BKASH: Number(splitBkash) || 0,
              CARD: Number(splitCard) || 0,
            }
          : { [paymentMethod]: grandTotal };

      const res = await apiRequest<{ success: boolean; order: OrderRecord }>("/api/admin/pos/checkout", {
        method: "POST",
        body: JSON.stringify({
          shiftId: activeShift?.id ?? null,
          customerId: customer?.id ?? null,
          customerName: customer?.name || "Walk-in Customer",
          customerPhone: customer?.phone || "01700000000",
          discountType,
          discountValue: manualDiscNum,
          redeemPoints: effectiveRedeem,
          paymentMethod,
          paidAmount: paidNum,
          paymentSplit,
          items: cart.map((l) => ({
            productId: l.productId,
            variantKey: l.variantKey,
            variantLabel: l.variantLabel,
            quantity: l.quantity,
            unitPrice: l.unitPrice,
          })),
        }),
      });
      setReceiptOrder(res.order);
      setCart([]);
      setDiscountValue("0");
      setRedeemPoints("0");
      setPaidAmount("");
      setSplitCash("0");
      setSplitBkash("0");
      setSplitCard("0");
      setCustomer(null);
      showToast(`POS Sale ${res.order.orderNo} completed! Stock & P&L synced.`, "success");
      loadCatalog();
      loadShiftsAndRecent();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "POS checkout failed", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleOpenShift = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiRequest("/api/admin/pos/shifts/open", {
        method: "POST",
        body: JSON.stringify({ registerName, openingCash: Number(openingCash) || 0, notes: shiftNote || null }),
      });
      showToast("POS Register Shift opened!", "success");
      setShiftModal(null);
      setShiftNote("");
      loadShiftsAndRecent();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to open shift", "error");
    }
  };

  const handleCloseShift = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeShift) return;
    try {
      await apiRequest(`/api/admin/pos/shifts/${activeShift.id}/close`, {
        method: "POST",
        body: JSON.stringify({ closingCash: Number(closingCash) || 0, notes: shiftNote || null }),
      });
      showToast(`Shift ${activeShift.shiftCode} closed & reconciled!`, "success");
      setShiftModal(null);
      setClosingCash("");
      setShiftNote("");
      loadShiftsAndRecent();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to close shift", "error");
    }
  };

  return (
    <div className="space-y-4">
      {/* Top POS Register Control Strip */}
      <div className="bg-[#1e1e1e] text-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#ff9149] flex items-center justify-center">
            <Store className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-extrabold">Adi Swad Flagship POS Terminal</h1>
              {activeShift ? (
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold border border-emerald-400/30">
                  ● SHIFT OPEN: {activeShift.shiftCode}
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-extrabold border border-amber-400/30">
                  ● NO ACTIVE SHIFT
                </span>
              )}
            </div>
            <p className="text-[11px] text-orange-200/80">
              {activeShift
                ? `${activeShift.registerName} • Shift Sales: ${formatTaka(activeShift.totalSales)} (${activeShift.totalOrders} orders) • Drawer Expected: ${formatTaka(activeShift.expectedCash)}`
                : "Open a cash register shift to track counter cash float, sales, and end-of-day variance."}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {activeShift ? (
            <button
              type="button"
              onClick={() => {
                setClosingCash(String(Math.round(activeShift.expectedCash)));
                setShiftModal("close");
              }}
              className="px-3 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 font-bold inline-flex items-center gap-1.5"
            >
              <Wallet className="w-3.5 h-3.5" /> Close Shift
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShiftModal("open")}
              className="px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 font-bold inline-flex items-center gap-1.5"
            >
              <PlayCircle className="w-3.5 h-3.5" /> Open Register Shift
            </button>
          )}
          <button
            type="button"
            onClick={() => setQuickReturnOpen(true)}
            className="px-3 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 font-bold inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Quick Return
          </button>
          <Link
            href="/admin/barcodes"
            className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 font-bold inline-flex items-center gap-1.5"
          >
            <Barcode className="w-3.5 h-3.5 text-[#ff9149]" /> Barcode Studio
          </Link>
          <button
            type="button"
            onClick={() => setShiftModal("history")}
            className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 font-bold inline-flex items-center gap-1.5"
          >
            <Clock className="w-3.5 h-3.5" /> Shifts ({shifts.length})
          </button>
          <button
            type="button"
            onClick={() => setRecentOpen(true)}
            className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 font-bold inline-flex items-center gap-1.5"
          >
            <History className="w-3.5 h-3.5" /> Receipts ({recentSales.length})
          </button>
          <button
            type="button"
            onClick={loadCatalog}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20"
            title="Refresh stock"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Split POS Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 no-print">
        {/* LEFT: Barcode Search + Category Pills + Product Grid */}
        <div className="xl:col-span-7 space-y-3">
          <div className="bg-white border border-gray-200 rounded-xl p-3 space-y-3">
            <div className="relative">
              <Barcode className="w-4 h-4 text-[#ff9149] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                ref={searchInputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={handleBarcodeEnter}
                placeholder="Scan Barcode (e.g. 880964210001), enter SKU, or search product name... [F2]"
                className="w-full pl-10 pr-24 py-2.5 border border-gray-300 rounded-xl text-sm font-medium focus:outline-none focus:border-[#ff9149]"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono bg-gray-100 text-gray-500 px-2 py-0.5 rounded">
                Enter = Scan
              </span>
            </div>

            <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              <button
                type="button"
                onClick={() => setSelectedCat("ALL")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 ${
                  selectedCat === "ALL" ? "bg-[#ff9149] text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                All Items
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCat(String(cat.id))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 ${
                    selectedCat === String(cat.id)
                      ? "bg-[#ff9149] text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[68vh] overflow-y-auto pr-1">
            {loading ? (
              Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-white border rounded-xl h-48 animate-pulse" />
              ))
            ) : products.length === 0 ? (
              <div className="col-span-full bg-white border rounded-xl p-10 text-center text-xs text-gray-400">
                No matching products in catalog.
              </div>
            ) : (
              products.map((prod) => (
                <button
                  key={prod.id}
                  type="button"
                  disabled={prod.stock <= 0}
                  onClick={() => handleProductTileClick(prod)}
                  className="bg-white border border-gray-200 hover:border-[#ff9149] rounded-xl p-2.5 text-left flex flex-col justify-between transition shadow-xs disabled:opacity-45 group"
                >
                  <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-50 mb-2">
                    <SafeImage
                      src={prod.thumbnail}
                      alt={prod.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <span
                      className={`absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded text-[10px] font-extrabold ${
                        prod.stock <= 10 ? "bg-rose-600 text-white" : "bg-black/70 text-white"
                      }`}
                    >
                      {prod.stock} left
                    </span>
                    {prod.variants && prod.variants.length > 0 ? (
                      <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded bg-[#ff9149] text-white text-[9px] font-bold">
                        {prod.variants.length} Packs
                      </span>
                    ) : null}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#1e1e1e] line-clamp-2 leading-snug">{prod.name}</div>
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="text-sm font-extrabold text-[#ff9149]">{formatTaka(prod.price)}</span>
                      {prod.barcode ? (
                        <span className="text-[9px] font-mono text-gray-400 truncate max-w-[70px]">{prod.barcode.slice(-5)}</span>
                      ) : null}
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* RIGHT: Counter Cart, Customer Lookup, Hold Queue, Split Payment & Checkout */}
        <div className="xl:col-span-5 bg-white border border-gray-200 rounded-2xl flex flex-col overflow-hidden h-fit">
          {/* Customer Bar */}
          <div className="p-3.5 bg-[#FDF6EE] border-b space-y-2 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-extrabold text-[#1e1e1e] flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#ff9149]" /> Retail Customer &amp; Loyalty
              </span>
              <button
                type="button"
                onClick={() => setNewCustOpen(true)}
                className="text-[11px] font-bold text-[#ff9149] hover:underline inline-flex items-center gap-1"
              >
                <UserPlus className="w-3.5 h-3.5" /> Quick Add
              </button>
            </div>

            {customer ? (
              <div className="p-2.5 rounded-xl bg-white border border-emerald-200 flex items-center justify-between gap-2">
                <div>
                  <div className="font-extrabold text-[#1e1e1e] flex items-center gap-1.5">
                    {customer.name}
                    <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[9px] font-extrabold inline-flex items-center gap-0.5">
                      <Award className="w-3 h-3" /> {customer.loyaltyTier}
                    </span>
                  </div>
                  <div className="text-[11px] text-gray-500">
                    {customer.phone} • <strong className="text-emerald-700">{customer.loyaltyPoints} pts</strong> (worth {formatTaka(customer.loyaltyPoints)})
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCustomer(null);
                    setRedeemPoints("0");
                  }}
                  className="p-1 text-gray-400 hover:text-rose-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={custQuery}
                  onChange={(e) => setCustQuery(e.target.value)}
                  placeholder="Walk-in Customer (or search phone/name for loyalty points)..."
                  className="w-full pl-8 pr-3 py-2 border rounded-lg bg-white text-xs"
                />
                {custResults.length > 0 && (
                  <div className="absolute left-0 right-0 top-full mt-1 bg-white border rounded-xl shadow-xl z-20 max-h-44 overflow-y-auto divide-y">
                    {custResults.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setCustomer(c);
                          setCustQuery("");
                          setCustResults([]);
                        }}
                        className="w-full px-3 py-2 text-left hover:bg-[#FFF4EB] flex justify-between items-center"
                      >
                        <div>
                          <div className="font-bold text-[#1e1e1e]">{c.name}</div>
                          <div className="text-[10px] text-gray-500">{c.phone}</div>
                        </div>
                        <span className="text-[10px] font-extrabold text-emerald-700">{c.loyaltyPoints} pts</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Held / Parked Carts */}
            {heldCarts.length > 0 && (
              <div className="flex gap-1.5 overflow-x-auto pt-1">
                {heldCarts.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => handleResumeCart(h)}
                    className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-[10px] font-bold shrink-0 inline-flex items-center gap-1 hover:bg-amber-200"
                  >
                    <PlayCircle className="w-3 h-3" /> Resume: {h.label} ({h.createdAt})
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Cart Items List */}
          <div className="p-3.5 space-y-2 max-h-[260px] overflow-y-auto divide-y divide-gray-100">
            {cart.length === 0 ? (
              <div className="py-10 text-center text-xs text-gray-400">
                <ShoppingCart className="w-8 h-8 mx-auto mb-2 opacity-40" />
                Scan barcode or click products on the left to ring up a sale.
              </div>
            ) : (
              cart.map((line) => (
                <div key={line.key} className="pt-2 first:pt-0 flex items-center gap-2.5 text-xs">
                  <SafeImage src={line.image} alt={line.name} className="w-10 h-10 rounded-lg object-cover border shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-[#1e1e1e] truncate">{line.name}</div>
                    <div className="text-[11px] text-gray-500">
                      {line.variantLabel ? `${line.variantLabel} • ` : ""}
                      {formatTaka(line.unitPrice)}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 border rounded-lg p-0.5">
                    <button type="button" onClick={() => updateQty(line.key, -1)} className="p-1 hover:bg-gray-100 rounded">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center font-extrabold">{line.quantity}</span>
                    <button type="button" onClick={() => updateQty(line.key, 1)} className="p-1 hover:bg-gray-100 rounded">
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="w-16 text-right font-extrabold text-[#1e1e1e]">
                    {formatTaka(line.unitPrice * line.quantity)}
                  </div>
                  <button
                    type="button"
                    onClick={() => setCart((p) => p.filter((x) => x.key !== line.key))}
                    className="text-gray-400 hover:text-rose-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Discount, Loyalty & Tender Section */}
          <div className="p-4 bg-gray-50 border-t space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <div className="flex border rounded-lg bg-white overflow-hidden">
                <select
                  value={discountType}
                  onChange={(e) => setDiscountType(e.target.value as "FIXED" | "PERCENT")}
                  className="px-2 py-1.5 bg-gray-100 font-bold border-r text-[11px]"
                >
                  <option value="FIXED">৳ Off</option>
                  <option value="PERCENT">% Off</option>
                </select>
                <input
                  type="number"
                  min={0}
                  value={discountValue}
                  onChange={(e) => setDiscountValue(e.target.value)}
                  placeholder="Discount"
                  className="w-full px-2 py-1.5 font-bold"
                />
              </div>

              <div className="flex items-center border rounded-lg bg-white overflow-hidden">
                <span className="px-2 py-1.5 bg-amber-50 text-amber-800 font-bold border-r text-[10px]">
                  Redeem Pts
                </span>
                <input
                  type="number"
                  min={0}
                  max={maxRedeem}
                  disabled={!customer || maxRedeem === 0}
                  value={redeemPoints}
                  onChange={(e) => setRedeemPoints(e.target.value)}
                  placeholder={customer ? `Max ${maxRedeem}` : "Select customer"}
                  className="w-full px-2 py-1.5 font-bold disabled:bg-gray-50"
                />
              </div>
            </div>

            {/* Payment Method Pills */}
            <div className="grid grid-cols-5 gap-1.5">
              {(["CASH", "BKASH", "NAGAD", "CARD", "MIXED"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPaymentMethod(m)}
                  className={`py-2 rounded-lg font-extrabold text-[11px] border transition ${
                    paymentMethod === m
                      ? "bg-[#1e1e1e] text-white border-[#1e1e1e]"
                      : "bg-white text-gray-700 hover:border-[#ff9149]"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            {/* Cash Tender or Split Tender */}
            {paymentMethod === "CASH" && (
              <div className="flex items-center gap-2">
                <div className="flex-1">
                  <label className="block text-[10px] font-bold text-gray-500 mb-0.5">Cash Tendered (৳)</label>
                  <input
                    type="number"
                    min={0}
                    value={paidAmount}
                    onChange={(e) => setPaidAmount(e.target.value)}
                    placeholder={String(grandTotal)}
                    className="w-full border rounded-lg px-3 py-1.5 bg-white font-extrabold text-sm"
                  />
                </div>
                <div className="flex gap-1 pt-4">
                  {[500, 1000, 2000, 5000].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setPaidAmount(String(amt))}
                      className="px-2 py-1.5 rounded bg-white border text-[10px] font-bold hover:border-[#ff9149]"
                    >
                      {amt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {paymentMethod === "MIXED" && (
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500">Cash (৳)</label>
                  <input type="number" min={0} value={splitCash} onChange={(e) => setSplitCash(e.target.value)} className="w-full border rounded-lg px-2 py-1.5 bg-white font-bold" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500">bKash / MFS (৳)</label>
                  <input type="number" min={0} value={splitBkash} onChange={(e) => setSplitBkash(e.target.value)} className="w-full border rounded-lg px-2 py-1.5 bg-white font-bold" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500">Card (৳)</label>
                  <input type="number" min={0} value={splitCard} onChange={(e) => setSplitCard(e.target.value)} className="w-full border rounded-lg px-2 py-1.5 bg-white font-bold" />
                </div>
              </div>
            )}

            {/* Totals Summary */}
            <div className="space-y-1 pt-2 border-t text-xs">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} units)</span>
                <span className="font-bold">{formatTaka(subtotal)}</span>
              </div>
              {totalDiscount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Discount &amp; Loyalty</span>
                  <span>-{formatTaka(totalDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-extrabold text-[#1e1e1e] pt-1">
                <span>Payable Total</span>
                <span className="text-[#ff9149]">{formatTaka(grandTotal)}</span>
              </div>
              {changeDue > 0 && (
                <div className="flex justify-between text-sm font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                  <span className="inline-flex items-center gap-1">
                    <Calculator className="w-3.5 h-3.5" /> Change Due
                  </span>
                  <span>{formatTaka(changeDue)}</span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-12 gap-2 pt-1">
              <button
                type="button"
                disabled={!cart.length}
                onClick={handleHoldCart}
                className="col-span-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-700 font-extrabold inline-flex items-center justify-center gap-1 hover:bg-gray-100 disabled:opacity-40"
              >
                <PauseCircle className="w-4 h-4" /> Hold
              </button>
              <button
                type="button"
                disabled={submitting || !cart.length}
                onClick={handleCompleteSale}
                className="col-span-8 py-3 rounded-xl bg-[#ff9149] text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-md hover:opacity-95 disabled:opacity-50"
              >
                <CreditCard className="w-4 h-4" />
                {submitting ? "Processing..." : `Charge ${formatTaka(grandTotal)} & Print`}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Variant Picker Modal */}
      {variantPicker && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="font-extrabold text-sm text-[#1e1e1e]">Select Pack / Variant — {variantPicker.name}</h3>
              <button onClick={() => setVariantPicker(null)} className="text-gray-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              {(variantPicker.variants || []).map((v) => (
                <button
                  key={v.id}
                  type="button"
                  disabled={v.stock <= 0}
                  onClick={() => {
                    addLineToCart(variantPicker, v);
                    setVariantPicker(null);
                  }}
                  className="w-full p-3 rounded-xl border hover:border-[#ff9149] flex items-center justify-between text-xs disabled:opacity-40"
                >
                  <div className="text-left">
                    <div className="font-extrabold text-[#1e1e1e]">
                      {[v.colorName, v.sizeName].filter(Boolean).join(" — ") || `Variant #${v.id}`}
                    </div>
                    <div className="text-[11px] text-gray-500">
                      SKU: {v.sku || "N/A"} • Stock: {v.stock}
                    </div>
                  </div>
                  <span className="text-sm font-extrabold text-[#ff9149]">{formatTaka(v.price)}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 80mm Thermal POS Receipt Modal (Printable!) */}
      {receiptOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full overflow-hidden shadow-2xl">
            <div className="p-3 bg-[#1e1e1e] text-white flex items-center justify-between no-print">
              <span className="text-xs font-extrabold inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 80mm Thermal POS Receipt
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3 py-1 rounded-lg bg-[#ff9149] text-white text-xs font-extrabold inline-flex items-center gap-1"
                >
                  <Printer className="w-3.5 h-3.5" /> Print
                </button>
                <button type="button" onClick={() => setReceiptOrder(null)} className="p-1 text-gray-300">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-5 font-mono text-[11px] text-black space-y-2.5 max-h-[75vh] overflow-y-auto">
              <div className="text-center border-b border-dashed border-gray-400 pb-2.5">
                <div className="text-base font-extrabold uppercase tracking-wide">{settings.storeName}</div>
                <div className="text-[10px]">{settings.address}</div>
                <div className="text-[10px]">Hotline: {settings.hotline}</div>
                <div className="text-[10px] mt-1 font-bold">RETAIL POS TAX INVOICE</div>
              </div>

              <div className="space-y-0.5 text-[10px] border-b border-dashed border-gray-400 pb-2">
                <div className="flex justify-between">
                  <span>Receipt #:</span>
                  <span className="font-bold">{receiptOrder.orderNo}</span>
                </div>
                <div className="flex justify-between">
                  <span>Date:</span>
                  <span>{new Date(receiptOrder.createdAt).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Cashier:</span>
                  <span>{receiptOrder.cashierName || "Flagship Counter"}</span>
                </div>
                <div className="flex justify-between">
                  <span>Customer:</span>
                  <span>{receiptOrder.customerName} ({receiptOrder.customerPhone})</span>
                </div>
              </div>

              <div className="border-b border-dashed border-gray-400 pb-2 space-y-1.5">
                <div className="flex justify-between font-bold border-b border-gray-200 pb-1">
                  <span>ITEM</span>
                  <span>AMT</span>
                </div>
                {receiptOrder.items.map((it) => (
                  <div key={it.id} className="flex justify-between gap-2">
                    <div className="flex-1">
                      <div className="font-bold">{it.productName}</div>
                      <div className="text-[10px] text-gray-600">
                        {it.quantity} × {formatTaka(it.unitPrice)}
                        {it.variantLabel ? ` (${it.variantLabel})` : ""}
                      </div>
                    </div>
                    <span className="font-bold">{formatTaka(it.lineTotal)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-1 text-[11px]">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{formatTaka(receiptOrder.subtotal)}</span>
                </div>
                {receiptOrder.discountAmount > 0 && (
                  <div className="flex justify-between">
                    <span>Discount / Loyalty:</span>
                    <span>-{formatTaka(receiptOrder.discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-extrabold border-t border-dashed border-gray-400 pt-1">
                  <span>NET TOTAL:</span>
                  <span>{formatTaka(receiptOrder.totalAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Paid ({receiptOrder.paymentMethod}):</span>
                  <span>{formatTaka(receiptOrder.paidAmount || receiptOrder.totalAmount)}</span>
                </div>
                {(receiptOrder.changeAmount || 0) > 0 && (
                  <div className="flex justify-between font-bold">
                    <span>Change Returned:</span>
                    <span>{formatTaka(receiptOrder.changeAmount || 0)}</span>
                  </div>
                )}
                {(receiptOrder.loyaltyPointsEarned || 0) > 0 && (
                  <div className="flex justify-between text-[10px] pt-1">
                    <span>Loyalty Earned:</span>
                    <span className="font-bold">+{receiptOrder.loyaltyPointsEarned} pts</span>
                  </div>
                )}
              </div>

              <div className="text-center border-t border-dashed border-gray-400 pt-2.5 text-[10px] space-y-1">
                <div className="flex justify-center">
                  <BarcodeSvg value={receiptOrder.orderNo} format="CODE128" height={32} width={1.25} fontSize={9} />
                </div>
                <div className="font-bold">Thank you for choosing pure organic food!</div>
                <div>Scan receipt barcode for instant 7-Day Happy Return • {settings.email}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Shift Open / Close / History Modal */}
      {shiftModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-xl text-xs">
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="text-base font-extrabold text-[#1e1e1e]">
                {shiftModal === "open"
                  ? "Open POS Cash Register Shift"
                  : shiftModal === "close"
                    ? `Close & Reconcile Shift ${activeShift?.shiftCode}`
                    : "POS Register Shift History"}
              </h3>
              <button onClick={() => setShiftModal(null)} className="text-gray-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            {shiftModal === "open" && (
              <form onSubmit={handleOpenShift} className="space-y-3">
                <div>
                  <label className="block font-bold mb-1">Outlet / Register Name</label>
                  <input required type="text" value={registerName} onChange={(e) => setRegisterName(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
                </div>
                <div>
                  <label className="block font-bold mb-1">Opening Cash Drawer Float (৳)</label>
                  <input required type="number" min={0} value={openingCash} onChange={(e) => setOpeningCash(e.target.value)} className="w-full border rounded-lg px-3 py-2 font-bold" />
                </div>
                <div>
                  <label className="block font-bold mb-1">Shift Note</label>
                  <input type="text" value={shiftNote} onChange={(e) => setShiftNote(e.target.value)} placeholder="e.g. Morning counter shift" className="w-full border rounded-lg px-3 py-2" />
                </div>
                <button type="submit" className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-extrabold">
                  Open Register Shift
                </button>
              </form>
            )}

            {shiftModal === "close" && activeShift && (
              <form onSubmit={handleCloseShift} className="space-y-3">
                <div className="p-3 rounded-xl bg-gray-50 border space-y-1">
                  <div className="flex justify-between"><span>Opening Float:</span><strong>{formatTaka(activeShift.openingCash)}</strong></div>
                  <div className="flex justify-between"><span>Total Shift Sales ({activeShift.totalOrders} orders):</span><strong>{formatTaka(activeShift.totalSales)}</strong></div>
                  <div className="flex justify-between text-emerald-700 font-extrabold"><span>Expected Cash in Drawer:</span><span>{formatTaka(activeShift.expectedCash)}</span></div>
                </div>
                <div>
                  <label className="block font-bold mb-1">Physical Counted Cash (৳)</label>
                  <input required type="number" min={0} value={closingCash} onChange={(e) => setClosingCash(e.target.value)} className="w-full border rounded-lg px-3 py-2 font-extrabold text-sm" />
                </div>
                <div>
                  <label className="block font-bold mb-1">Closing / Variance Note</label>
                  <input type="text" value={shiftNote} onChange={(e) => setShiftNote(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
                </div>
                <button type="submit" className="w-full py-2.5 rounded-xl bg-rose-600 text-white font-extrabold">
                  Confirm Close &amp; Lock Shift
                </button>
              </form>
            )}

            {shiftModal === "history" && (
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {shifts.map((s) => (
                  <div key={s.id} className="p-3 rounded-xl border flex justify-between items-center">
                    <div>
                      <div className="font-extrabold text-[#1e1e1e]">
                        {s.shiftCode} • <span className={s.status === "OPEN" ? "text-emerald-600" : "text-gray-500"}>{s.status}</span>
                      </div>
                      <div className="text-[11px] text-gray-500">
                        {s.registerName} • {s.cashierName}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-extrabold text-[#ff9149]">{formatTaka(s.totalSales)} ({s.totalOrders})</div>
                      {s.cashDifference !== null && s.cashDifference !== undefined && (
                        <div className={`text-[10px] font-bold ${s.cashDifference === 0 ? "text-emerald-600" : "text-rose-600"}`}>
                          Cash Variance: {formatTaka(s.cashDifference)}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Quick Create Walk-in Customer Modal */}
      {newCustOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 no-print">
          <form onSubmit={handleQuickCreateCustomer} className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs shadow-xl">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-extrabold text-sm">Register Walk-in Loyalty Member</h3>
              <button type="button" onClick={() => setNewCustOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <input required placeholder="Full Name *" value={newCustForm.name} onChange={(e) => setNewCustForm((f) => ({ ...f, name: e.target.value }))} className="w-full border rounded-lg px-3 py-2" />
            <input required placeholder="Phone (01XXXXXXXXX) *" value={newCustForm.phone} onChange={(e) => setNewCustForm((f) => ({ ...f, phone: e.target.value }))} className="w-full border rounded-lg px-3 py-2" />
            <input placeholder="Address (optional)" value={newCustForm.address} onChange={(e) => setNewCustForm((f) => ({ ...f, address: e.target.value }))} className="w-full border rounded-lg px-3 py-2" />
            <button type="submit" className="w-full py-2.5 rounded-xl bg-[#ff9149] text-white font-extrabold">
              Save &amp; Award 50 Welcome Points
            </button>
          </form>
        </div>
      )}

      {/* POS Quick Return Modal (Scan Receipt Barcode) */}
      {quickReturnOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 no-print">
          <form onSubmit={handleQuickReturn} className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs shadow-2xl">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-extrabold text-sm text-[#1e1e1e]">POS Counter Return / Instant Refund</h3>
              <button type="button" onClick={() => setQuickReturnOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <div>
              <label className="block font-bold mb-1">Scan Receipt Barcode or Order # *</label>
              <input
                required
                value={returnOrderNo}
                onChange={(e) => setReturnOrderNo(e.target.value)}
                placeholder="e.g. AS-POS-2026-0001"
                className="w-full border rounded-lg px-3 py-2 font-mono font-bold"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Return Reason</label>
              <input value={returnReason} onChange={(e) => setReturnReason(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
            </div>
            <label className="inline-flex items-center gap-2 font-bold cursor-pointer">
              <input type="checkbox" checked={returnRestock} onChange={(e) => setReturnRestock(e.target.checked)} className="accent-[#ff9149]" />
              Auto-restock products &amp; variants into warehouse ledger
            </label>
            <button type="submit" className="w-full py-2.5 rounded-xl bg-rose-600 text-white font-extrabold">
              Process Refund &amp; Sync Inventory
            </button>
          </form>
        </div>
      )}

      {/* Recent POS Receipts Drawer */}
      {recentOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-xl w-full p-5 space-y-3 text-xs shadow-xl max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-extrabold text-sm">Recent POS Receipts</h3>
              <button onClick={() => setRecentOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            {recentSales.map((o) => (
              <div key={o.id} className="p-3 rounded-xl border flex justify-between items-center">
                <div>
                  <div className="font-extrabold font-mono text-[#1e1e1e]">{o.orderNo}</div>
                  <div className="text-[11px] text-gray-500">
                    {o.customerName} • {o.paymentMethod} • {new Date(o.createdAt).toLocaleString()}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-[#ff9149]">{formatTaka(o.totalAmount)}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setRecentOpen(false);
                      setReceiptOrder(o);
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-[#1e1e1e] text-white font-bold inline-flex items-center gap-1"
                  >
                    <Printer className="w-3.5 h-3.5" /> Reprint
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
