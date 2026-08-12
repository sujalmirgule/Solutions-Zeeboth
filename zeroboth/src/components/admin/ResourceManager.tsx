"use client";

import { useMemo, useState } from "react";
import { Plus, Pencil, Trash2, Search, ChevronLeft, ChevronRight, ArrowUpDown } from "lucide-react";
import { AdminFormModal, type FieldConfig } from "@/components/admin/AdminFormModal";

export interface ColumnConfig<T> {
  key: string;
  label: string;
  render?: (item: T) => React.ReactNode;
}

const PAGE_SIZE = 10;

interface ResourceManagerProps<T extends { id: number }> {
  resourceLabel: string;
  apiPath: string; // e.g. "/api/admin/services"
  columns: ColumnConfig<T>[];
  fields: FieldConfig[];
  initialItems: T[];
  allowCreate?: boolean;
  /** Which item fields to match against the search box. Defaults to all string values on the row. */
  searchKeys?: (keyof T)[];
  /** Optional boolean-field filter, e.g. { key: "published", trueLabel: "Published", falseLabel: "Draft" }. */
  statusFilter?: { key: keyof T; trueLabel: string; falseLabel: string };
  /** Enables a Newest/Oldest sort toggle over the given date-like field (defaults to "createdAt"). */
  sortKey?: keyof T;
}

type StatusFilterValue = "all" | "true" | "false";

export function ResourceManager<T extends { id: number }>({
  resourceLabel,
  apiPath,
  columns,
  fields,
  initialItems,
  allowCreate = true,
  searchKeys,
  statusFilter,
  sortKey,
}: ResourceManagerProps<T>) {
  const [items, setItems] = useState<T[]>(initialItems);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<T | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<StatusFilterValue>("all");
  const [sortDesc, setSortDesc] = useState(true);

  function openCreate() {
    setEditingItem(null);
    setModalOpen(true);
  }

  function openEdit(item: T) {
    setEditingItem(item);
    setModalOpen(true);
  }

  async function handleSubmit(values: Record<string, unknown>): Promise<string | null> {
    const isEdit = Boolean(editingItem);
    const url = isEdit ? `${apiPath}/${editingItem!.id}` : apiPath;
    const method = isEdit ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();

      if (!res.ok) {
        return json.error || "Something went wrong.";
      }

      if (isEdit) {
        setItems((prev) => prev.map((i) => (i.id === editingItem!.id ? json.data : i)));
      } else {
        setItems((prev) => [json.data, ...prev]);
      }

      setModalOpen(false);
      setEditingItem(null);
      return null;
    } catch {
      return "Network error. Please try again.";
    }
  }

  async function handleDelete(id: number) {
    if (!confirm(`Delete this ${resourceLabel.toLowerCase()}? This can't be undone.`)) return;
    setDeletingId(id);
    try {
      const res = await fetch(`${apiPath}/${id}`, { method: "DELETE" });
      if (res.ok) {
        setItems((prev) => prev.filter((i) => i.id !== id));
      }
    } finally {
      setDeletingId(null);
    }
  }

  const filtered = useMemo(() => {
    let result = items;

    if (statusFilter && status !== "all") {
      const want = status === "true";
      result = result.filter((item) => Boolean((item as Record<string, unknown>)[statusFilter.key as string]) === want);
    }

    const q = search.trim().toLowerCase();
    if (q) {
      const keys = searchKeys ?? (Object.keys(items[0] ?? {}) as (keyof T)[]);
      result = result.filter((item) =>
        keys.some((key) => {
          const value = (item as Record<string, unknown>)[key as string];
          return typeof value === "string" && value.toLowerCase().includes(q);
        })
      );
    }

    if (sortKey) {
      result = [...result].sort((a, b) => {
        const av = (a as Record<string, unknown>)[sortKey as string];
        const bv = (b as Record<string, unknown>)[sortKey as string];
        const at = av ? new Date(av as string).getTime() : 0;
        const bt = bv ? new Date(bv as string).getTime() : 0;
        return sortDesc ? bt - at : at - bt;
      });
    }

    return result;
  }, [items, search, searchKeys, statusFilter, status, sortKey, sortDesc]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink-primary">{resourceLabel}</h1>
          <p className="mt-1 text-sm text-ink-secondary">{filtered.length} of {items.length} total</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={`Search ${resourceLabel.toLowerCase()}...`}
              className="w-56 rounded-md border border-border bg-bg-raised py-2 pl-9 pr-3 text-sm text-ink-primary outline-none placeholder:text-ink-muted focus:border-brand"
            />
          </div>
          {allowCreate && (
            <button
              onClick={openCreate}
              className="flex items-center gap-1.5 rounded-md bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-soft"
            >
              <Plus className="h-4 w-4" /> New
            </button>
          )}
        </div>
      </div>

      {(statusFilter || sortKey) && (
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {statusFilter && (
            <>
              {(
                [
                  { value: "all", label: "All" },
                  { value: "true", label: statusFilter.trueLabel },
                  { value: "false", label: statusFilter.falseLabel },
                ] as { value: StatusFilterValue; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    setStatus(opt.value);
                    setPage(1);
                  }}
                  className={
                    status === opt.value
                      ? "rounded-full border border-brand bg-brand/10 px-3 py-1.5 text-xs text-ink-primary"
                      : "rounded-full border border-border px-3 py-1.5 text-xs text-ink-secondary hover:text-ink-primary"
                  }
                >
                  {opt.label}
                </button>
              ))}
            </>
          )}
          {sortKey && (
            <button
              onClick={() => setSortDesc((v) => !v)}
              className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs text-ink-secondary hover:text-ink-primary"
            >
              <ArrowUpDown className="h-3 w-3" />
              {sortDesc ? "Newest first" : "Oldest first"}
            </button>
          )}
        </div>
      )}

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-bg-surface">
              {columns.map((col) => (
                <th key={col.key} className="px-4 py-3 font-medium text-ink-secondary">
                  {col.label}
                </th>
              ))}
              <th className="px-4 py-3 text-right font-medium text-ink-secondary">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {pageItems.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="px-4 py-8 text-center text-ink-muted">
                  No {resourceLabel.toLowerCase()} found.
                </td>
              </tr>
            )}
            {pageItems.map((item) => (
              <tr key={item.id} className="bg-bg transition-colors hover:bg-bg-raised">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3 text-ink-primary">
                    {col.render ? col.render(item) : String((item as Record<string, unknown>)[col.key] ?? "")}
                  </td>
                ))}
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => openEdit(item)}
                      aria-label={`Edit ${resourceLabel}`}
                      className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-bg-surface hover:text-ink-primary"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      disabled={deletingId === item.id}
                      aria-label={`Delete ${resourceLabel}`}
                      className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-red-950/40 hover:text-red-400 disabled:opacity-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-end gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage <= 1}
            aria-label="Previous page"
            className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-bg-raised hover:text-ink-primary disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-xs text-ink-muted">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage >= totalPages}
            aria-label="Next page"
            className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-bg-raised hover:text-ink-primary disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {modalOpen && (
        <AdminFormModal
          title={editingItem ? `Edit ${resourceLabel.slice(0, -1) || resourceLabel}` : `New ${resourceLabel.slice(0, -1) || resourceLabel}`}
          fields={fields}
          initialValues={editingItem ? (editingItem as unknown as Record<string, unknown>) : {}}
          onSubmit={handleSubmit}
          onClose={() => {
            setModalOpen(false);
            setEditingItem(null);
          }}
        />
      )}
    </div>
  );
}
