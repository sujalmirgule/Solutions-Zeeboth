"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { X, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { submitConsultationRequest } from "@/lib/api";
import type { ConsultationRequest } from "@/types";

const serviceOptions = [
  "Website Development",
  "Software Development",
  "Mobile Application",
  "SaaS Development",
  "AI & Automation",
  "Cloud",
  "Cybersecurity",
  "Digital Marketing",
  "Other",
];

type Status = "idle" | "loading" | "success" | "error";

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  projectDescription: string;
  estimatedBudget: string;
  preferredContactMethod: "Email" | "Phone" | "WhatsApp";
  agreedToContact: boolean;
}

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  projectDescription: "",
  estimatedBudget: "",
  preferredContactMethod: "Email",
  agreedToContact: false,
};

export function ConsultationModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setStatus("idle");
      setErrors({});
    }
  }, [open]);

  if (!open) return null;

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Full name is required.";
    if (!form.email.trim()) {
      next.email = "Work email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      next.email = "Enter a valid email address.";
    }
    if (!form.service) next.service = "Select what you need help with.";
    if (!form.projectDescription.trim() || form.projectDescription.trim().length < 10) {
      next.projectDescription = "Please describe your project in a bit more detail.";
    }
    if (!form.agreedToContact) next.agreedToContact = "Please confirm you agree to be contacted.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    const payload: ConsultationRequest = { ...form };

    try {
      const res = await submitConsultationRequest(payload);
      if (res.success) {
        setStatus("success");
        setStatusMessage(res.message);
        setForm(initialState);
      } else {
        setStatus("error");
        setStatusMessage(res.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setStatusMessage("We couldn't send your request. Please try again.");
    }
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/70 px-4 py-8 backdrop-blur-sm sm:items-center"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="consultation-title"
        className="w-full max-w-lg rounded-xl border border-border bg-bg-surface p-6 shadow-2xl sm:p-8"
      >
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h2 id="consultation-title" className="font-display text-xl font-semibold text-ink-primary">
              Request a consultation
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Tell us about your project and we&apos;ll follow up shortly.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-md p-1 text-ink-muted transition-colors hover:text-ink-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {status === "success" ? (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <CheckCircle2 className="h-10 w-10 text-emerald-400" />
            <p className="text-sm text-ink-secondary">{statusMessage}</p>
            <button
              onClick={onClose}
              className="mt-3 rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-soft"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <Field label="Full Name" required error={errors.name}>
              <input
                type="text"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                className={inputClass(!!errors.name)}
                autoComplete="name"
              />
            </Field>

            <Field label="Work Email" required error={errors.email}>
              <input
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                className={inputClass(!!errors.email)}
                autoComplete="email"
              />
            </Field>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Phone Number">
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className={inputClass(false)}
                  autoComplete="tel"
                />
              </Field>
              <Field label="Company Name">
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => update("company", e.target.value)}
                  className={inputClass(false)}
                  autoComplete="organization"
                />
              </Field>
            </div>

            <Field label="What do you need help with?" required error={errors.service}>
              <select
                value={form.service}
                onChange={(e) => update("service", e.target.value)}
                className={inputClass(!!errors.service)}
              >
                <option value="">Select an option</option>
                {serviceOptions.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Project Description" required error={errors.projectDescription}>
              <textarea
                value={form.projectDescription}
                onChange={(e) => update("projectDescription", e.target.value)}
                rows={4}
                className={inputClass(!!errors.projectDescription)}
              />
            </Field>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Estimated Budget">
                <input
                  type="text"
                  value={form.estimatedBudget}
                  onChange={(e) => update("estimatedBudget", e.target.value)}
                  className={inputClass(false)}
                  placeholder="Optional"
                />
              </Field>
              <Field label="Preferred Contact Method">
                <select
                  value={form.preferredContactMethod}
                  onChange={(e) =>
                    update("preferredContactMethod", e.target.value as FormState["preferredContactMethod"])
                  }
                  className={inputClass(false)}
                >
                  <option value="Email">Email</option>
                  <option value="Phone">Phone</option>
                  <option value="WhatsApp">WhatsApp</option>
                </select>
              </Field>
            </div>

            <label className="flex items-start gap-2.5 text-sm text-ink-secondary">
              <input
                type="checkbox"
                checked={form.agreedToContact}
                onChange={(e) => update("agreedToContact", e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-border bg-bg-raised accent-brand"
              />
              I agree to be contacted regarding my inquiry.
            </label>
            {errors.agreedToContact && (
              <p className="-mt-2 text-xs text-red-400">{errors.agreedToContact}</p>
            )}

            {status === "error" && (
              <div className="flex items-center gap-2 rounded-md border border-red-900 bg-red-950/40 px-3 py-2 text-sm text-red-400">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {statusMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="mt-2 flex items-center justify-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-soft disabled:opacity-70"
            >
              {status === "loading" && <Loader2 className="h-4 w-4 animate-spin" />}
              {status === "loading" ? "Sending..." : "Request Consultation"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm text-ink-secondary">
      <span>
        {label} {required && <span className="text-brand-soft">*</span>}
      </span>
      {children}
      {error && <span className="text-xs text-red-400">{error}</span>}
    </label>
  );
}

function inputClass(hasError: boolean) {
  return [
    "rounded-md border bg-bg-raised px-3 py-2.5 text-sm text-ink-primary outline-none transition-colors",
    "placeholder:text-ink-muted focus:border-brand",
    hasError ? "border-red-800" : "border-border",
  ].join(" ");
}
