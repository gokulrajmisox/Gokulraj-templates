/**
 * Gokulraj Templates — Module 10: DataTable
 * Shared TypeScript interfaces. Zero runtime dependencies.
 */

import type { ReactNode } from "react";

export type SortDirection = "asc" | "desc";

export type StatusTone = "positive" | "warning" | "danger" | "neutral" | "info";

export interface DataTableStatusValue {
  label: string;
  tone: StatusTone;
}

export interface DataTableColumn<T extends Record<string, unknown>> {
  key: keyof T & string;
  header: string;
  /** Numbers are automatically right-aligned with tabular-nums */
  type?: "text" | "number" | "status";
  align?: "left" | "right";
  sortable?: boolean;
  /** Consistent formatter applied to every row in this column */
  format?: (value: T[keyof T], row: T) => ReactNode;
  sortValue?: (row: T) => string | number;
  width?: string;
}

export interface DataTableRowAction<T> {
  id: string;
  label: string;
  destructive?: boolean;
  onSelect: (row: T) => void;
}

export interface DataTableProps<T extends Record<string, unknown>> {
  caption: string;
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  actions?: DataTableRowAction<T>[];
  selectable?: boolean;
  selectedKeys?: string[];
  onSelectionChange?: (keys: string[]) => void;
  sort?: { key: string; direction: SortDirection } | null;
  onSortChange?: (next: { key: string; direction: SortDirection }) => void;
  loading?: boolean;
  skeletonRowCount?: number;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyCtaLabel?: string;
  onEmptyCta?: () => void;
  stickyHeader?: boolean;
  paginationMode?: "pages" | "infinite" | "none";
  pageSize?: number;
  className?: string;
}
