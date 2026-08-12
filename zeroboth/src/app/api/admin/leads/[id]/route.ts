import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/adminAuth";

const ALLOWED_STATUSES = [
  "NEW",
  "CONTACTED",
  "MEETING_SCHEDULED",
  "PROPOSAL_SENT",
  "CONVERTED",
  "REJECTED",
];

interface Params {
  params: { id: string };
}

export async function PUT(request: NextRequest, { params }: Params) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json({ error: "Invalid lead id." }, { status: 400 });
  }

  const body = await request.json().catch(() => ({}));
  if (body.status && !ALLOWED_STATUSES.includes(body.status)) {
    return NextResponse.json({ error: "Invalid status." }, { status: 400 });
  }

  try {
    const lead = await prisma.lead.update({
      where: { id },
      data: {
        status: body.status,
        budget: typeof body.budget === "string" ? body.budget : undefined,
      },
    });
    return NextResponse.json({ data: lead });
  } catch {
    return NextResponse.json({ error: "Lead not found." }, { status: 404 });
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json({ error: "Invalid lead id." }, { status: 400 });
  }

  try {
    await prisma.lead.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Lead not found." }, { status: 404 });
  }
}
