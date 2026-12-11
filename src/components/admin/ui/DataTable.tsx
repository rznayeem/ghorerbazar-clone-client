"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Columns3,
  Download,
  Rows3,
  Search,
  X,
} from "lucide-react";
import { EmptyState, Skeleton } from "./primitives";

export interface Column<T> {
  key: string;
  header: string;
  cell: (row: T) => React.ReactNode;
  /** Enables header sorting when provided. */
  sortValue?: (row: T) => string | number | null | undefined;
  /** Value used for CSV export (falls back to sortValue). */
  exportValue?: (row: T) => string | number | null | undefined;
  align?: "left" | "right" | "center";
  width?: string;
  /** Set false to keep the column always visible. Default true. */
  hideable?: boolean;
  defaultHidden?: boolean;
}

export interface DataTableProps<T> {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string | number;
  loading?: boolean;
  searchPlaceholder?: string;
  /** Client-side global search predicate. Omit to hide the search box. */
  searchFn?: (row: T, query: string) => boolean;
  /** Filters rendered next to the search input. */
  toolbar?: React.ReactNode;
  /** Buttons rendered on the right side of the toolbar. */
  actions?: React.ReactNode;
  /** Rendered in the sticky bulk-action bar when at least one row is selected. */
  bulkActions?: (selected: T[], clearSelection: () => void) => React.ReactNode;
  onRowClick?: (row: T) => void;
  rowClassName?: (row: T) => string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: React.ReactNode;
  initialPageSize?: number;
  pageSizeOptions?: number[];
  exportFileName?: string;
  /** Persists column visibility and density to localStorage. */
  storageKey?: string;
  initialSort?: { key: string; dir: "asc" | "desc" };
  selectable?: boolean;
}

