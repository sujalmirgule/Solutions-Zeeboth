"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { cn } from "@/lib/cn";

export interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  serviceInterest: string | null;
  budget: string | null;
  message: string;
  source: string;
  status: "NEW" | "CONTACTED" | "MEETING_SCHEDULED" | "PROPOSAL_SENT" | "CONVERTED" | "REJECTED";
  createdAt: string;
}

const statusLabels: Record<Lead["status"], string> = {
  NEW: "New",
  CONTACTED: "Contacted",
  MEETING_SCHEDULED: "Meeting Scheduled",
  PROPOSAL_SENT: "Proposal Sent",
  CONVERTED: "Converted",
  REJECTED: "Rejected",
};

const statusStyles: Record<Lead["status"], string> = {
  NEW: "border-brand/40 bg-brand/10 text-brand-soft",
  CONTACTED: "border-amber-800 bg-amber-950 text-amber-400",
  MEETING_SCHEDULED: "border-cyan-800 bg-cyan-950 text-cyan-400",
  PROPOSAL_SENT: "border-purple-800 bg-purple-950 text-purple-400",
  CONVERTED: "border-emerald-800 bg-emerald-950 text-emerald-400",
  REJECTED: "border-red-900 bg-red-950/60 text-red-400",
};

export function LeadsTable({ initialLeads }: { initialLeads: Lead[] }) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  async function updateStatus(id: number, status: Lead["status"]) {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/admin/leads/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        const json = await res.json();
        setLeads((prev) => prev.map((l) => (l.id === id ? json.data : l)));
      }
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this lead? This can't be undone.")) return;
    const res = await fetch(`/api/admin/leads/${id}`, { method: "DELETE" });
    if (res.ok) {
      setLeads((prev) => prev.filter((l) => l.id !== id));
    }
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full min-w-[860px] text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-bg-surface">
            <th className="px-4 py-3 font-medium text-ink-secondary">Name</th>
            <th className="px-4 py-3 font-medium text-ink-secondary">Contact</th>
            <th className="px-4 py-3 font-medium text-ink-secondary">Interest</th>
            <th className="px-4 py-3 font-medium text-ink-secondary">Budget</th>
            <th className="px-4 py-3 font-medium text-ink-secondary">Created</th>
            <th className="px-4 py-3 font-medium text-ink-secondary">Status</th>
            <th className="px-4 py-3 text-right font-medium text-ink-secondary">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {leads.length === 0 && (
            <tr>
              <td colSpan={7} className="px-4 py-8 text-center text-ink-muted">
                No leads match the current filters.
              </td>
            </tr>
          )}
          {leads.map((lead) => (
            <tr key={lead.id} className="bg-bg align-top transition-colors hover:bg-bg-raised">
              <td className="px-4 py-3 text-ink-primary">
                {lead.name}
                {lead.company && <div className="text-xs text-ink-muted">{lead.company}</div>}
              </td>
              <td className="px-4 py-3 text-ink-secondary">
                {lead.email}
                {lead.phone && <div className="text-xs text-ink-muted">{lead.phone}</div>}
              </td>
              <td className="px-4 py-3 text-ink-secondary">{lead.serviceInterest || "—"}</td>
              <td className="px-4 py-3 text-ink-secondary">{lead.budget || "—"}</td>
              <td className="px-4 py-3 text-xs text-ink-muted">
                {new Date(lead.createdAt).toLocaleDateString()}
              </td>
              <td className="px-4 py-3">
                <select
                  value={lead.status}
                  disabled={updatingId === lead.id}
                  onChange={(e) => updateStatus(lead.id, e.target.value as Lead["status"])}
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-xs outline-none",
                    statusStyles[lead.status]
                  )}
                >
                  {Object.entries(statusLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end">
                  <button
                    onClick={() => handleDelete(lead.id)}
                    aria-label="Delete lead"
                    className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-red-950/40 hover:text-red-400"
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
  );
}
