"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertTriangle,
  Award,
  BarChart3,
  Barcode,
  Bell,
  Boxes,
  Command,
  DollarSign,
  ExternalLink,
  FileText,
  FolderTree,
  LayoutTemplate,
  LogOut,
  Megaphone,
  Menu,
  Package,
  PhoneMissed,
  RotateCcw,
  Search,
  Settings,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Store,
  Users,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { apiRequest } from "@/lib/api";
import type { UserProfile } from "@/types/store";
import { ConfirmProvider } from "@/components/admin/ui";

interface AlertItem {
  id: string;
  severity: "critical" | "warning" | "info";
  title: string;
  detail: string;
  href: string;
}

const NAV_GROUPS = [
  {
    group: "Operations & Retail",
    items: [
      { href: "/admin", label: "Dashboard & KPIs", icon: BarChart3, perm: "analytics:read" },
      { href: "/admin/pos", label: "POS Retail Counter", icon: Store, perm: "pos:operate" },
      { href: "/admin/barcodes", label: "Barcode & Label Studio", icon: Barcode, perm: "products:write" },
      { href: "/admin/orders", label: "Orders & Courier Desk", icon: ShoppingBag, perm: "orders:read" },
      { href: "/admin/incomplete-orders", label: "Incomplete Orders", icon: PhoneMissed, perm: "orders:read" },
      { href: "/admin/returns", label: "Returns & Refunds (RMA)", icon: RotateCcw, perm: "returns:manage" },
    ],
  },
  {
    group: "Catalog & Supply Chain",
    items: [
      { href: "/admin/products", label: "Products, Variants & Combos", icon: Package, perm: "products:write" },
      { href: "/admin/inventory", label: "Inventory, Batches & POs", icon: Boxes, perm: "inventory:write" },
      { href: "/admin/categories", label: "Categories", icon: FolderTree, perm: "categories:write" },
      { href: "/admin/brands", label: "Brands", icon: Award, perm: "categories:write" },
    ],
  },
  {
    group: "Visual Studio & Growth",
    items: [
      { href: "/admin/page-builder", label: "Visual Page & Funnel Builder", icon: LayoutTemplate, perm: "settings:write" },
      { href: "/admin/marketing", label: "Banners, Coupons & Popups", icon: Megaphone, perm: "marketing:write" },
      { href: "/admin/customers", label: "Customers, Loyalty & Reviews", icon: Users, perm: "customers:write" },
      { href: "/admin/cms", label: "CMS Pages & FAQs", icon: FileText, perm: "cms:write" },
    ],
  },
  {
    group: "Finance & Governance",
    items: [
      { href: "/admin/finance", label: "Accounting, Expenses & P&L", icon: DollarSign, perm: "finance:read" },
      { href: "/admin/staff", label: "Staff RBAC & Audit Logs", icon: Shield, perm: "staff:manage" },
      { href: "/admin/settings", label: "Store, Gateways & Theme", icon: Settings, perm: "settings:write" },
    ],
  },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, token, hasPermission, setAuthSession, logout, toasts, showToast } = useStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [identifier, setIdentifier] = useState("admin@adiswad.com");
  const [password, setPassword] = useState("Admin@123456");
  const [loggingIn, setLoggingIn] = useState(false);

  // Live Operational Alert Center + Ctrl+K Enterprise Command Palette
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const [cmdResults, setCmdResults] = useState<{
    products: { id: number; name: string; barcode?: string | null; sku?: string | null; price: number; stock: number }[];
    orders: { id: number; orderNo: string; customerName: string; totalAmount: number; status: string; channel?: string }[];
    customers: { id: number; name: string; phone?: string | null; loyaltyPoints: number; loyaltyTier: string }[];
  }>({ products: [], orders: [], customers: [] });

  const isAdmin = Boolean(token && user && (user.role === "ADMIN" || user.role === "STAFF"));

  useEffect(() => {
    if (!isAdmin) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isAdmin]);

  useEffect(() => {
    if (!cmdOpen || cmdQuery.trim().length < 2) {
      setCmdResults({ products: [], orders: [], customers: [] });
      return;
    }
    const t = setTimeout(() => {
      apiRequest<{
        success: boolean;
        products: typeof cmdResults.products;
        orders: typeof cmdResults.orders;
        customers: typeof cmdResults.customers;
      }>(`/api/admin/command-search?q=${encodeURIComponent(cmdQuery.trim())}`)
        .then((res) =>
          setCmdResults({ products: res.products || [], orders: res.orders || [], customers: res.customers || [] })
        )
        .catch(() => {});
    }, 200);
    return () => clearTimeout(t);
  }, [cmdOpen, cmdQuery]);

  useEffect(() => {
    if (!isAdmin) return;
    apiRequest<{ success: boolean; alerts: AlertItem[] }>("/api/admin/alerts")
      .then((res) => setAlerts(res.alerts || []))
      .catch(() => {});
  }, [isAdmin, pathname]);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    try {
      const res = await apiRequest<{ success: boolean; token: string; user: UserProfile }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ identifier, password }),
      });
      if (res.user.role !== "ADMIN" && res.user.role !== "STAFF") {
        showToast("This account does not have Admin/Staff permissions.", "error");
        return;
      }
      setAuthSession(res.token, res.user);
      showToast(`Signed in as ${res.user.name}`, "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Admin login failed", "error");
    } finally {
      setLoggingIn(false);
    }
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#1e1e1e] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-md w-full p-7 shadow-2xl space-y-5">
          <div className="text-center space-y-2">
            <img src="/media/logos/adi-swad-logo.png" alt="Adi Swad (আদি স্বাদ)" className="h-14 mx-auto object-contain" />
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1e1e1e] bg-[#FFF4EB] px-3 py-1 rounded-full border border-[#FFD9BD]">
              <ShieldCheck className="w-4 h-4 text-[#ff9149]" />
              Enterprise Operations, POS &amp; ERP Control Center
            </div>
            <h1 className="text-xl font-extrabold text-[#1e1e1e]">Admin / Staff Sign In</h1>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Work Email</label>
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#ff9149]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#ff9149]"
              />
            </div>
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-3 rounded-xl bg-[#ff9149] text-white font-bold text-sm hover:opacity-95 disabled:opacity-60"
            >
              {loggingIn ? "Signing In..." : "Enter Enterprise Dashboard"}
            </button>
          </form>

          <div className="p-3 rounded-xl bg-[#FDF6EE] border text-xs text-gray-600 space-y-1.5">
            <div className="font-bold text-[#1e1e1e]">Role-Based Accounts (click to fill):</div>
            <div className="grid grid-cols-1 gap-1.5">
              {[
                { label: "Super Admin (All Access)", e: "admin@adiswad.com", p: "Admin@123456" },
                { label: "POS Retail Cashier (RBAC)", e: "pos.cashier@adiswad.com", p: "Staff@123456" },
                { label: "Order & Courier Agent (RBAC)", e: "order.agent@adiswad.com", p: "Staff@123456" },
                { label: "Warehouse Manager (RBAC)", e: "warehouse@adiswad.com", p: "Staff@123456" },
              ].map((a) => (
                <button
                  key={a.e}
                  type="button"
                  onClick={() => {
                    setIdentifier(a.e);
                    setPassword(a.p);
                  }}
                  className="text-left px-2.5 py-1.5 rounded bg-white border hover:border-[#ff9149] flex justify-between"
                >
                  <span className="font-bold text-[#1e1e1e]">{a.label}</span>
                  <span className="text-[10px] text-gray-500">{a.e}</span>
                </button>
              ))}
            </div>
          </div>

          <Link href="/" className="block text-center text-xs font-bold text-[#1e1e1e] hover:text-[#ff9149] hover:underline">
            ← Back to Adi Swad Storefront
          </Link>
        </div>

        <div className="fixed top-4 right-4 z-[60] space-y-2">
          {toasts.map((t) => (
            <div
              key={t.id}
              className={`px-4 py-2.5 rounded-lg shadow-lg text-white text-xs font-bold ${
                t.type === "error" ? "bg-red-600" : "bg-emerald-600"
              }`}
            >
              {t.message}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const flatItems = NAV_GROUPS.flatMap((g) => g.items);
  const criticalCount = alerts.filter((a) => a.severity === "critical").length;

  return (
    <div className="min-h-screen bg-[#f4f6f8] flex">
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#1e1e1e] text-white flex flex-col transition-transform lg:translate-x-0 lg:static no-print ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-2.5">
            <img
              src="/media/logos/adi-swad-favicon.png"
              alt="Adi Swad"
              className="w-8 h-8 rounded-lg object-contain shrink-0"
            />
            <div>
              <div className="font-extrabold text-sm leading-tight">Adi Swad</div>
              <div className="text-[10px] text-orange-200/80 uppercase tracking-wider">আদি স্বাদ • ERP + POS</div>
            </div>
          </Link>
          <button type="button" onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 text-gray-300">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-4">
          {NAV_GROUPS.map((grp) => {
            const visibleItems = grp.items.filter((i) => hasPermission(i.perm));
            if (!visibleItems.length) return null;
            return (
              <div key={grp.group}>
                <div className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-orange-200/55">
                  {grp.group}
                </div>
                <div className="space-y-0.5">
                  {visibleItems.map((item) => {
                    const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setSidebarOpen(false)}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-bold transition-colors ${
                          active
                            ? "bg-[#ff9149] text-white shadow-sm"
                            : "text-gray-200 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <item.icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-2">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#ff9149]" />
            View Live Storefront
          </Link>
          <button
            type="button"
            onClick={logout}
            className="flex items-center justify-center gap-2 w-full py-2 rounded-lg text-xs font-bold text-red-300 hover:bg-red-500/20"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out ({user?.name.split(" ")[0]})
          </button>
        </div>
      </aside>

      {sidebarOpen ? (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      ) : null}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 flex items-center justify-between sticky top-0 z-20 no-print">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100">
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-sm font-extrabold text-[#1e1e1e]">
              {flatItems.find((i) => (i.href === "/admin" ? pathname === "/admin" : pathname.startsWith(i.href)))
                ?.label || "Admin Panel"}
            </span>
          </div>

          <div className="flex items-center gap-2.5 text-xs">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 hover:border-[#ff9149] text-gray-500 font-semibold"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search ERP, Orders, Barcodes...</span>
              <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-white border rounded text-gray-600 inline-flex items-center gap-0.5">
                <Command className="w-2.5 h-2.5" />K
              </kbd>
            </button>
            {hasPermission("pos:operate") && !pathname.startsWith("/admin/pos") ? (
              <Link
                href="/admin/pos"
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ff9149] text-white font-extrabold hover:opacity-95"
              >
                <Store className="w-3.5 h-3.5" /> Launch POS
              </Link>
            ) : null}

            {/* Live Operational Alert Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setAlertsOpen((v) => !v)}
                className="relative p-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700"
                title="Operational Alerts (Stock, Food Expiry, Fraud, Orders)"
              >
                <Bell className="w-4 h-4" />
                {alerts.length > 0 && (
                  <span
                    className={`absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full text-[10px] font-extrabold text-white flex items-center justify-center ${
                      criticalCount > 0 ? "bg-rose-600" : "bg-[#ff9149]"
                    }`}
                  >
                    {alerts.length}
                  </span>
                )}
              </button>

              {alertsOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-gray-200 rounded-xl shadow-2xl z-40 overflow-hidden">
                  <div className="px-3.5 py-2.5 bg-[#1e1e1e] text-white flex items-center justify-between">
                    <span className="font-extrabold text-xs">Live Operations Alert Center</span>
                    <button type="button" onClick={() => setAlertsOpen(false)} className="text-gray-300">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y">
                    {alerts.length === 0 ? (
                      <div className="p-5 text-center text-gray-400">All systems healthy — zero alerts.</div>
                    ) : (
                      alerts.map((a) => (
                        <Link
                          key={a.id}
                          href={a.href}
                          onClick={() => setAlertsOpen(false)}
                          className="block px-3.5 py-2.5 hover:bg-gray-50 transition"
                        >
                          <div className="flex items-start gap-2">
                            <AlertTriangle
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                a.severity === "critical"
                                  ? "text-rose-600"
                                  : a.severity === "warning"
                                    ? "text-amber-500"
                                    : "text-sky-600"
                              }`}
                            />
                            <div>
                              <div className="font-extrabold text-[#1e1e1e]">{a.title}</div>
                              <div className="text-[11px] text-gray-500 mt-0.5">{a.detail}</div>
                            </div>
                          </div>
                        </Link>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <span className="hidden sm:inline px-2.5 py-1 rounded-full bg-[#FFF4EB] text-[#1e1e1e] border border-[#FFD9BD] font-bold">
              {user?.staffTitle || user?.role}
            </span>
            <Link href="/" className="px-3 py-1.5 rounded-lg border border-gray-300 font-bold text-[#1e1e1e] hover:border-[#ff9149]">
              Storefront ↗
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 overflow-x-hidden">
          <ConfirmProvider>{children}</ConfirmProvider>
        </main>
      </div>

      {/* Global Ctrl+K Enterprise Command Palette */}
      {cmdOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-start justify-center pt-20 p-4 no-print">
          <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border overflow-hidden">
            <div className="flex items-center gap-2.5 px-4 py-3 border-b">
              <Search className="w-4 h-4 text-[#ff9149]" />
              <input
                autoFocus
                type="text"
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Jump to page, scan EAN-13 barcode, search Order # or Customer phone..."
                className="flex-1 text-sm focus:outline-none"
              />
              <button type="button" onClick={() => setCmdOpen(false)} className="text-xs px-2 py-0.5 rounded border text-gray-500">
                ESC
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto p-3 space-y-3 text-xs">
              {cmdQuery.trim().length < 2 ? (
                <div className="space-y-1">
                  <div className="px-2 text-[10px] font-bold uppercase text-gray-400">Quick Navigation</div>
                  {flatItems
                    .filter((i) => hasPermission(i.perm))
                    .map((i) => (
                      <button
                        key={i.href}
                        type="button"
                        onClick={() => {
                          setCmdOpen(false);
                          router.push(i.href);
                        }}
                        className="w-full px-3 py-2 rounded-lg hover:bg-[#FFF4EB] flex items-center gap-2.5 font-bold text-[#1e1e1e] text-left"
                      >
                        <i.icon className="w-4 h-4 text-[#ff9149]" />
                        {i.label}
                      </button>
                    ))}
                </div>
              ) : (
                <>
                  {cmdResults.orders.length > 0 && (
                    <div className="space-y-1">
                      <div className="px-2 text-[10px] font-bold uppercase text-gray-400">Orders</div>
                      {cmdResults.orders.map((o) => (
                        <button
                          key={o.id}
                          type="button"
                          onClick={() => {
                            setCmdOpen(false);
                            router.push("/admin/orders");
                          }}
                          className="w-full px-3 py-2 rounded-lg hover:bg-gray-50 flex justify-between text-left"
                        >
                          <span className="font-bold">{o.orderNo} • {o.customerName}</span>
                          <span className="text-[#ff9149] font-extrabold">{o.status} ({o.channel || "WEB"})</span>
                        </button>
                      ))}
                    </div>
                  )}
                  {cmdResults.products.length > 0 && (
                    <div className="space-y-1">
                      <div className="px-2 text-[10px] font-bold uppercase text-gray-400">Products &amp; Barcodes</div>
                      {cmdResults.products.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            setCmdOpen(false);
                            router.push("/admin/products");
                          }}
                          className="w-full px-3 py-2 rounded-lg hover:bg-gray-50 flex justify-between text-left"
                        >
                          <div>
                            <div className="font-bold">{p.name}</div>
                            <div className="text-[10px] font-mono text-gray-400">EAN: {p.barcode || "-"} • SKU: {p.sku || "-"}</div>
                          </div>
                          <span className="font-extrabold text-emerald-700">Stock {p.stock}</span>
                        </button>
                      ))}
                    </div>
                  )}
                  {cmdResults.customers.length > 0 && (
                    <div className="space-y-1">
                      <div className="px-2 text-[10px] font-bold uppercase text-gray-400">Customers</div>
                      {cmdResults.customers.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => {
                            setCmdOpen(false);
                            router.push("/admin/customers");
                          }}
                          className="w-full px-3 py-2 rounded-lg hover:bg-gray-50 flex justify-between text-left"
                        >
                          <span className="font-bold">{c.name} ({c.phone})</span>
                          <span className="text-amber-700 font-bold">{c.loyaltyTier} • {c.loyaltyPoints} pts</span>
                        </button>
                      ))}
                    </div>
                  )}
                  {cmdResults.orders.length === 0 && cmdResults.products.length === 0 && cmdResults.customers.length === 0 && (
                    <div className="py-8 text-center text-gray-400">No matching orders, barcodes, or customers found.</div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="fixed top-16 right-4 z-[60] space-y-2 pointer-events-none no-print">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto px-4 py-2.5 rounded-lg shadow-lg text-white text-xs font-bold ${
              t.type === "error"
                ? "bg-red-600"
                : t.type === "warning"
                  ? "bg-amber-600"
                  : t.type === "info"
                    ? "bg-[#1e1e1e]"
                    : "bg-emerald-600"
            }`}
          >
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}
