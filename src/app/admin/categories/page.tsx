"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Edit, FolderTree, List, Plus, Sparkles, Trash2, Upload } from "lucide-react";
import { apiRequest, resolveImageUrl, uploadAdminImage } from "@/lib/api";
import type { Category } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import {
  Badge,
  Button,
  Card,
  DataTable,
  Drawer,
  Field,
  PageHeader,
  SegmentedControl,
  StatCard,
  Toggle,
  inputClass,
  useConfirm,
} from "@/components/admin/ui";

export default function AdminCategoriesPage() {
  const { showToast, refreshBootstrap } = useStore();
  const confirm = useConfirm();

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"table" | "tree">("table");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: "",
    slug: "",
    parentId: 0,
    image: "",
    isFeatured: false,
    showInNav: true,
    showInFooter: false,
    sortOrder: "0",
    isActive: true,
  });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiRequest<{ success: boolean; categories: Category[] }>("/api/admin/categories");
      setCategories(res.categories || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const parents = useMemo(() => categories.filter((c) => !c.parentId), [categories]);

  const quickToggle = async (c: Category, patch: Partial<Category>) => {
    setCategories((prev) => prev.map((x) => (x.id === c.id ? { ...x, ...patch } : x)));
    try {
      await apiRequest(`/api/admin/categories/${c.id}`, {
        method: "PUT",
        body: JSON.stringify({ ...c, ...patch }),
      });
      refreshBootstrap();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Update failed", "error");
      load();
    }
  };

  const openAdd = (parentId = 0) => {
    setEditingId(null);
    setForm({
      name: "",
      slug: "",
      parentId,
      image: "",
      isFeatured: false,
      showInNav: parentId === 0,
      showInFooter: false,
      sortOrder: String(categories.length + 1),
      isActive: true,
    });
    setDrawerOpen(true);
  };

  const openEdit = (c: Category) => {
    setEditingId(c.id);
    setForm({
      name: c.name,
      slug: c.slug,
      parentId: c.parentId || 0,
      image: c.image || "",
      isFeatured: c.isFeatured,
      showInNav: c.showInNav,
      showInFooter: c.showInFooter,
      sortOrder: String(c.sortOrder || 0),
      isActive: c.isActive,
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
        parentId: form.parentId ? Number(form.parentId) : null,
        image: form.image.trim() || null,
        isFeatured: form.isFeatured,
        showInNav: form.showInNav,
        showInFooter: form.showInFooter,
        sortOrder: Number(form.sortOrder) || 0,
        isActive: form.isActive,
      };
      if (editingId) {
        await apiRequest(`/api/admin/categories/${editingId}`, { method: "PUT", body: JSON.stringify(payload) });
        showToast("Category updated", "success");
      } else {
        await apiRequest("/api/admin/categories", { method: "POST", body: JSON.stringify(payload) });
        showToast("Category created", "success");
      }
      setDrawerOpen(false);
      await load();
      refreshBootstrap();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to save", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (c: Category) => {
    if (
      !(await confirm({
        title: `Delete category "${c.name}"?`,
        description: "Categories containing active products cannot be removed until products are reassigned.",
        confirmText: "Delete Category",
        tone: "danger",
      }))
    ) {
      return;
    }
    try {
      await apiRequest(`/api/admin/categories/${c.id}`, { method: "DELETE" });
      showToast("Category deleted", "info");
      await load();
      refreshBootstrap();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Cannot delete category with linked products", "error");
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Taxonomy & Category Navigation"
        description="Controls the dark storefront header bar, homepage Featured Categories carousel, and collection URL hierarchy."
        icon={FolderTree}
        actions={
          <>
            <SegmentedControl
              value={view}
              onChange={setView}
              options={[
                { value: "table", label: "Data Table", icon: List },
                { value: "tree", label: "Hierarchy Tree", icon: FolderTree },
              ]}
            />
            <Button variant="primary" icon={Plus} onClick={() => openAdd(0)}>
              Add Category
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatCard label="Total Categories" value={String(categories.length)} icon={FolderTree} />
        <StatCard label="Top-Level Departments" value={String(parents.length)} icon={FolderTree} />
        <StatCard label="Shown in Top Nav" value={String(categories.filter((c) => c.showInNav).length)} icon={Sparkles} />
        <StatCard label="Featured on Homepage" value={String(categories.filter((c) => c.isFeatured).length)} icon={Sparkles} />
      </div>

      {view === "table" ? (
        <DataTable
          rows={categories}
          rowKey={(c) => c.id}
          loading={loading}
          selectable={false}
          storageKey="categories_v5"
          exportFileName="ghorerbazar-categories"
          searchPlaceholder="Search category or slug… (/)"
          searchFn={(c, q) => c.name.toLowerCase().includes(q) || c.slug.toLowerCase().includes(q)}
          columns={[
            {
              key: "name",
              header: "Category",
              hideable: false,
              sortValue: (c) => c.name,
              cell: (c) => (
                <div className="flex items-center gap-3">
                  {c.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={resolveImageUrl(c.image)}
                      alt=""
                      className="w-9 h-9 rounded-xl object-contain bg-[#FFF2EA] p-1 border shrink-0"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center font-bold text-gray-500">
                      {c.name[0]}
                    </div>
                  )}
                  <div>
                    <div className="font-bold text-[#222831]">{c.parentId ? `↳ ${c.name}` : c.name}</div>
                    <div className="text-[10.5px] font-mono text-gray-400">/collections/{c.slug}</div>
                  </div>
                </div>
              ),
            },
            {
              key: "parent",
              header: "Hierarchy",
              sortValue: (c) => c.parent?.name || "",
              cell: (c) =>
                c.parent ? <Badge tone="gray">Child of {c.parent.name}</Badge> : <Badge tone="dark">Top-Level</Badge>,
            },
            {
              key: "products",
              header: "SKUs",
              align: "center",
              sortValue: (c) => c._count?.products ?? 0,
              cell: (c) => <span className="font-extrabold">{c._count?.products ?? 0}</span>,
            },
            {
              key: "nav",
              header: "Top Nav",
              align: "center",
              cell: (c) => <Toggle checked={c.showInNav} onChange={(v) => quickToggle(c, { showInNav: v })} />,
            },
            {
              key: "featured",
              header: "Featured Strip",
              align: "center",
              cell: (c) => <Toggle checked={c.isFeatured} onChange={(v) => quickToggle(c, { isFeatured: v })} />,
            },
            {
              key: "sort",
              header: "Order",
              align: "center",
              sortValue: (c) => c.sortOrder,
              cell: (c) => <span className="font-mono text-gray-500">{c.sortOrder}</span>,
            },
            {
              key: "actions",
              header: "",
              align: "right",
              hideable: false,
              cell: (c) => (
                <div className="inline-flex items-center gap-1">
                  <Button variant="secondary" size="sm" icon={Edit} onClick={() => openEdit(c)}>
                    Edit
                  </Button>
                  <Button variant="ghost" size="sm" icon={Trash2} onClick={() => handleDelete(c)} />
                </div>
              ),
            },
          ]}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {parents.map((p) => {
            const kids = categories.filter((c) => c.parentId === p.id);
            return (
              <Card
                key={p.id}
                title={
                  <span className="inline-flex items-center gap-2">
                    {p.name}
                    <Badge tone="orange">{p._count?.products ?? 0} SKUs</Badge>
                  </span>
                }
                description={`/collections/${p.slug}`}
                actions={
                  <>
                    <Button variant="secondary" size="sm" icon={Plus} onClick={() => openAdd(p.id)}>
                      Subcategory
                    </Button>
                    <Button variant="ghost" size="sm" icon={Edit} onClick={() => openEdit(p)} />
                  </>
                }
              >
                {kids.length === 0 ? (
                  <div className="text-xs text-gray-400">No subcategories under {p.name}.</div>
                ) : (
                  <div className="space-y-1.5">
                    {kids.map((k) => (
                      <div key={k.id} className="flex items-center justify-between p-2 rounded-xl bg-gray-50 text-xs">
                        <div>
                          <span className="font-bold text-[#222831]">↳ {k.name}</span>
                          <span className="text-gray-400 font-mono ml-2">({k._count?.products ?? 0} SKUs)</span>
                        </div>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm" icon={Edit} onClick={() => openEdit(k)} />
                          <Button variant="ghost" size="sm" icon={Trash2} onClick={() => handleDelete(k)} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={editingId ? "Edit Category" : "New Storefront Category"}
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setDrawerOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" disabled={saving} onClick={() => handleSave()}>
              {saving ? "Saving..." : "Save Category"}
            </Button>
          </div>
        }
      >
        <form onSubmit={handleSave} className="space-y-3.5 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Category Name *">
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
            <Field label="URL Slug *">
              <input
                required
                value={form.slug}
                onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                className={`${inputClass} font-mono`}
              />
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Parent Category">
              <select
                value={form.parentId}
                onChange={(e) => setForm((f) => ({ ...f, parentId: Number(e.target.value) }))}
                className={inputClass}
              >
                <option value={0}>None (Top-Level Department)</option>
                {parents
                  .filter((p) => p.id !== editingId)
                  .map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
              </select>
            </Field>
            <Field label="Display Sort Order">
              <input
                type="number"
                value={form.sortOrder}
                onChange={(e) => setForm((f) => ({ ...f, sortOrder: e.target.value }))}
                className={inputClass}
              />
            </Field>
          </div>
          <Field label="Category Icon / Thumbnail">
            <div className="flex gap-2">
              <input
                value={form.image}
                onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                className={inputClass}
              />
              <label className="px-3 py-2 rounded-lg bg-[#041f1e] text-white font-bold cursor-pointer inline-flex items-center gap-1 shrink-0">
                <Upload className="w-3.5 h-3.5" /> Upload
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const url = await uploadAdminImage(file, "categories");
                    setForm((f) => ({ ...f, image: url }));
                  }}
                />
              </label>
            </div>
          </Field>
          <div className="grid grid-cols-2 gap-3 pt-2 border-t">
            <Toggle checked={form.showInNav} onChange={(v) => setForm((f) => ({ ...f, showInNav: v }))} label="Show in Dark Top Nav" />
            <Toggle checked={form.isFeatured} onChange={(v) => setForm((f) => ({ ...f, isFeatured: v }))} label="Featured Carousel" />
            <Toggle checked={form.showInFooter} onChange={(v) => setForm((f) => ({ ...f, showInFooter: v }))} label="Footer Directory" />
            <Toggle checked={form.isActive} onChange={(v) => setForm((f) => ({ ...f, isActive: v }))} label="Active" />
          </div>
        </form>
      </Drawer>
    </div>
  );
}
