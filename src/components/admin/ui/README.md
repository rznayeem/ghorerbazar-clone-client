# GhorerBazar Admin UI Kit

Import everything from `@/components/admin/ui`. All components are client components, Tailwind-styled with the
GhorerBazar design tokens (primary `#f48721`, secondary/dark `#041f1e`, title `#222831`, canvas `#FBF9F5`).

## Layout & primitives (`primitives.tsx`)
- `PageHeader({ title, description?, icon?, actions?, meta? })` — every admin page should start with this.
- `Card({ title?, description?, actions?, children, bodyClassName? })` — white rounded-2xl panel.
- `StatCard({ label, value, delta?, deltaLabel?, invertDelta?, icon?, spark?: number[], hint?, onClick? })` — KPI tile with
  period-over-period delta arrow and sparkline. Use `invertDelta` for cost metrics where down is good.
- `Badge({ tone, dot?, children })` tones: gray|orange|green|red|amber|blue|indigo|teal|purple|dark.
- `statusTone(status)` — canonical status→tone mapping (orders, RMAs, POs, leads…). Always use it for status badges.
- `Button({ variant: primary|secondary|dark|danger|ghost, size: sm|md, icon?, ...buttonProps })`.
- `SegmentedControl({ value, onChange, options: [{ value, label, icon?, count? }] })` — tabs / view switchers.
- `EmptyState({ title, description?, icon?, action? })`, `Skeleton({ className })`.
- `Field({ label, hint?, children })`, `inputClass` (string for inputs/selects/textarea), `Toggle({ checked, onChange, label? })`.

## Data (`DataTable.tsx`)
`DataTable<T>` — sortable, searchable (`/` hotkey), paginated, selectable table with sticky bulk-action bar,
column visibility menu, density toggle and CSV export (exports selected rows if any).
```tsx
<DataTable
  rows={orders}
  rowKey={(o) => o.id}
  loading={loading}
  storageKey="orders"              // persists hidden columns / density / page size
  exportFileName="orders"
  searchFn={(o, q) => o.orderNo.toLowerCase().includes(q)}
  toolbar={<select …/>}             // extra filters left
  actions={<Button …/>}             // buttons right
  bulkActions={(selected, clear) => <Button onClick={…}>Mark shipped</Button>}
  onRowClick={(o) => setOpen(o)}
  columns={[
    { key: "no", header: "Order", cell: (o) => o.orderNo, sortValue: (o) => o.orderNo, hideable: false },
    { key: "total", header: "Total", align: "right", cell: (o) => formatTaka(o.totalAmount), sortValue: (o) => o.totalAmount },
  ]}
/>
```

## Overlays (`overlays.tsx`)
- `Drawer({ open, onClose, title, subtitle?, width: md|lg|xl|2xl, footer?, headerExtra?, children })` — right slide-over.
  Use for record detail / edit flows instead of centered modals.
- `Modal({ open, onClose, title, size: sm|md|lg|xl, footer?, children })`.
- `useConfirm()` → `await confirm({ title, description?, confirmText?, tone: "danger"|"primary" })` returns boolean.
  **Never use `window.confirm` / `alert`.** The provider is mounted in `app/admin/layout.tsx`.

## Charts (`charts.tsx`) — dependency-free SVG with hover tooltips
- `AreaChart({ data: [{ label, ...numbers }], series: [{ key, label, color }], height?, formatValue? })`
- `ColumnChart({ data, valueKey, color?, height?, formatValue? })`
- `DonutChart({ segments: [{ label, value, color }], centerLabel?, centerValue?, formatValue? })`
- `BarList({ items: [{ label, value, sub? }], color?, formatValue? })`
- `Heatmap({ matrix: number[7][24] })`, `Sparkline({ values, color? })`

## Date ranges (`DateRangePicker.tsx`)
- `DateRangePicker({ value, onChange })`, `rangeFromPreset("30d")`, `inRange(isoString, range)`, `toYmd(date)`.

## UX conventions
- Page = `PageHeader` → KPI `StatCard` strip (where meaningful) → filters/`SegmentedControl` → `DataTable`/Cards.
- Detail and edit flows open in a `Drawer`. Destructive actions go through `useConfirm`.
- Show `Skeleton`/`loading` while fetching, `EmptyState` when empty, toast (`useStore().showToast`) on success/error.
- Use `formatTaka` from `@/lib/api` for money, `apiRequest` for API calls.
