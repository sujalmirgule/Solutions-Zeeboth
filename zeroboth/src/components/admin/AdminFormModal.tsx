"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Loader2, X } from "lucide-react";

export type FieldType = "text" | "textarea" | "select" | "checkbox";

export interface FieldOption {
  label: string;
  value: string;
}

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  options?: FieldOption[];
  required?: boolean;
  placeholder?: string;
  /** Only render this field when another field's value matches. Enables
   * collapsible sub-sections, e.g. an "Add a blog post" checkbox that
   * reveals blog fields underneath it. */
  showIf?: { field: string; equals: unknown };
  /** Renders a heading above this field to visually group a sub-section. */
  sectionTitle?: string;
}

interface Props {
  title: string;
  fields: FieldConfig[];
  initialValues?: Record<string, unknown>;
  onSubmit: (values: Record<string, unknown>) => Promise<string | null>; // returns error message, or null on success
  onClose: () => void;
}

export function AdminFormModal({ title, fields, initialValues, onSubmit, onClose }: Props) {
  const [values, setValues] = useState<Record<string, unknown>>(initialValues ?? {});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  function update(name: string, value: unknown) {
    setValues((v) => ({ ...v, [name]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const err = await onSubmit(values);
    setLoading(false);
    if (err) setError(err);
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/70 px-4 py-8 backdrop-blur-sm sm:items-center"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-xl border border-border bg-bg-surface p-6 shadow-2xl sm:p-8">
        <div className="mb-6 flex items-start justify-between">
          <h2 className="font-display text-lg font-semibold text-ink-primary">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-md p-1 text-ink-muted transition-colors hover:text-ink-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex max-h-[65vh] flex-col gap-4 overflow-y-auto pr-1">
          {fields.map((field) => {
            if (field.showIf && values[field.showIf.field] !== field.showIf.equals) {
              return null;
            }

            return (
              <div key={field.name}>
                {field.sectionTitle && (
                  <div className="mb-3 mt-2 border-t border-border pt-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">
                      {field.sectionTitle}
                    </p>
                  </div>
                )}
                <label className="flex flex-col gap-1.5 text-sm text-ink-secondary">
                  {field.type !== "checkbox" && (
                    <span>
                      {field.label} {field.required && <span className="text-brand-soft">*</span>}
                    </span>
                  )}

                  {field.type === "text" && (
                    <input
                      type="text"
                      required={field.required}
                      value={(values[field.name] as string) ?? ""}
                      onChange={(e) => update(field.name, e.target.value)}
                      placeholder={field.placeholder}
                      className="rounded-md border border-border bg-bg-raised px-3 py-2.5 text-sm text-ink-primary outline-none focus:border-brand"
                    />
                  )}

                  {field.type === "textarea" && (
                    <textarea
                      required={field.required}
                      value={(values[field.name] as string) ?? ""}
                      onChange={(e) => update(field.name, e.target.value)}
                      placeholder={field.placeholder}
                      rows={4}
                      className="rounded-md border border-border bg-bg-raised px-3 py-2.5 text-sm text-ink-primary outline-none focus:border-brand"
                    />
                  )}

                  {field.type === "select" && (
                    <select
                      required={field.required}
                      value={(values[field.name] as string) ?? ""}
                      onChange={(e) => update(field.name, e.target.value)}
                      className="rounded-md border border-border bg-bg-raised px-3 py-2.5 text-sm text-ink-primary outline-none focus:border-brand"
                    >
                      <option value="">Select...</option>
                      {field.options?.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  )}

                  {field.type === "checkbox" && (
                    <span className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={Boolean(values[field.name])}
                        onChange={(e) => update(field.name, e.target.checked)}
                        className="h-4 w-4 rounded border-border bg-bg-raised accent-brand"
                      />
                      {field.label}
                    </span>
                  )}
                </label>
              </div>
            );
          })}

          {error && (
            <p className="rounded-md border border-red-900 bg-red-950/40 px-3 py-2 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 flex items-center justify-center gap-2 rounded-md bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-soft disabled:opacity-70"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? "Saving..." : "Save"}
          </button>
        </form>
      </div>
    </div>
  );
}
