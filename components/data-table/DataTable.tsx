"use client";

import React, { useEffect, useMemo, useState } from "react";
import type {
  DataTableProps,
  DataTableStatusValue,
  SortDirection,
} from "./types";
import "./data-table.css";

function isStatusValue(val: unknown): val is DataTableStatusValue {
  return (
    typeof val === "object" &&
    val !== null &&
    "label" in val &&
    "tone" in val &&
    typeof (val as DataTableStatusValue).label === "string"
  );
}

/**
 * DataTable — dashboard table with 5 rules baked in:
 * 1. No vertical grid (thin horizontal row dividers only)
 * 2. Numbers right-aligned with tabular-nums
 * 3. Status pill = color + dot + one word
 * 4. Row actions hidden behind one ⋯ menu
 * 5. Quiet header (small, gray, uppercase)
 */
export function DataTable<T extends Record<string, unknown>>({
  caption,
  columns,
  rows,
  rowKey,
  actions = [],
  selectable = false,
  selectedKeys,
  onSelectionChange,
  sort: controlledSort,
  onSortChange,
  loading = false,
  skeletonRowCount = 5,
  emptyTitle = "No records yet",
  emptyDescription = "Add your first item to see it appear in this table.",
  emptyCtaLabel,
  onEmptyCta,
  stickyHeader = true,
  paginationMode = "pages",
  pageSize = 6,
  className = "",
}: DataTableProps<T>) {
  const [internalSort, setInternalSort] = useState<{
    key: string;
    direction: SortDirection;
  } | null>(null);
  const [internalSelected, setInternalSelected] = useState<string[]>([]);
  const [openMenuKey, setOpenMenuKey] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [loadedCount, setLoadedCount] = useState(pageSize);

  const activeSort = controlledSort !== undefined ? controlledSort : internalSort;
  const activeSelected = selectedKeys ?? internalSelected;

  useEffect(() => {
    if (!openMenuKey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenuKey(null);
    };
    const onClick = () => setOpenMenuKey(null);
    window.addEventListener("keydown", onKey);
    window.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("click", onClick);
    };
  }, [openMenuKey]);

  const sortedRows = useMemo(() => {
    if (!activeSort) return rows;
    const col = columns.find((c) => c.key === activeSort.key);
    if (!col) return rows;
    const copy = [...rows];
    copy.sort((a, b) => {
      const av = col.sortValue ? col.sortValue(a) : a[col.key];
      const bv = col.sortValue ? col.sortValue(b) : b[col.key];
      const aNorm = isStatusValue(av) ? av.label : (av ?? "");
      const bNorm = isStatusValue(bv) ? bv.label : (bv ?? "");
      let cmp = 0;
      if (typeof aNorm === "number" && typeof bNorm === "number") {
        cmp = aNorm - bNorm;
      } else {
        cmp = String(aNorm).localeCompare(String(bNorm), undefined, {
          numeric: true,
        });
      }
      return activeSort.direction === "asc" ? cmp : -cmp;
    });
    return copy;
  }, [rows, columns, activeSort]);

  const totalPages = Math.max(1, Math.ceil(sortedRows.length / pageSize));
  const safePage = Math.min(page, totalPages);

  const visibleRows = useMemo(() => {
    if (paginationMode === "pages") {
      const start = (safePage - 1) * pageSize;
      return sortedRows.slice(start, start + pageSize);
    }
    if (paginationMode === "infinite") {
      return sortedRows.slice(0, loadedCount);
    }
    return sortedRows;
  }, [sortedRows, paginationMode, safePage, pageSize, loadedCount]);

  const toggleSort = (key: string) => {
    const nextDir: SortDirection =
      activeSort?.key === key && activeSort.direction === "asc" ? "desc" : "asc";
    const next = { key, direction: nextDir };
    if (controlledSort === undefined) setInternalSort(next);
    onSortChange?.(next);
    setPage(1);
  };

  const setSelected = (next: string[]) => {
    if (!selectedKeys) setInternalSelected(next);
    onSelectionChange?.(next);
  };

  const allVisibleKeys = visibleRows.map(rowKey);
  const allVisibleSelected =
    allVisibleKeys.length > 0 &&
    allVisibleKeys.every((k) => activeSelected.includes(k));

  const toggleAllVisible = () => {
    if (allVisibleSelected) {
      setSelected(activeSelected.filter((k) => !allVisibleKeys.includes(k)));
    } else {
      setSelected(Array.from(new Set([...activeSelected, ...allVisibleKeys])));
    }
  };

  const toggleRow = (key: string) => {
    if (activeSelected.includes(key)) {
      setSelected(activeSelected.filter((k) => k !== key));
    } else {
      setSelected([...activeSelected, key]);
    }
  };

  if (!loading && rows.length === 0) {
    return (
      <div className={`gk-dt-scope ${className}`}>
        <div className="gk-dt-empty" role="status">
          <h3>{emptyTitle}</h3>
          <p>{emptyDescription}</p>
          {emptyCtaLabel && onEmptyCta ? (
            <button
              type="button"
              className="gk-dt-btn gk-dt-btn-primary"
              onClick={onEmptyCta}
            >
              {emptyCtaLabel}
            </button>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className={`gk-dt-scope ${className}`}>
      <div className={`gk-dt-scroll ${stickyHeader ? "gk-dt-sticky" : ""}`}>
        <table className="gk-dt-table">
          <caption className="gk-dt-sr-only">{caption}</caption>
          <thead>
            <tr>
              {selectable ? (
                <th className="gk-dt-check-cell" scope="col">
                  <input
                    type="checkbox"
                    aria-label="Select all visible rows"
                    checked={allVisibleSelected}
                    onChange={toggleAllVisible}
                  />
                </th>
              ) : null}
              {columns.map((col) => {
                const isNum = col.type === "number" || col.align === "right";
                const isSorted = activeSort?.key === col.key;
                const ariaSort = isSorted
                  ? activeSort.direction === "asc"
                    ? "ascending"
                    : "descending"
                  : col.sortable
                    ? "none"
                    : undefined;
                return (
                  <th
                    key={col.key}
                    scope="col"
                    aria-sort={ariaSort}
                    style={col.width ? { width: col.width } : undefined}
                    className={isNum ? "gk-dt-num" : undefined}
                  >
                    {col.sortable ? (
                      <button
                        type="button"
                        className="gk-dt-sort-btn"
                        onClick={() => toggleSort(col.key)}
                      >
                        <span>{col.header}</span>
                        <span aria-hidden="true">
                          {isSorted
                            ? activeSort.direction === "asc"
                              ? "↑"
                              : "↓"
                            : "↕"}
                        </span>
                      </button>
                    ) : (
                      col.header
                    )}
                  </th>
                );
              })}
              {actions.length > 0 ? (
                <th className="gk-dt-actions-cell" scope="col">
                  <span className="gk-dt-sr-only">Actions</span>
                </th>
              ) : null}
            </tr>
          </thead>

          <tbody>
            {loading
              ? Array.from({ length: skeletonRowCount }).map((_, idx) => (
                  <tr key={`skel-${idx}`} aria-hidden="true">
                    {selectable ? (
                      <td className="gk-dt-check-cell">
                        <span className="gk-dt-skel" style={{ width: 16 }} />
                      </td>
                    ) : null}
                    {columns.map((col) => (
                      <td key={col.key} data-label={col.header}>
                        <span
                          className="gk-dt-skel"
                          style={{ width: col.type === "number" ? "55%" : "78%", marginLeft: col.type === "number" ? "auto" : undefined }}
                        />
                      </td>
                    ))}
                    {actions.length > 0 ? (
                      <td className="gk-dt-actions-cell">
                        <span className="gk-dt-skel" style={{ width: 20, marginLeft: "auto" }} />
                      </td>
                    ) : null}
                  </tr>
                ))
              : visibleRows.map((row) => {
                  const id = rowKey(row);
                  const selected = activeSelected.includes(id);
                  const menuOpen = openMenuKey === id;
                  return (
                    <tr key={id} className={selected ? "is-selected" : undefined}>
                      {selectable ? (
                        <td className="gk-dt-check-cell" data-label="Select">
                          <input
                            type="checkbox"
                            aria-label={`Select row ${id}`}
                            checked={selected}
                            onChange={() => toggleRow(id)}
                          />
                        </td>
                      ) : null}
                      {columns.map((col) => {
                        const raw = row[col.key];
                        const isNum = col.type === "number" || col.align === "right";
                        const cell = col.format ? (
                          col.format(raw, row)
                        ) : col.type === "status" && isStatusValue(raw) ? (
                          <span className={`gk-dt-pill tone-${raw.tone}`}>
                            <span className="gk-dt-pill-dot" aria-hidden="true" />
                            <span>{raw.label}</span>
                          </span>
                        ) : (
                          String(raw ?? "—")
                        );
                        return (
                          <td
                            key={col.key}
                            data-label={col.header}
                            className={isNum ? "gk-dt-num" : undefined}
                          >
                            {cell}
                          </td>
                        );
                      })}
                      {actions.length > 0 ? (
                        <td className="gk-dt-actions-cell" data-label="Actions">
                          <button
                            type="button"
                            className="gk-dt-more-btn"
                            aria-label={`Row actions for ${id}`}
                            aria-haspopup="menu"
                            aria-expanded={menuOpen}
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenMenuKey(menuOpen ? null : id);
                            }}
                          >
                            ⋯
                          </button>
                          {menuOpen ? (
                            <div
                              className="gk-dt-menu"
                              role="menu"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {actions.map((act) => (
                                <button
                                  key={act.id}
                                  type="button"
                                  role="menuitem"
                                  className={act.destructive ? "is-destructive" : undefined}
                                  onClick={() => {
                                    setOpenMenuKey(null);
                                    act.onSelect(row);
                                  }}
                                >
                                  {act.label}
                                </button>
                              ))}
                            </div>
                          ) : null}
                        </td>
                      ) : null}
                    </tr>
                  );
                })}
          </tbody>
        </table>
      </div>

      {!loading && paginationMode !== "none" ? (
        <div className="gk-dt-footer">
          <span>
            {activeSelected.length > 0
              ? `${activeSelected.length} selected · `
              : ""}
            Showing {visibleRows.length} of {sortedRows.length}
          </span>

          {paginationMode === "pages" && totalPages > 1 ? (
            <div className="gk-dt-pager">
              <button
                type="button"
                className="gk-dt-btn"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </button>
              <span>
                Page {safePage} of {totalPages}
              </span>
              <button
                type="button"
                className="gk-dt-btn"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Next
              </button>
            </div>
          ) : null}

          {paginationMode === "infinite" && loadedCount < sortedRows.length ? (
            <button
              type="button"
              className="gk-dt-btn"
              onClick={() => setLoadedCount((c) => c + pageSize)}
            >
              Load more
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
