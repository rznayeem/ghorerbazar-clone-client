"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Award, Edit, LayoutGrid, List, Plus, Trash2, Upload } from "lucide-react";
import { apiRequest, resolveImageUrl, uploadAdminImage } from "@/lib/api";
import type { Brand } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import {
  Badge,
  Button,
  DataTable,
  Drawer,
  Field,
  PageHeader,
  SegmentedControl,
  Toggle,
  inputClass,
  useConfirm,
} from "@/components/admin/ui";

export default function AdminBrandsPage() {
  const { showToast, refreshBootstrap } = useStore();
  const confirm = useConfirm();

  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"grid" | "table">("grid");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: "",
    slug: "",
    logo: "",
    description: "",
    isFeatured: true,
    sortOrder: "0",
    isActive: true,
  });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiRequest<{ success: boolean; brands: Brand[] }>("/api/admin/brands");
      setBrands(res.brands || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const quickToggle = async (b: Brand, patch: Partial<Brand>) => {
    setBrands((prev) => prev.map((x) => (x.id === b.id ? { ...x, ...patch } : x)));
    try {
      await apiRequest(`/api/admin/brands/${b.id}`, { method: "PUT", body: JSON.stringify({ ...b, ...patch }) });
      refreshBootstrap();
    } catch {
      load();
    }
  };

  const openAdd = () => {
    setEditingId(null);
    setForm({ name: "", slug: "", logo: "", description: "", isFeatured: true, sortOrder: "0", isActive: true });
    setDrawerOpen(true);
  };

  const openEdit = (b: Brand) => {
    setEditingId(b.id);
    setForm({
      name: b.name,
      slug: b.slug,
      logo: b.logo || "",
      description: b.description || "",
      isFeatured: b.isFeatured,
      sortOrder: String(b.sortOrder || 0),
      isActive: b.isActive,
    });
    setDrawerOpen(true);
  };

  const handleSave = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name: form.name.trim(),
        slug: form.slug.trim() || form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        logo: form.logo.trim() || null,
        description: form.description.trim() || null,
        isFeatured: form.isFeatured,
        sortOrder: Number(form.sortOrder) || 0,
        isActive: form.isActive,
      };
      if (editingId) {
        await apiRequest(`/api/admin/brands/${editingId}`, { method: "PUT", body: JSON.stringify(payload) });
        showToast("Brand updated", "success");
      } else {
        await apiRequest("/api/admin/brands", { method: "POST", body: JSON.stringify(payload) });
        showToast("Brand created", "success");
      }
      setDrawerOpen(false);
      await load();
      refreshBootstrap();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to save brand", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (b: Brand) => {
    if (
      !(await confirm({
        title: `Delete brand "${b.name}"?`,
        description: "Products assigned to this brand will remain in the catalog without a brand badge.",
        confirmText: "Delete Brand",
        tone: "danger",
      }))
    ) {
      return;
    }
    await apiRequest(`/api/admin/brands/${b.id}`, { method: "DELETE" });
    showToast("Brand deleted", "info");
    await load();
    refreshBootstrap();
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="House & Partner Brands"
        description="Manage Adi Swad flagship & heritage sub-collections (Raw Honey, Heritage Pantry, Royal Dates, Organic) and partner showcases."
        icon={Award}
        actions={
          <>
            <SegmentedControl
              value={view}
              onChange={setView}
              options={[
                { value: "grid", label: "Brand Cards", icon: LayoutGrid },
                { value: "table", label: "Data Table", icon: List },
              ]}
            />
            <Button variant="primary" icon={Plus} onClick={openAdd}>
              Add Brand
            </Button>
          </>
        }
      />

      {view === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {brands.map((b) => (
            <div
              key={b.id}
              className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col justify-between gap-4 shadow-xs hover:border-[#ff9149] transition"
            >
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolveImageUrl(b.logo)}
                  alt={b.name}
                  className="w-14 h-14 rounded-xl object-contain border p-1.5 bg-[#FDF6EE]"
                />
                <div className="min-w-0">
                  <div className="font-extrabold text-sm text-[#1e1e1e] truncate">{b.name}</div>
                  <div className="text-[11px] font-mono text-gray-400">/brand/{b.slug}</div>
                  <div className="mt-1">
                    <Badge tone="orange">{b._count?.products ?? 0} SKUs</Badge>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <Toggle
                  checked={b.isFeatured}
                  onChange={(v) => quickToggle(b, { isFeatured: v })}
                  label="Homepage"
                />
                <div className="flex items-center gap-1">
                  <Button variant="secondary" size="sm" icon={Edit} onClick={() => openEdit(b)} />
                  <Button variant="ghost" size="sm" icon={Trash2} onClick={() => handleDelete(b)} />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <DataTable
          rows={brands}
          rowKey={(b) => b.id}
          loading={loading}
          selectable={false}
          searchFn={(b, q) => b.name.toLowerCase().includes(q) || b.slug.toLowerCase().includes(q)}
          columns={[
            {
              key: "name",
              header: "Brand",
              sortValue: (b) => b.name,
              cell: (b) => (
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={resolveImageUrl(b.logo)} alt="" className="w-9 h-9 rounded-lg object-contain border bg-[#FDF6EE] p-1" />
                  <div>
                    <div className="font-bold text-[#1e1e1e]">{b.name}</div>
                    <div className="text-[10.5px] font-mono text-gray-400">/brand/{b.slug}</div>
                  </div>
                </div>
              ),
            },
            {
              key: "products",
              header: "SKUs",
              align: "center",
              sortValue: (b) => b._count?.products ?? 0,
              cell: (b) => <span className="font-extrabold">{b._count?.products ?? 0}</span>,
            },
            {
              key: "featured",
              header: "Featured",
              align: "center",
              cell: (b) => <Toggle checked={b.isFeatured} onChange={(v) => quickToggle(b, { isFeatured: v })} />,
            },
            {
              key: "active",
              header: "Active",
              align: "center",
              cell: (b) => <Toggle checked={b.isActive} onChange={(v) => quickToggle(b, { isActive: v })} />,
            },
            {
              key: "actions",
              header: "",
              align: "right",
              cell: (b) => (
                <div className="inline-flex gap-1">
                  <Button variant="secondary" size="sm" icon={Edit} onClick={() => openEdit(b)}>
                    Edit
                  </Button>
                  <Button variant="ghost" size="sm" icon={Trash2} onClick={() => handleDelete(b)} />
                </div>
              ),
            },
          ]}
        />
      )}

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={editingId ? "Edit Brand" : "New Brand"}
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setDrawerOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" disabled={saving} onClick={() => handleSave()}>
              {saving ? "Saving..." : "Save Brand"}
            </Button>
          </div>
        }
      >
        <form onSubmit={handleSave} className="space-y-3.5 text-xs">
          <Field label="Brand Name *">
            <input
              required
              value={form.name}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  name: e.target.value,
                  slug: editingId ? f.slug : e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
                }))
              }
              className={inputClass}
            />
          </Field>
          <Field label="Brand Slug *">
            <input
              required
              value={form.slug}
              onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
              className={`${inputClass} font-mono`}
            />
          </Field>
          <Field label="Brand Logo">
            <div className="flex gap-2">
              <input value={form.logo} onChange={(e) => setForm((f) => ({ ...f, logo: e.target.value }))} className={inputClass} />
              <label className="px-3 py-2 rounded-lg bg-[#1e1e1e] text-white font-bold cursor-pointer inline-flex items-center gap-1 shrink-0">
                <Upload className="w-3.5 h-3.5" /> Upload
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const url = await uploadAdminImage(file, "brands");
                    setForm((f) => ({ ...f, logo: url }));
                  }}
                />
              </label>
            </div>
          </Field>
          <Field label="Brand Story / Description">
            <textarea rows={3} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} className={inputClass} />
          </Field>
          <div className="flex gap-6 pt-2 border-t">
            <Toggle checked={form.isFeatured} onChange={(v) => setForm((f) => ({ ...f, isFeatured: v }))} label="Featured on Homepage" />
            <Toggle checked={form.isActive} onChange={(v) => setForm((f) => ({ ...f, isActive: v }))} label="Active" />
          </div>
        </form>
      </Drawer>
    </div>
  );
}
