"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Award, Eye, MessageSquare, Plus, Star, Trash2, Users } from "lucide-react";
import { apiRequest, formatTaka, resolveImageUrl } from "@/lib/api";
import type { OrderRecord, ProductReview, Testimonial } from "@/types/store";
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
  useConfirm,
} from "@/components/admin/ui";

interface CustomerRow {
  id: number;
  name: string;
  email?: string | null;
  phone?: string | null;
  city?: string | null;
  loyaltyPoints?: number;
  loyaltyTier?: string;
  isBlocked: boolean;
  createdAt: string;
  orderCount: number;
  totalSpent: number;
}

interface Customer360 {
  customer: CustomerRow & {
    address?: string | null;
    crmNotes?: string | null;
    orders: OrderRecord[];
    loyaltyTransactions: { id: number; pointsDelta: number; balanceAfter: number; type: string; note?: string | null; createdAt: string }[];
  };
  metrics: {
    totalOrders: number;
    validOrders: number;
    totalSpent: number;
    avgOrderValue: number;
    posOrders: number;
    webOrders: number;
    returnCancelCount: number;
    segment: string;
  };
}

export default function AdminCustomersPage() {
  const { showToast } = useStore();
  const confirm = useConfirm();

  const [tab, setTab] = useState<"customers" | "reviews" | "testimonials">("customers");
  const [customers, setCustomers] = useState<CustomerRow[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [tierFilter, setTierFilter] = useState("ALL");

  const [profile360, setProfile360] = useState<Customer360 | null>(null);
  const [pointsDelta, setPointsDelta] = useState("0");
  const [adjustNote, setAdjustNote] = useState("");
  const [crmNotes, setCrmNotes] = useState("");
  const [saving360, setSaving360] = useState(false);

  const [testiDrawer, setTestiDrawer] = useState(false);
  const [tForm, setTForm] = useState({
    authorName: "",
    designation: "Verified Customer",
    quote: "",
    rating: "5",
    avatar: "/media/testimonials/NgeCj1758183204.jpg",
  });

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [cRes, tRes, rRes] = await Promise.all([
        apiRequest<{ success: boolean; customers: CustomerRow[] }>("/api/admin/customers"),
        apiRequest<{ success: boolean; testimonials: Testimonial[] }>("/api/admin/testimonials"),
        apiRequest<{ success: boolean; reviews: ProductReview[] }>("/api/admin/reviews"),
      ]);
      setCustomers(cRes.customers || []);
      setTestimonials(tRes.testimonials || []);
      setReviews(rRes.reviews || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll().catch(() => {});
  }, [loadAll]);

  const open360 = async (id: number) => {
    try {
      const res = await apiRequest<{ success: boolean } & Customer360>(`/api/admin/customers/${id}/360`);
      setProfile360(res);
      setCrmNotes(res.customer.crmNotes || "");
      setPointsDelta("0");
      setAdjustNote("");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to load Customer 360", "error");
    }
  };

  const handleSave360 = async () => {
    if (!profile360) return;
    setSaving360(true);
    try {
      await apiRequest(`/api/admin/customers/${profile360.customer.id}/loyalty-adjust`, {
        method: "POST",
        body: JSON.stringify({
          pointsDelta: parseInt(pointsDelta, 10) || 0,
          note: adjustNote || undefined,
          crmNotes,
        }),
      });
      showToast("Customer Loyalty & CRM profile saved!", "success");
      await loadAll();
      await open360(profile360.customer.id);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Update failed", "error");
    } finally {
      setSaving360(false);
    }
  };

  const addTestimonial = async (e?: React.FormEvent) => {
    e?.preventDefault();
    try {
      await apiRequest("/api/admin/testimonials", {
        method: "POST",
        body: JSON.stringify({ ...tForm, rating: Number(tForm.rating) || 5 }),
      });
      setTestiDrawer(false);
      setTForm({ authorName: "", designation: "Verified Customer", quote: "", rating: "5", avatar: "/media/testimonials/NgeCj1758183204.jpg" });
      showToast("Testimonial published to homepage!", "success");
      loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed", "error");
    }
  };

  const filteredCustomers = customers.filter((c) => {
    if (tierFilter === "VIP") return c.loyaltyTier === "PLATINUM" || c.loyaltyTier === "GOLD" || c.totalSpent >= 5000;
    if (tierFilter === "SILVER") return c.loyaltyTier === "SILVER";
    if (tierFilter === "BLOCKED") return c.isBlocked;
    return true;
  });

  const avgRating = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : "5.0";
  const totalPoints = customers.reduce((s, c) => s + (c.loyaltyPoints || 0), 0);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Customer 360° CRM, Loyalty & Reviews"
        description="RFM customer segmentation, loyalty wallet ledger, verified product review moderation, and homepage testimonials."
        icon={Users}
        actions={
          tab === "testimonials" ? (
            <Button variant="primary" icon={Plus} onClick={() => setTestiDrawer(true)}>
              Add Testimonial
            </Button>
          ) : undefined
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatCard label="Registered Customers" value={String(customers.length)} icon={Users} />
        <StatCard
          label="VIP High-LTV Members"
          value={String(customers.filter((c) => c.totalSpent >= 5000 || c.loyaltyTier === "GOLD" || c.loyaltyTier === "PLATINUM").length)}
          icon={Award}
          hint="≥ ৳5,000 spend"
        />
        <StatCard label="Active Loyalty Wallet" value={`${totalPoints.toLocaleString()} pts`} icon={Award} hint="Redeemable at POS/Web" />
        <StatCard label="Storefront Rating" value={`★ ${avgRating}`} icon={Star} hint={`${reviews.length} reviews • ${testimonials.length} quotes`} />
      </div>

      <SegmentedControl
        value={tab}
        onChange={setTab}
        options={[
          { value: "customers", label: "RFM CRM & Loyalty", icon: Users, count: customers.length },
          { value: "reviews", label: "Product Reviews", icon: MessageSquare, count: reviews.length },
          { value: "testimonials", label: "Testimonials", icon: Star, count: testimonials.length },
        ]}
      />

      {tab === "customers" && (
        <DataTable
          rows={filteredCustomers}
          rowKey={(c) => c.id}
          loading={loading}
          selectable={false}
          storageKey="crm_customers_v5"
          exportFileName="ghorerbazar-customers"
          onRowClick={(c) => open360(c.id)}
          searchPlaceholder="Search customer name, phone, email… (/)"
          searchFn={(c, q) =>
            c.name.toLowerCase().includes(q) || (c.phone || "").includes(q) || (c.email || "").toLowerCase().includes(q)
          }
          toolbar={
            <SegmentedControl
              size="sm"
              value={tierFilter}
              onChange={setTierFilter}
              options={[
                { value: "ALL", label: "All" },
                { value: "VIP", label: "VIP / Gold+" },
                { value: "SILVER", label: "Silver" },
                { value: "BLOCKED", label: "Blocked" },
              ]}
            />
          }
          columns={[
            { key: "name", header: "Customer", sortValue: (c) => c.name, cell: (c) => <span className="font-bold text-[#222831]">{c.name}</span> },
            {
              key: "contact",
              header: "Contact",
              cell: (c) => (
                <div>
                  <div className="font-mono text-[11px]">{c.phone || "—"}</div>
                  <div className="text-[10.5px] text-gray-400">{c.email || ""}</div>
                </div>
              ),
            },
            { key: "orders", header: "Orders", align: "center", sortValue: (c) => c.orderCount, cell: (c) => <span className="font-extrabold">{c.orderCount}</span> },
            {
              key: "loyalty",
              header: "Loyalty Tier & Wallet",
              sortValue: (c) => c.loyaltyPoints || 0,
              cell: (c) => (
                <div className="flex items-center gap-1.5">
                  <Badge tone={c.loyaltyTier === "GOLD" || c.loyaltyTier === "PLATINUM" ? "amber" : "teal"}>
                    {c.loyaltyTier || "BRONZE"}
                  </Badge>
                  <span className="font-bold text-emerald-700">{c.loyaltyPoints ?? 0} pts</span>
                </div>
              ),
            },
            {
              key: "ltv",
              header: "Lifetime Spend",
              align: "right",
              sortValue: (c) => c.totalSpent,
              cell: (c) => <span className="font-extrabold text-[#f48721]">{formatTaka(c.totalSpent)}</span>,
            },
            {
              key: "actions",
              header: "",
              align: "right",
              cell: (c) => (
                <div className="inline-flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                  <Button variant="dark" size="sm" icon={Eye} onClick={() => open360(c.id)}>
                    360° CRM
                  </Button>
                  <Toggle
                    checked={!c.isBlocked}
                    onChange={async (active) => {
                      await apiRequest(`/api/admin/customers/${c.id}`, {
                        method: "PATCH",
                        body: JSON.stringify({ isBlocked: !active }),
                      });
                      loadAll();
                    }}
                  />
                </div>
              ),
            },
          ]}
        />
      )}

      {tab === "reviews" && (
        <DataTable
          rows={reviews}
          rowKey={(r) => r.id}
          loading={loading}
          searchFn={(r, q) =>
            r.authorName.toLowerCase().includes(q) ||
            r.comment.toLowerCase().includes(q) ||
            (r.product?.name || "").toLowerCase().includes(q)
          }
          bulkActions={(selected, clear) => (
            <>
              <Button
                variant="primary"
                size="sm"
                onClick={async () => {
                  await Promise.all(
                    selected.map((r) =>
                      apiRequest(`/api/admin/reviews/${r.id}`, { method: "PATCH", body: JSON.stringify({ isApproved: true }) })
                    )
                  );
                  clear();
                  loadAll();
                }}
              >
                Approve Selected
              </Button>
            </>
          )}
          columns={[
            { key: "product", header: "Product", sortValue: (r) => r.product?.name || "", cell: (r) => <span className="font-bold">{r.product?.name || `#${r.productId}`}</span> },
            {
              key: "author",
              header: "Reviewer",
              cell: (r) => (
                <div>
                  <div className="font-semibold">{r.authorName}</div>
                  <div className="text-[#f8b400]">{"★".repeat(r.rating)}</div>
                </div>
              ),
            },
            { key: "comment", header: "Review Comment", cell: (r) => <p className="max-w-md text-gray-700">{r.comment}</p> },
            {
              key: "approved",
              header: "Visible",
              align: "center",
              cell: (r) => (
                <Toggle
                  checked={r.isApproved}
                  onChange={async (v) => {
                    await apiRequest(`/api/admin/reviews/${r.id}`, { method: "PATCH", body: JSON.stringify({ isApproved: v }) });
                    loadAll();
                  }}
                />
              ),
            },
            {
              key: "del",
              header: "",
              align: "right",
              cell: (r) => (
                <Button
                  variant="ghost"
                  size="sm"
                  icon={Trash2}
                  onClick={async () => {
                    if (!(await confirm({ title: "Delete product review?", tone: "danger" }))) return;
                    await apiRequest(`/api/admin/reviews/${r.id}`, { method: "DELETE" });
                    loadAll();
                  }}
                />
              ),
            },
          ]}
        />
      )}

      {tab === "testimonials" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white border border-gray-200 rounded-2xl p-4 flex items-start gap-4 text-xs shadow-xs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={resolveImageUrl(t.avatar)} alt="" className="w-12 h-12 rounded-full object-cover border shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="font-extrabold text-sm text-[#222831]">
                  {t.authorName} <span className="text-gray-400 font-normal text-xs">• {t.designation}</span>
                </div>
                <p className="text-gray-600 mt-1 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                icon={Trash2}
                onClick={async () => {
                  if (!(await confirm({ title: `Delete testimonial by ${t.authorName}?`, tone: "danger" }))) return;
                  await apiRequest(`/api/admin/testimonials/${t.id}`, { method: "DELETE" });
                  loadAll();
                }}
              />
            </div>
          ))}
        </div>
      )}

      {/* Customer 360 Drawer */}
      <Drawer
        open={Boolean(profile360)}
        onClose={() => setProfile360(null)}
        width="lg"
        title={profile360 ? profile360.customer.name : "Customer 360"}
        subtitle={
          profile360 ? `${profile360.customer.phone || ""} • ${profile360.metrics.segment}` : undefined
        }
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setProfile360(null)}>
              Close
            </Button>
            <Button variant="primary" disabled={saving360} onClick={handleSave360}>
              {saving360 ? "Saving..." : "Save Loyalty & CRM Notes"}
            </Button>
          </div>
        }
      >
        {profile360 && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="p-3 rounded-xl bg-[#FBF9F5] border">
                <div className="text-[10px] text-gray-500">LTV</div>
                <div className="font-extrabold text-sm text-[#f48721] mt-0.5">{formatTaka(profile360.metrics.totalSpent)}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#FBF9F5] border">
                <div className="text-[10px] text-gray-500">AOV</div>
                <div className="font-extrabold text-sm text-[#222831] mt-0.5">{formatTaka(profile360.metrics.avgOrderValue)}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#FBF9F5] border">
                <div className="text-[10px] text-gray-500">Web / POS</div>
                <div className="font-extrabold text-sm text-indigo-700 mt-0.5">
                  {profile360.metrics.webOrders} / {profile360.metrics.posOrders}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                <div className="text-[10px] text-amber-800">Points</div>
                <div className="font-extrabold text-sm text-amber-900 mt-0.5">{profile360.customer.loyaltyPoints}</div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-gray-50 border space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <Field label="Adjust Loyalty Points (+ / -)">
                  <input type="number" value={pointsDelta} onChange={(e) => setPointsDelta(e.target.value)} className={inputClass} />
                </Field>
                <Field label="Adjustment Reason">
                  <input value={adjustNote} onChange={(e) => setAdjustNote(e.target.value)} placeholder="VIP bonus" className={inputClass} />
                </Field>
              </div>
              <Field label="Internal CRM Account Notes">
                <textarea rows={2} value={crmNotes} onChange={(e) => setCrmNotes(e.target.value)} className={inputClass} />
              </Field>
            </div>

            <div className="space-y-2">
              <div className="font-extrabold text-[#222831]">Order History ({profile360.customer.orders.length})</div>
              {profile360.customer.orders.slice(0, 10).map((o) => (
                <div key={o.id} className="p-2.5 rounded-xl border flex items-center justify-between">
                  <div>
                    <div className="font-mono font-bold">{o.orderNo}</div>
                    <div className="text-[10px] text-gray-400">{new Date(o.createdAt).toLocaleDateString()}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge tone={statusTone(o.status)}>{o.status}</Badge>
                    <span className="font-extrabold text-[#f48721]">{formatTaka(o.totalAmount)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Drawer>

      {/* Add Testimonial Drawer */}
      <Drawer
        open={testiDrawer}
        onClose={() => setTestiDrawer(false)}
        title="Publish Customer Testimonial"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setTestiDrawer(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => addTestimonial()}>
              Publish
            </Button>
          </div>
        }
      >
        <form onSubmit={addTestimonial} className="space-y-3 text-xs">
          <Field label="Customer Name *">
            <input required value={tForm.authorName} onChange={(e) => setTForm((f) => ({ ...f, authorName: e.target.value }))} className={inputClass} />
          </Field>
          <Field label="Designation / City *">
            <input required value={tForm.designation} onChange={(e) => setTForm((f) => ({ ...f, designation: e.target.value }))} className={inputClass} />
          </Field>
          <Field label="Quote (Bangla or English) *">
            <textarea required rows={4} value={tForm.quote} onChange={(e) => setTForm((f) => ({ ...f, quote: e.target.value }))} className={inputClass} />
          </Field>
          <Field label="Avatar URL">
            <input value={tForm.avatar} onChange={(e) => setTForm((f) => ({ ...f, avatar: e.target.value }))} className={inputClass} />
          </Field>
        </form>
      </Drawer>
    </div>
  );
}
