import { describe, expect, it } from "vitest";

import { demoRequestSchema } from "@/lib/validations/demo-request";

describe("demoRequestSchema", () => {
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
});
