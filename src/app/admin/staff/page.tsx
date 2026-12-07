"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Lock, Plus, RefreshCw, ShieldAlert, ShieldCheck, Sparkles, UserCog } from "lucide-react";
import { apiRequest } from "@/lib/api";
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
} from "@/components/admin/ui";

interface StaffMember {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  role: "ADMIN" | "STAFF";
  staffTitle?: string | null;
  permissions: string[];
  isBlocked: boolean;
  createdAt?: string;
}

interface AuditLogEntry {
  id: number;
  actorId?: number | null;
  actorName?: string | null;
  actorRole?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  summary: string;
  before?: unknown;
  after?: unknown;
  ipAddress?: string | null;
  createdAt: string;
}

const ENTITY_FILTERS = ["ALL", "Order", "Product", "DesignFrame", "ReturnRequest", "PurchaseOrder", "StoreSetting", "User"];

const ROLE_PRESETS: { label: string; title: string; perms: string[] }[] = [
  {
    label: "Order & Courier Agent",
    title: "Senior Order & Dispatch Agent",
    perms: ["analytics:read", "orders:read", "orders:write", "orders:edit", "courier:book", "returns:manage"],
  },
  {
    label: "Warehouse & Procurement",
    title: "Inventory & Procurement Manager",
    perms: ["analytics:read", "products:write", "inventory:write", "categories:write"],
  },
  {
    label: "Flagship POS Cashier",
    title: "Outlet POS Cashier",
    perms: ["analytics:read", "pos:operate", "orders:read", "customers:write"],
  },
  {
    label: "Growth & Merchandising",
    title: "Growth & Visual Studio Lead",
    perms: ["analytics:read", "products:write", "marketing:write", "cms:write", "settings:write"],
  },
];