function csvCell(v: unknown): string {
  const s = v === null || v === undefined ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function DataTable<T>({
  rows,
  columns,
  rowKey,
  loading = false,
  searchPlaceholder = "Search…",
  searchFn,
  toolbar,
  actions,
  bulkActions,
  onRowClick,
  rowClassName,
  emptyTitle = "No records found",
  emptyDescription = "Try adjusting your search or filters.",
  emptyAction,
  initialPageSize = 25,
  pageSizeOptions = [10, 25, 50, 100],
  exportFileName,
  storageKey,
  initialSort,
  selectable = true,
}: DataTableProps<T>) {
  const searchRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<{ key: string; dir: "asc" | "desc" } | null>(initialSort || null);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [selected, setSelected] = useState<Set<string | number>>(new Set());
  const [colMenu, setColMenu] = useState(false);
  const [hidden, setHidden] = useState<Set<string>>(
    () => new Set(columns.filter((c) => c.defaultHidden).map((c) => c.key))
  );
  const [dense, setDense] = useState(false);

  // Restore persisted view preferences
  useEffect(() => {
    if (!storageKey) return;
    try {
      const raw = localStorage.getItem(`adiswad_dt_${storageKey}`) || localStorage.getItem(`gb_dt_${storageKey}`);
      if (raw) {
        const saved = JSON.parse(raw) as { hidden?: string[]; dense?: boolean; pageSize?: number };
        if (saved.hidden) setHidden(new Set(saved.hidden));
        if (typeof saved.dense === "boolean") setDense(saved.dense);
        if (saved.pageSize) setPageSize(saved.pageSize);
      }
    } catch {}
  }, [storageKey]);

  useEffect(() => {
    if (!storageKey) return;
    try {
      localStorage.setItem(`adiswad_dt_${storageKey}`, JSON.stringify({ hidden: [...hidden], dense, pageSize }));
    } catch {}
  }, [storageKey, hidden, dense, pageSize]);

  // "/" focuses search
  useEffect(() => {
    if (!searchFn) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.key === "/" && t && t.tagName !== "INPUT" && t.tagName !== "TEXTAREA" && !t.isContentEditable) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchFn]);

  useEffect(() => setPage(0), [query, pageSize, rows.length]);

  // Drop selections that no longer exist
  useEffect(() => {
    setSelected((prev) => {
      if (!prev.size) return prev;
      const keys = new Set(rows.map(rowKey));
      const next = new Set([...prev].filter((k) => keys.has(k)));
      return next.size === prev.size ? prev : next;
    });
  }, [rows, rowKey]);

  const visibleCols = columns.filter((c) => !hidden.has(c.key));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || !searchFn) return rows;
    return rows.filter((r) => searchFn(r, q));
  }, [rows, query, searchFn]);

  const sorted = useMemo(() => {
    if (!sort) return filtered;
    const col = columns.find((c) => c.key === sort.key);
    if (!col?.sortValue) return filtered;
    const dir = sort.dir === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const va = col.sortValue!(a);
      const vb = col.sortValue!(b);
      if (va === vb) return 0;
      if (va === null || va === undefined) return 1;
      if (vb === null || vb === undefined) return -1;
      if (typeof va === "number" && typeof vb === "number") return (va - vb) * dir;
      return String(va).localeCompare(String(vb), undefined, { numeric: true }) * dir;
    });
  }, [filtered, sort, columns]);

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const safePage = Math.min(page, pageCount - 1);
  const pageRows = sorted.slice(safePage * pageSize, safePage * pageSize + pageSize);
  const pageKeys = pageRows.map(rowKey);
  const allPageSelected = pageKeys.length > 0 && pageKeys.every((k) => selected.has(k));
  const selectedRows = rows.filter((r) => selected.has(rowKey(r)));

  const toggleSort = (key: string) => {
    setSort((cur) => {
      if (!cur || cur.key !== key) return { key, dir: "desc" };
      if (cur.dir === "desc") return { key, dir: "asc" };
      return null;
    });
  };

  const toggleRow = (k: string | number) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });

  const togglePage = () =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (allPageSelected) pageKeys.forEach((k) => next.delete(k));
      else pageKeys.forEach((k) => next.add(k));
      return next;
    });

  const exportCsv = () => {
    const cols = visibleCols.filter((c) => c.exportValue || c.sortValue);
    const source = selectedRows.length ? selectedRows : sorted;
    const lines = [
      cols.map((c) => csvCell(c.header)).join(","),
      ...source.map((r) => cols.map((c) => csvCell((c.exportValue || c.sortValue)!(r))).join(",")),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${exportFileName || "export"}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const cellPad = dense ? "px-3 py-1.5" : "px-3 py-2.5";

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-xs overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 border-b border-gray-100">
        <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0">
          {searchFn && (
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-8 pr-8 py-1.5 border border-gray-200 rounded-lg text-xs bg-gray-50 focus:bg-white focus:outline-none focus:border-[#ff9149]"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : (
                <kbd className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] font-mono text-gray-400 border rounded px-1">
                  /
                </kbd>
              )}
            </div>
          )}
          {toolbar}
        </div>
        <div className="flex items-center gap-1.5">
          {actions}
          <button
            type="button"
            title={dense ? "Comfortable rows" : "Compact rows"}
            onClick={() => setDense((d) => !d)}
            className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:text-[#1e1e1e]"
          >
            <Rows3 className="w-3.5 h-3.5" />
          </button>
          <div className="relative">
            <button
              type="button"
              title="Columns"
              onClick={() => setColMenu((v) => !v)}
              className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:text-[#1e1e1e]"
            >
              <Columns3 className="w-3.5 h-3.5" />
            </button>
            {colMenu && (
              <>
                <div className="fixed inset-0 z-20" onClick={() => setColMenu(false)} />
                <div className="absolute right-0 top-full mt-1 z-30 w-52 bg-white border border-gray-200 rounded-xl shadow-xl p-1.5">
                  <div className="px-2 py-1 text-[10px] font-bold uppercase text-gray-400">Visible columns</div>
                  {columns
                    .filter((c) => c.hideable !== false)
                    .map((c) => (
                      <label
                        key={c.key}
                        className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-gray-50 text-xs font-semibold cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          className="accent-[#ff9149]"
                          checked={!hidden.has(c.key)}
                          onChange={() =>
                            setHidden((prev) => {
                              const next = new Set(prev);
                              if (next.has(c.key)) next.delete(c.key);
                              else next.add(c.key);
                              return next;
                            })
                          }
                        />
                        {c.header}
                      </label>
                    ))}
                </div>
              </>
            )}
          </div>
          {exportFileName && (
            <button
              type="button"
              title={selectedRows.length ? `Export ${selectedRows.length} selected` : "Export CSV"}
              onClick={exportCsv}
              className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:text-[#1e1e1e]"
            >
              <Download className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Bulk action bar */}
      {selectable && selected.size > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-[#1e1e1e] text-white text-xs">
          <div className="flex items-center gap-3">
            <span className="font-extrabold">{selected.size} selected</span>
            {allPageSelected && sorted.length > pageRows.length && selected.size < sorted.length && (
              <button
                type="button"
                className="underline text-[#f9b37a] font-bold"
                onClick={() => setSelected(new Set(sorted.map(rowKey)))}
              >
                Select all {sorted.length}
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {bulkActions?.(selectedRows, () => setSelected(new Set()))}
            <button
              type="button"
              onClick={() => setSelected(new Set())}
              className="px-2 py-1 rounded-md hover:bg-white/10 font-bold"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-gray-50/80 text-gray-500 border-b border-gray-100 sticky top-0">
            <tr>
              {selectable && (
                <th className="w-9 px-3 py-2.5">
                  <input type="checkbox" className="accent-[#ff9149]" checked={allPageSelected} onChange={togglePage} />
                </th>
              )}
              {visibleCols.map((c) => {
                const active = sort?.key === c.key;
                return (
                  <th
                    key={c.key}
                    style={{ width: c.width }}
                    className={`px-3 py-2.5 text-[10.5px] font-bold uppercase tracking-wide whitespace-nowrap ${
                      c.align === "right" ? "text-right" : c.align === "center" ? "text-center" : ""
                    }`}
                  >
                    {c.sortValue ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(c.key)}
                        className={`inline-flex items-center gap-1 hover:text-[#1e1e1e] ${active ? "text-[#1e1e1e]" : ""}`}
                      >
                        {c.header}
                        {active ? (
                          sort!.dir === "asc" ? (
                            <ArrowUp className="w-3 h-3 text-[#ff9149]" />
                          ) : (
                            <ArrowDown className="w-3 h-3 text-[#ff9149]" />
                          )
                        ) : (
                          <ArrowUpDown className="w-3 h-3 opacity-40" />
                        )}
                      </button>
                    ) : (
                      c.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <tr key={i}>
                  {selectable && <td className={cellPad} />}
                  {visibleCols.map((c) => (
                    <td key={c.key} className={cellPad}>
                      <Skeleton className="h-4 w-full max-w-[160px]" />
                    </td>
                  ))}
                </tr>
              ))
            ) : pageRows.length === 0 ? (
              <tr>
                <td colSpan={visibleCols.length + (selectable ? 1 : 0)}>
                  <EmptyState title={emptyTitle} description={emptyDescription} action={emptyAction} />
                </td>
              </tr>
            ) : (
              pageRows.map((r) => {
                const k = rowKey(r);
                const isSel = selected.has(k);
                return (
                  <tr
                    key={k}
                    onClick={onRowClick ? () => onRowClick(r) : undefined}
                    className={`${isSel ? "bg-orange-50/60" : "hover:bg-gray-50/80"} ${
                      onRowClick ? "cursor-pointer" : ""
                    } ${rowClassName?.(r) || ""}`}
                  >
                    {selectable && (
                      <td className={cellPad} onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          className="accent-[#ff9149]"
                          checked={isSel}
                          onChange={() => toggleRow(k)}
                        />
                      </td>
                    )}
                    {visibleCols.map((c) => (
                      <td
                        key={c.key}
                        className={`${cellPad} align-middle ${
                          c.align === "right" ? "text-right" : c.align === "center" ? "text-center" : ""
                        }`}
                      >
                        {c.cell(r)}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-t border-gray-100 text-[11px] text-gray-500">
        <div>
          {sorted.length === 0
            ? "0 results"
            : `${safePage * pageSize + 1}–${Math.min(sorted.length, (safePage + 1) * pageSize)} of ${sorted.length}`}
          {query && rows.length !== sorted.length ? ` (filtered from ${rows.length})` : ""}
        </div>
        <div className="flex items-center gap-2">
          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            className="border border-gray-200 rounded-md px-1.5 py-1 bg-white font-semibold"
          >
            {pageSizeOptions.map((n) => (
              <option key={n} value={n}>
                {n} / page
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={safePage === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="p-1 rounded-md border border-gray-200 disabled:opacity-40"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <span className="font-bold text-[#1e1e1e]">
            {safePage + 1} / {pageCount}
          </span>
          <button
            type="button"
            disabled={safePage >= pageCount - 1}
            onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
            className="p-1 rounded-md border border-gray-200 disabled:opacity-40"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
