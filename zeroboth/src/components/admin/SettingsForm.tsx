"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Check } from "lucide-react";

interface SocialLinks {
  linkedin?: string;
  twitter?: string;
  facebook?: string;
  instagram?: string;
}

interface Settings {
  companyName: string;
  logoUrl: string | null;
  contactEmail: string | null;
  contactPhone: string | null;
  whatsappNumber: string | null;
  socialLinks: SocialLinks;
  seoTitle: string | null;
  seoDescription: string | null;
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  textarea,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  textarea?: boolean;
  type?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm text-ink-secondary">
      <span>{label}</span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          className="rounded-md border border-border bg-bg-raised px-3 py-2.5 text-sm text-ink-primary outline-none focus:border-brand"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="rounded-md border border-border bg-bg-raised px-3 py-2.5 text-sm text-ink-primary outline-none focus:border-brand"
        />
      )}
    </label>
  );
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-bg-surface p-6">
      <p className="mb-4 text-sm font-medium text-ink-primary">{title}</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</div>
    </div>
  );
}

export function SettingsForm({ initialSettings }: { initialSettings: Settings }) {
  const [form, setForm] = useState({
    companyName: initialSettings.companyName ?? "",
    logoUrl: initialSettings.logoUrl ?? "",
    contactEmail: initialSettings.contactEmail ?? "",
    contactPhone: initialSettings.contactPhone ?? "",
    whatsappNumber: initialSettings.whatsappNumber ?? "",
    linkedin: initialSettings.socialLinks?.linkedin ?? "",
    twitter: initialSettings.socialLinks?.twitter ?? "",
    facebook: initialSettings.socialLinks?.facebook ?? "",
    instagram: initialSettings.socialLinks?.instagram ?? "",
    seoTitle: initialSettings.seoTitle ?? "",
    seoDescription: initialSettings.seoDescription ?? "",
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  // Password change state
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [pwSaving, setPwSaving] = useState(false);
  const [pwMsg, setPwMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  function update(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    setSaved(false);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        setError(json.error || "Could not save settings.");
      } else {
        setSaved(true);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handlePasswordChange(e: FormEvent) {
    e.preventDefault();
    setPwMsg(null);

    if (!pw.current || !pw.next || !pw.confirm) {
      setPwMsg({ type: "err", text: "All three fields are required." });
      return;
    }
    if (pw.next.length < 8) {
      setPwMsg({ type: "err", text: "New password must be at least 8 characters." });
      return;
    }
    if (pw.next !== pw.confirm) {
      setPwMsg({ type: "err", text: "New password and confirmation don't match." });
      return;
    }

    setPwSaving(true);
    try {
      const res = await fetch("/api/admin/settings/password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword: pw.current, newPassword: pw.next }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setPwMsg({ type: "err", text: json.error || "Could not update password." });
      } else {
        setPwMsg({ type: "ok", text: "Password updated successfully." });
        setPw({ current: "", next: "", confirm: "" });
      }
    } catch {
      setPwMsg({ type: "err", text: "Network error. Please try again." });
    } finally {
      setPwSaving(false);
    }
  }

  return (
    <div className="flex max-w-3xl flex-col gap-8">
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <SectionCard title="Company">
          <Field label="Company Name" value={form.companyName} onChange={(v) => update("companyName", v)} />
          <Field
            label="Logo URL"
            value={form.logoUrl}
            onChange={(v) => update("logoUrl", v)}
            placeholder="https://..."
          />
        </SectionCard>

        <SectionCard title="Contact">
          <Field label="Contact Email" value={form.contactEmail} onChange={(v) => update("contactEmail", v)} />
          <Field label="Contact Phone" value={form.contactPhone} onChange={(v) => update("contactPhone", v)} />
          <Field
            label="WhatsApp Number"
            value={form.whatsappNumber}
            onChange={(v) => update("whatsappNumber", v)}
            placeholder="Digits only, with country code"
          />
        </SectionCard>

        <SectionCard title="Social Links">
          <Field label="LinkedIn" value={form.linkedin} onChange={(v) => update("linkedin", v)} />
          <Field label="Twitter / X" value={form.twitter} onChange={(v) => update("twitter", v)} />
          <Field label="Facebook" value={form.facebook} onChange={(v) => update("facebook", v)} />
          <Field label="Instagram" value={form.instagram} onChange={(v) => update("instagram", v)} />
        </SectionCard>

        <SectionCard title="SEO Defaults">
          <Field label="SEO Title" value={form.seoTitle} onChange={(v) => update("seoTitle", v)} />
          <Field
            label="SEO Description"
            value={form.seoDescription}
            onChange={(v) => update("seoDescription", v)}
            textarea
          />
        </SectionCard>

        {error && (
          <p className="rounded-md border border-red-900 bg-red-950/40 px-3 py-2 text-sm text-red-400">
            {error}
          </p>
        )}

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-soft disabled:opacity-70"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            {saving ? "Saving..." : "Save Settings"}
          </button>
          {saved && (
            <span className="flex items-center gap-1.5 text-sm text-emerald-400">
              <Check className="h-4 w-4" /> Saved
            </span>
          )}
        </div>
      </form>

      {/* Password change — separate form so it submits independently */}
      <form onSubmit={handlePasswordChange} className="flex flex-col gap-4">
        <div className="rounded-lg border border-border bg-bg-surface p-6">
          <p className="mb-4 text-sm font-medium text-ink-primary">Change Password</p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              label="Current Password"
              type="password"
              value={pw.current}
              onChange={(v) => { setPw((p) => ({ ...p, current: v })); setPwMsg(null); }}
            />
            <div /> {/* spacer */}
            <Field
              label="New Password"
              type="password"
              value={pw.next}
              onChange={(v) => { setPw((p) => ({ ...p, next: v })); setPwMsg(null); }}
            />
            <Field
              label="Confirm New Password"
              type="password"
              value={pw.confirm}
              onChange={(v) => { setPw((p) => ({ ...p, confirm: v })); setPwMsg(null); }}
            />
          </div>
        </div>

        {pwMsg && (
          <p
            className={
              pwMsg.type === "ok"
                ? "rounded-md border border-emerald-800 bg-emerald-950/40 px-3 py-2 text-sm text-emerald-400"
                : "rounded-md border border-red-900 bg-red-950/40 px-3 py-2 text-sm text-red-400"
            }
          >
            {pwMsg.text}
          </p>
        )}

        <div>
          <button
            type="submit"
            disabled={pwSaving}
            className="flex items-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-soft disabled:opacity-70"
          >
            {pwSaving && <Loader2 className="h-4 w-4 animate-spin" />}
            {pwSaving ? "Updating..." : "Update Password"}
          </button>
        </div>
      </form>
    </div>
  );
}