export default function AdminStaffPage() {
  const { showToast } = useStore();
  const [tab, setTab] = useState<"staff" | "audit">("staff");
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [allPermissions, setAllPermissions] = useState<string[]>([]);
  const [logs, setLogs] = useState<AuditLogEntry[]>([]);
  const [entityFilter, setEntityFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);

  const [createOpen, setCreateOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null);
  const [selectedLog, setSelectedLog] = useState<AuditLogEntry | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "STAFF" as "STAFF" | "ADMIN",
    staffTitle: "",
    permissions: ["orders:read", "orders:write"] as string[],
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [staffRes, logsRes] = await Promise.all([
        apiRequest<{ success: boolean; staff: StaffMember[]; allPermissions: string[] }>("/api/admin/staff"),
        apiRequest<{ success: boolean; logs: AuditLogEntry[] }>(
          `/api/admin/audit-logs${entityFilter !== "ALL" ? `?entityType=${encodeURIComponent(entityFilter)}` : ""}`
        ),
      ]);
      setStaff(staffRes.staff || []);
      setAllPermissions(staffRes.allPermissions || []);
      setLogs(logsRes.logs || []);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to load RBAC staff & audit logs", "error");
    } finally {
      setLoading(false);
    }
  }, [entityFilter, showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const togglePerm = (list: string[], perm: string) =>
    list.includes(perm) ? list.filter((p) => p !== perm) : [...list, perm];

  const handleCreate = async (e?: React.FormEvent) => {
    e?.preventDefault();
    try {
      await apiRequest("/api/admin/staff", {
        method: "POST",
        body: JSON.stringify(form),
      });
      showToast("Staff account created with RBAC permissions", "success");
      setCreateOpen(false);
      setForm({
        name: "",
        email: "",
        phone: "",
        password: "",
        role: "STAFF",
        staffTitle: "",
        permissions: ["orders:read", "orders:write"],
      });
      loadData();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to create staff user", "error");
    }
  };

  const handleSaveEdit = async () => {
    if (!editingStaff) return;
    try {
      await apiRequest(`/api/admin/staff/${editingStaff.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          role: editingStaff.role,
          staffTitle: editingStaff.staffTitle,
          permissions: editingStaff.permissions,
          isBlocked: editingStaff.isBlocked,
        }),
      });
      showToast(`RBAC policy updated for ${editingStaff.email}`, "success");
      setEditingStaff(null);
      loadData();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to update permissions", "error");
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="RBAC Staff Access & Immutable Audit Trail"
        description="Enforce least-privilege operational roles across 16 permission scopes and inspect every administrative mutation."
        icon={ShieldCheck}
        actions={
          <>
            <Button variant="secondary" icon={RefreshCw} onClick={loadData}>
              Refresh
            </Button>
            <Button variant="primary" icon={Plus} onClick={() => setCreateOpen(true)}>
              Add Staff Account
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatCard label="Staff & Admins" value={String(staff.length)} icon={UserCog} />
        <StatCard label="Permission Scopes" value={String(allPermissions.length || 16)} icon={Lock} hint="Route-level RBAC guards" />
        <StatCard label="Audit Trail Entries" value={String(logs.length)} icon={ShieldCheck} hint="Immutable event log" />
        <StatCard label="Suspended Accounts" value={String(staff.filter((s) => s.isBlocked).length)} icon={ShieldAlert} />
      </div>

      <SegmentedControl
        value={tab}
        onChange={setTab}
        options={[
          { value: "staff", label: "Staff & Permissions", icon: UserCog, count: staff.length },
          { value: "audit", label: "Immutable Audit Log", icon: Lock, count: logs.length },
        ]}
      />

      {tab === "staff" ? (
        <DataTable
          rows={staff}
          rowKey={(m) => m.id}
          loading={loading}
          selectable={false}
          searchFn={(m, q) =>
            m.name.toLowerCase().includes(q) || m.email.toLowerCase().includes(q) || (m.staffTitle || "").toLowerCase().includes(q)
          }
          columns={[
            {
              key: "name",
              header: "Staff Member",
              sortValue: (m) => m.name,
              cell: (m) => (
                <div>
                  <div className="font-bold text-[#222831] flex items-center gap-1.5">
                    {m.name}
                    <Badge tone={m.role === "ADMIN" ? "dark" : "orange"}>{m.role}</Badge>
                  </div>
                  <div className="text-[11px] text-gray-500">
                    {m.staffTitle || "Operations"} • {m.email}
                  </div>
                </div>
              ),
            },
            {
              key: "perms",
              header: "Granted Scopes",
              cell: (m) => (
                <div className="flex flex-wrap gap-1 max-w-xl">
                  {(m.permissions || []).includes("*") ? (
                    <Badge tone="green">SUPERADMIN (*)</Badge>
                  ) : (
                    (m.permissions || []).map((p) => (
                      <Badge key={p} tone="gray" className="font-mono">
                        {p}
                      </Badge>
                    ))
                  )}
                </div>
              ),
            },
            {
              key: "active",
              header: "Access Active",
              align: "center",
              cell: (m) => (
                <Toggle
                  checked={!m.isBlocked}
                  onChange={async (active) => {
                    await apiRequest(`/api/admin/staff/${m.id}`, {
                      method: "PATCH",
                      body: JSON.stringify({ isBlocked: !active }),
                    });
                    loadData();
                  }}
                />
              ),
            },
            {
              key: "edit",
              header: "",
              align: "right",
              cell: (m) => (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setEditingStaff({ ...m, permissions: [...(m.permissions || [])] })}
                >
                  Configure RBAC
                </Button>
              ),
            },
          ]}
        />
      ) : (
        <DataTable
          rows={logs}
          rowKey={(l) => l.id}
          loading={loading}
          selectable={false}
          storageKey="audit_logs_v5"
          exportFileName="audit-logs"
          onRowClick={(l) => setSelectedLog(l)}
          searchPlaceholder="Search actor, action, entity, summary… (/)"
          searchFn={(l, q) =>
            (l.actorName || "").toLowerCase().includes(q) ||
            l.action.toLowerCase().includes(q) ||
            l.summary.toLowerCase().includes(q) ||
            (l.entityId || "").toLowerCase().includes(q)
          }
          toolbar={
            <SegmentedControl
              size="sm"
              value={entityFilter}
              onChange={setEntityFilter}
              options={ENTITY_FILTERS.map((e) => ({ value: e, label: e }))}
            />
          }
          columns={[
            {
              key: "time",
              header: "Timestamp",
              sortValue: (l) => l.createdAt,
              cell: (l) => <span className="text-[11px] text-gray-500">{new Date(l.createdAt).toLocaleString()}</span>,
            },
            {
              key: "actor",
              header: "Actor",
              sortValue: (l) => l.actorName || "",
              cell: (l) => (
                <div>
                  <div className="font-bold text-[#222831]">{l.actorName || "System"}</div>
                  <div className="text-[10px] text-gray-400">{l.actorRole || ""}</div>
                </div>
              ),
            },
            {
              key: "action",
              header: "Action",
              sortValue: (l) => l.action,
              cell: (l) => <Badge tone="orange" className="font-mono">{l.action}</Badge>,
            },
            {
              key: "entity",
              header: "Entity",
              cell: (l) => (
                <span className="font-mono text-[11px] text-gray-600">
                  {l.entityType}
                  {l.entityId ? ` #${l.entityId}` : ""}
                </span>
              ),
            },
            { key: "summary", header: "Summary", cell: (l) => <span className="text-gray-700">{l.summary}</span> },
          ]}
        />
      )}

      {/* Create Staff Drawer */}
      <Drawer
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        width="lg"
        title="Provision RBAC Staff Account"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => handleCreate()}>
              Create Staff Account
            </Button>
          </div>
        }
      >
        <form onSubmit={handleCreate} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Full Name *">
              <input required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className={inputClass} />
            </Field>
            <Field label="Job Title">
              <input value={form.staffTitle} onChange={(e) => setForm((f) => ({ ...f, staffTitle: e.target.value }))} placeholder="Dispatch Lead" className={inputClass} />
            </Field>
            <Field label="Work Email *">
              <input type="email" required value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className={inputClass} />
            </Field>
            <Field label="Initial Password *">
              <input type="password" required minLength={6} value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} className={inputClass} />
            </Field>
            <Field label="Phone">
              <input value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} className={inputClass} />
            </Field>
            <Field label="Role Tier">
              <select value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value as "STAFF" | "ADMIN" }))} className={inputClass}>
                <option value="STAFF">STAFF (Granular RBAC)</option>
                <option value="ADMIN">ADMIN (Full Super Access)</option>
              </select>
            </Field>
          </div>

          {form.role === "STAFF" && (
            <div className="space-y-3 pt-2 border-t">
              <div className="text-[10.5px] font-extrabold uppercase text-gray-400 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#f48721]" /> 1-Click Role Templates
              </div>
              <div className="grid grid-cols-2 gap-2">
                {ROLE_PRESETS.map((pr) => (
                  <button
                    key={pr.label}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, staffTitle: pr.title, permissions: pr.perms }))}
                    className="p-2 rounded-xl border hover:border-[#f48721] text-left"
                  >
                    <div className="font-bold text-[#222831]">{pr.label}</div>
                    <div className="text-[10px] text-gray-400">{pr.perms.length} scopes</div>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {allPermissions.map((perm) => (
                  <label key={perm} className="inline-flex items-center gap-2 p-2 rounded-lg border cursor-pointer">
                    <input
                      type="checkbox"
                      className="accent-[#f48721]"
                      checked={form.permissions.includes(perm)}
                      onChange={() => setForm((f) => ({ ...f, permissions: togglePerm(f.permissions, perm) }))}
                    />
                    <span className="font-mono text-[10.5px] font-semibold">{perm}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </form>
      </Drawer>

      {/* Edit Staff RBAC Drawer */}
      <Drawer
        open={Boolean(editingStaff)}
        onClose={() => setEditingStaff(null)}
        width="lg"
        title={editingStaff ? `Configure RBAC — ${editingStaff.name}` : "Edit Staff"}
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setEditingStaff(null)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSaveEdit}>
              Save Permissions
            </Button>
          </div>
        }
      >
        {editingStaff && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <Field label="Role Tier">
                <select
                  value={editingStaff.role}
                  onChange={(e) => setEditingStaff((s) => (s ? { ...s, role: e.target.value as "STAFF" | "ADMIN" } : null))}
                  className={inputClass}
                >
                  <option value="STAFF">STAFF</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </Field>
              <Field label="Job Title">
                <input
                  value={editingStaff.staffTitle || ""}
                  onChange={(e) => setEditingStaff((s) => (s ? { ...s, staffTitle: e.target.value } : null))}
                  className={inputClass}
                />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {ROLE_PRESETS.map((pr) => (
                <button
                  key={pr.label}
                  type="button"
                  onClick={() =>
                    setEditingStaff((s) => (s ? { ...s, staffTitle: pr.title, permissions: pr.perms } : null))
                  }
                  className="p-2 rounded-xl border hover:border-[#f48721] text-left"
                >
                  <div className="font-bold">{pr.label}</div>
                  <div className="text-[10px] text-gray-400">Apply {pr.perms.length} scopes</div>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 border-t">
              {allPermissions.map((perm) => (
                <label key={perm} className="inline-flex items-center gap-2 p-2 rounded-lg border cursor-pointer">
                  <input
                    type="checkbox"
                    className="accent-[#f48721]"
                    checked={editingStaff.permissions.includes(perm) || editingStaff.permissions.includes("*")}
                    onChange={() =>
                      setEditingStaff((s) =>
                        s
                          ? {
                              ...s,
                              permissions: togglePerm(
                                s.permissions.filter((p) => p !== "*"),
                                perm
                              ),
                            }
                          : null
                      )
                    }
                  />
                  <span className="font-mono text-[10.5px] font-semibold">{perm}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </Drawer>

      {/* Audit Log Payload Inspector Drawer */}
      <Drawer
        open={Boolean(selectedLog)}
        onClose={() => setSelectedLog(null)}
        title={selectedLog ? `${selectedLog.action} • ${selectedLog.entityType}` : "Audit Event"}
        subtitle={selectedLog ? new Date(selectedLog.createdAt).toLocaleString() : undefined}
      >
        {selectedLog && (
          <div className="space-y-4 text-xs">
            <div className="p-3.5 rounded-xl bg-[#FBF9F5] border space-y-1">
              <div className="font-extrabold text-[#222831]">{selectedLog.summary}</div>
              <div className="text-gray-500">
                Actor: <strong>{selectedLog.actorName || "System"}</strong> ({selectedLog.actorRole || "—"}) • IP:{" "}
                {selectedLog.ipAddress || "local"}
              </div>
            </div>
            {selectedLog.before !== undefined && selectedLog.before !== null && (
              <div>
                <div className="font-bold text-gray-500 mb-1">Before Snapshot</div>
                <pre className="p-3 rounded-xl bg-gray-900 text-gray-100 text-[11px] overflow-x-auto">
                  {JSON.stringify(selectedLog.before, null, 2)}
                </pre>
              </div>
            )}
            {selectedLog.after !== undefined && selectedLog.after !== null && (
              <div>
                <div className="font-bold text-gray-500 mb-1">After Snapshot</div>
                <pre className="p-3 rounded-xl bg-gray-900 text-emerald-300 text-[11px] overflow-x-auto">
                  {JSON.stringify(selectedLog.after, null, 2)}
                </pre>
              </div>
            )}
          </div>
        )}
      </Drawer>
    </div>
  );
}
