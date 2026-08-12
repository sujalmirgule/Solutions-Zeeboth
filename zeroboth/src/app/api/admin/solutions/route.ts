import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/adminAuth";
import { slugify } from "@/lib/slugify";
import { linesToArray, linesToWorkflow, linesToFaqs } from "@/lib/solutions/adminFieldCodec";

export async function GET(request: NextRequest) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const solutions = await prisma.solution.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ data: solutions });
}

export async function POST(request: NextRequest) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const body = await request.json().catch(() => ({}));
  const { name, category, shortDescription } = body;

  if (!name || !category || !shortDescription) {
    return NextResponse.json(
      { error: "name, category and shortDescription are required." },
      { status: 400 }
    );
  }

  const slug = (body.slug && String(body.slug).trim()) || slugify(name);

  try {
    const solution = await prisma.solution.create({
      data: {
        name,
        slug,
        category,
        tagline: body.tagline || null,
        shortDescription,
        overview: body.overview || null,
        problem: body.problem || null,
        features: linesToArray(body.featuresText),
        benefits: linesToArray(body.benefitsText),
        useCases: linesToArray(body.useCasesText),
        integrations: linesToArray(body.integrationsText),
        workflow: linesToWorkflow(body.workflowText) as unknown as Prisma.InputJsonValue,
        faqs: linesToFaqs(body.faqsText) as unknown as Prisma.InputJsonValue,
        icon: body.icon || null,
        image: body.image || null,
        seoTitle: body.seoTitle || null,
        seoDescription: body.seoDescription || null,
        published: Boolean(body.published),
      },
    });
    return NextResponse.json({ data: solution }, { status: 201 });
  } catch (err: unknown) {
    const message =
      err instanceof Error && err.message.includes("Unique constraint")
        ? "A solution with this slug already exists."
        : "Could not create solution.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
