import { NextResponse } from "next/server";

import { demoRequestSchema } from "@/lib/validations/demo-request";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  const parsed = demoRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const referenceId = `HR-${Date.now().toString(36).toUpperCase()}`;

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      receivedAt: new Date().toISOString(),
    },
    { status: 201 },
  );
}
