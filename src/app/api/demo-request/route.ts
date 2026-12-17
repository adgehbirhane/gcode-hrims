import { NextResponse } from "next/server";

import { checkDemoRateLimit, deliverDemoRequest } from "@/lib/demo-delivery";
import { demoRequestSchema } from "@/lib/validations/demo-request";

const NO_STORE_HEADERS = { "Cache-Control": "no-store" } as const;

/**
 * Resolves the client key used for rate limiting.
 *
 * Clients can put anything in the left side of `x-forwarded-for`; each proxy
 * appends the address it actually saw to the right. The right-most entry is
 * therefore the one added by our own edge proxy and can't be spoofed by the
 * caller. Set TRUSTED_PROXY_HOPS if more than one proxy sits in front.
 */
function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    const hops = Math.max(
      1,
      Number.parseInt(process.env.TRUSTED_PROXY_HOPS ?? "1", 10) || 1,
    );
    const picked = parts[Math.max(0, parts.length - hops)];
    if (picked) return picked;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request: Request) {
  const rate = checkDemoRateLimit(getClientIp(request));
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error:
          "Too many demo requests received from this connection. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: {
          ...NO_STORE_HEADERS,
          "Retry-After": String(rate.retryAfterSeconds),
        },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json(
      { error: "Request body must be a JSON object." },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  const parsed = demoRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  if (parsed.data.companyWebsite && parsed.data.companyWebsite.length > 0) {
    return NextResponse.json(
      { error: "Unable to process submission." },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  const { companyWebsite: _honeypot, ...leadInput } = parsed.data;
  const referenceId = `HR-${Date.now().toString(36).toUpperCase()}`;
  const receivedAt = new Date().toISOString();

  const delivery = await deliverDemoRequest({
    ...leadInput,
    referenceId,
    receivedAt,
  });

  if (delivery.channels.length === 0 && delivery.failed.length > 0) {
    return NextResponse.json(
      {
        error:
          "Our intake service could not forward your request right now. Please email solutions@gcodetechnologies.com directly.",
      },
      { status: 502, headers: NO_STORE_HEADERS },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      receivedAt,
    },
    { status: 201, headers: NO_STORE_HEADERS },
  );
}
