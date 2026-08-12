import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

interface ConsultationBody {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  company?: unknown;
  service?: unknown;
  projectDescription?: unknown;
  estimatedBudget?: unknown;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidEmail(value: string): boolean {
  return /^\S+@\S+\.\S+$/.test(value);
}

/**
 * Public endpoint the consultation modal submits to. No auth — this is the
 * public-facing lead capture form. Basic shape/type validation only; the
 * modal itself already does the richer UX-level validation.
 */
export async function POST(request: NextRequest) {
  let body: ConsultationBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 400 });
  }

  const { name, email, phone, company, service, projectDescription, estimatedBudget } = body;

  if (!isNonEmptyString(name) || !isNonEmptyString(email) || !isNonEmptyString(projectDescription)) {
    return NextResponse.json(
      { success: false, message: "Name, email, and project description are required." },
      { status: 400 }
    );
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ success: false, message: "Enter a valid email address." }, { status: 400 });
  }

  try {
    const lead = await prisma.lead.create({
      data: {
        name: name.trim(),
        email: email.trim(),
        phone: isNonEmptyString(phone) ? phone.trim() : null,
        company: isNonEmptyString(company) ? company.trim() : null,
        serviceInterest: isNonEmptyString(service) ? service.trim() : null,
        budget: isNonEmptyString(estimatedBudget) ? estimatedBudget.trim() : null,
        message: projectDescription.trim(),
        source: "consultation_form",
      },
    });

    await prisma.notification.create({
      data: {
        type: "NEW_LEAD",
        message: `New lead from ${lead.name}${lead.serviceInterest ? ` — ${lead.serviceInterest}` : ""}`,
        link: "/admin/dashboard/leads",
      },
    });

    return NextResponse.json({
      success: true,
      message: "Thanks — your request has been received. We'll be in touch shortly.",
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "We couldn't send your request. Please try again." },
      { status: 500 }
    );
  }
}
