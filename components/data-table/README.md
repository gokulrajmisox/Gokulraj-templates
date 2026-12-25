# DataTable (Module 10)

A dashboard table component with the 5 clarity rules baked into its layout and CSS. Original MIT implementation with zero runtime dependencies.

Live interactive preview: [previews/data-table.html](../../previews/data-table.html)

## The 5 Baked-In Rules

1. **No vertical grid** — thin horizontal row dividers only.
2. **Right-aligned numbers** — consistent formatter + `tabular-nums` so digits line up vertically.
3. **Status pills** — color + dot + single word (`Paid`, `Pending`, `Refunded`).
4. **Hidden row actions** — tucked behind a single `⋯` menu (keyboard Esc closes, `44px` hit target).
5. **Quiet header** — small, gray, uppercase column headers.

## Additional Capabilities

- Sortable columns with `aria-sort` (`ascending` / `descending` / `none`)
- Sticky header inside bounded scroll viewport
- Empty state with optional primary CTA
- Loading skeleton rows
- Row selection (select-all visible + individual)
- Pagination (`pages`, `infinite`, or `none`)
- Responsive card-collapse under `640px`
- `prefers-reduced-motion` support

## Usage

```tsx
import { DataTable, type DataTableColumn } from "./components/data-table";

const columns: DataTableColumn<Order>[] = [
  { key: "id", header: "Order", sortable: true },
  { key: "customer", header: "Customer", sortable: true },
  { key: "status", header: "Status", type: "status", sortable: true },
  {
    key: "total",
    header: "Total",
    type: "number",
    sortable: true,
    format: (v) => `₹${Number(v).toLocaleString("en-IN")}`,
  },
];

<DataTable caption="Recent orders" columns={columns} rows={orders} rowKey={(r) => r.id} />;
```
