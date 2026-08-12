import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/adminAuth";
import { linesToArray, linesToWorkflow, linesToFaqs } from "@/lib/solutions/adminFieldCodec";

interface Params {
  params: { id: string };
}

export async function PUT(request: NextRequest, { params }: Params) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json({ error: "Invalid solution id." }, { status: 400 });
  }

  const body = await request.json().catch(() => ({}));

  try {
    const solution = await prisma.solution.update({
      where: { id },
      data: {
        name: body.name,
        slug: body.slug,
        category: body.category,
        tagline: body.tagline,
        shortDescription: body.shortDescription,
        overview: body.overview,
        problem: body.problem,
        features: body.featuresText !== undefined ? linesToArray(body.featuresText) : undefined,
        benefits: body.benefitsText !== undefined ? linesToArray(body.benefitsText) : undefined,
        useCases: body.useCasesText !== undefined ? linesToArray(body.useCasesText) : undefined,
        integrations:
          body.integrationsText !== undefined ? linesToArray(body.integrationsText) : undefined,
        workflow: body.workflowText !== undefined ? (linesToWorkflow(body.workflowText) as unknown as Prisma.InputJsonValue) : undefined,
        faqs: body.faqsText !== undefined ? (linesToFaqs(body.faqsText) as unknown as Prisma.InputJsonValue) : undefined,
        icon: body.icon,
        image: body.image,
        seoTitle: body.seoTitle,
        seoDescription: body.seoDescription,
        published: typeof body.published === "boolean" ? body.published : undefined,
      },
    });
    return NextResponse.json({ data: solution });
  } catch (err: unknown) {
    const message =
      err instanceof Error && err.message.includes("Unique constraint")
        ? "A solution with this slug already exists."
        : "Solution not found.";
    return NextResponse.json({ error: message }, { status: 404 });
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json({ error: "Invalid solution id." }, { status: 400 });
  }

  try {
    await prisma.solution.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Solution not found." }, { status: 404 });
  }
}
