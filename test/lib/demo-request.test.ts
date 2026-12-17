import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { POST as postDemoRequest } from "@/app/api/demo-request/route";
import { resetDemoRateLimits } from "@/lib/demo-delivery";
import { demoRequestSchema } from "@/lib/validations/demo-request";

describe("demoRequestSchema & /api/demo-request", () => {
  beforeEach(() => {
    // Keep the server-log fallback from polluting test output.
    vi.spyOn(process.stdout, "write").mockImplementation(() => true);
  });

  afterEach(() => {
    resetDemoRateLimits();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("accepts a valid institutional demo request", () => {
    const result = demoRequestSchema.safeParse({
      fullName: "Abebe Kebede",
      workEmail: "abebe@civilservice.gov.et",
      phone: "+251 911 234 567",
      organizationName: "Federal Civil Service Commission",
      sectorType: "civil-service",
      employeeScale: "2500-5000",
      deploymentPreference: "on-premise",
      interestedModules: ["Payroll & Finance"],
      notes: "Interested in Payroll & Biometrics.",
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid emails and short names", () => {
    const result = demoRequestSchema.safeParse({
      fullName: "A",
      workEmail: "not-an-email",
      organizationName: "",
      sectorType: "university",
      employeeScale: "500-2500",
      deploymentPreference: "private-cloud",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.flatten().fieldErrors;
      expect(fields.fullName).toBeDefined();
      expect(fields.workEmail).toBeDefined();
      expect(fields.organizationName).toBeDefined();
    }
  });

  it("rejects submissions with non-empty honeypot and forwards valid leads to configured webhook", async () => {
    const validPayload = {
      fullName: "Selamawit Tadesse",
      workEmail: "selam@dbu.edu.et",
      organizationName: "Debre Birhan University",
      sectorType: "university",
      employeeScale: "2500-5000",
      deploymentPreference: "on-premise",
    };

    const botRes = await postDemoRequest(
      new Request("http://localhost/api/demo-request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-forwarded-for": "198.51.100.10",
        },
        body: JSON.stringify({
          ...validPayload,
          companyWebsite: "https://spam.example",
        }),
      }),
    );
    expect(botRes.status).toBe(400);

    const mockFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );
    vi.stubGlobal("fetch", mockFetch);
    vi.stubEnv("DEMO_WEBHOOK_URL", "https://hooks.example.com/hrms");

    const okRes = await postDemoRequest(
      new Request("http://localhost/api/demo-request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-forwarded-for": "198.51.100.11",
        },
        body: JSON.stringify(validPayload),
      }),
    );

    expect(okRes.status).toBe(201);
    const json = (await okRes.json()) as { ok: boolean; referenceId: string };
    expect(json.ok).toBe(true);
    expect(json.referenceId).toMatch(/^HR-/);
    expect(mockFetch).toHaveBeenCalledWith(
      "https://hooks.example.com/hrms",
      expect.objectContaining({ method: "POST" }),
    );
  });

  it("rate-limits repeated submissions from the same IP", async () => {
    const validPayload = {
      fullName: "Dawit Bekele",
      workEmail: "dawit@ministry.gov.et",
      organizationName: "Ministry of Finance",
      sectorType: "civil-service",
      employeeScale: "500-2500",
      deploymentPreference: "on-premise",
    };

    for (let i = 0; i < 5; i++) {
      const res = await postDemoRequest(
        new Request("http://localhost/api/demo-request", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-forwarded-for": "203.0.113.42",
          },
          body: JSON.stringify(validPayload),
        }),
      );
      expect(res.status).toBe(201);
    }

    const blockedRes = await postDemoRequest(
      new Request("http://localhost/api/demo-request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-forwarded-for": "203.0.113.42",
        },
        body: JSON.stringify(validPayload),
      }),
    );
    expect(blockedRes.status).toBe(429);
    expect(blockedRes.headers.get("Retry-After")).toBeTruthy();
  });

  it("can't dodge the rate limit by spoofing the left side of x-forwarded-for", async () => {
    const validPayload = {
      fullName: "Dawit Bekele",
      workEmail: "dawit@ministry.gov.et",
      organizationName: "Ministry of Finance",
      sectorType: "civil-service",
      employeeScale: "500-2500",
      deploymentPreference: "on-premise",
    };
    const send = (forwarded: string) =>
      postDemoRequest(
        new Request("http://localhost/api/demo-request", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-forwarded-for": forwarded,
          },
          body: JSON.stringify(validPayload),
        }),
      );

    for (let i = 0; i < 5; i++) {
      expect((await send(`10.0.0.${i}, 203.0.113.99`)).status).toBe(201);
    }
    expect((await send("10.9.9.9, 203.0.113.99")).status).toBe(429);
  });
});
