import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/adminAuth";
import { resolveDateRange } from "@/lib/dateRange";

function toCsvValue(value: unknown): string {
  const str = value === null || value === undefined ? "" : String(value);
  if (str.includes(",") || str.includes("\n") || str.includes('"')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function GET(request: NextRequest) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const { searchParams } = new URL(request.url);
  const range = resolveDateRange(
    searchParams.get("range") ?? undefined,
    searchParams.get("start") ?? undefined,
    searchParams.get("end") ?? undefined
  );
  const status = searchParams.get("status");
  const search = searchParams.get("search");

  const where: Record<string, unknown> = {
    createdAt: { gte: range.start, lte: range.end },
  };
  if (status) where.status = status;
  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { email: { contains: search, mode: "insensitive" } },
      { company: { contains: search, mode: "insensitive" } },
    ];
  }

  const leads = await prisma.lead.findMany({ where, orderBy: { createdAt: "desc" } });

  const headers = [
    "Name",
    "Email",
    "Phone",
    "Company",
    "Service Interest",
    "Budget",
    "Status",
    "Source",
    "Message",
    "Created At",
  ];
  const rows = leads.map(
    (l: {
      name: string;
      email: string;
      phone: string | null;
      company: string | null;
      serviceInterest: string | null;
      budget: string | null;
      status: string;
      source: string;
      message: string;
      createdAt: Date;
    }) =>
      [
        l.name,
        l.email,
        l.phone,
        l.company,
        l.serviceInterest,
        l.budget,
        l.status,
        l.source,
        l.message,
        l.createdAt.toISOString(),
      ]
        .map(toCsvValue)
        .join(",")
  );

  const csv = [headers.join(","), ...rows].join("\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="leads-export-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
