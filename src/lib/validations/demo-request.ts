import { z } from "zod";

export interface DemoValidationMessages {
  fullNameMin: string;
  workEmailInvalid: string;
  phoneMax: string;
  phoneInvalid: string;
  organizationMin: string;
  notesMax: string;
}

const DEFAULT_MESSAGES: DemoValidationMessages = {
  fullNameMin: "Please enter your full name (at least 2 characters).",
  workEmailInvalid: "Please enter a valid institutional or work email address.",
  phoneMax: "Phone number must be 30 characters or fewer.",
  phoneInvalid: "Please enter a valid phone number.",
  organizationMin:
    "Please enter your ministry, university, or organization name.",
  notesMax: "Notes must be 1,000 characters or fewer.",
};

export function createDemoRequestSchema(
  messages?: Partial<DemoValidationMessages>,
) {
  const m = { ...DEFAULT_MESSAGES, ...messages };

  return z.object({
    fullName: z.string().trim().min(2, m.fullNameMin),
    workEmail: z.string().trim().email(m.workEmailInvalid),
    phone: z
      .string()
      .trim()
      .max(30, m.phoneMax)
      .refine(
        (val) => val.length === 0 || /^[+\d\s()-]{7,30}$/.test(val),
        m.phoneInvalid,
      )
      .optional(),
    organizationName: z.string().trim().min(2, m.organizationMin),
    sectorType: z.enum([
      "civil-service",
      "university",
      "regional-bureau",
      "public-enterprise",
      "other",
    ]),
    employeeScale: z.enum([
      "under-500",
      "500-2500",
      "2500-5000",
      "2500-10000",
      "5000-plus",
      "10000-plus",
    ]),
    deploymentPreference: z.enum([
      "on-premise",
      "private-cloud",
      "managed-saas",
    ]),
    interestedModules: z.array(z.string().trim().max(80)).max(12).optional(),
    notes: z.string().trim().max(1000, m.notesMax).optional(),
    /** Honeypot field: must remain empty for legitimate submissions. */
    companyWebsite: z.string().trim().max(200).optional(),
  });
}

export const demoRequestSchema = createDemoRequestSchema();

const DEFAULT_MESSAGES: DemoValidationMessages = {
  fullNameMin: "Please enter your full name (at least 2 characters).",
  workEmailInvalid: "Please enter a valid institutional or work email address.",
  phoneMax: "Phone number must be 30 characters or fewer.",
  phoneInvalid: "Please enter a valid phone number.",
  organizationMin:
    "Please enter your ministry, university, or organization name.",
  notesMax: "Notes must be 1,000 characters or fewer.",
};

export function createDemoRequestSchema(
  messages?: Partial<DemoValidationMessages>,
) {
  const m = { ...DEFAULT_MESSAGES, ...messages };

  return z.object({
    fullName: z.string().trim().min(2, m.fullNameMin),
    workEmail: z.string().trim().email(m.workEmailInvalid),
    phone: z
      .string()
      .trim()
      .max(30, m.phoneMax)
      .refine(
        (val) => val.length === 0 || /^[+\d\s()-]{7,30}$/.test(val),
        m.phoneInvalid,
      )
      .optional(),
    organizationName: z.string().trim().min(2, m.organizationMin),
    sectorType: z.enum([
      "civil-service",
      "university",
      "regional-bureau",
      "public-enterprise",
      "other",
    ]),
    employeeScale: z.enum([
      "under-500",
      "500-2500",
      "2500-5000",
      "2500-10000",
      "5000-plus",
      "10000-plus",
    ]),
    deploymentPreference: z.enum(["on-premise", "private-cloud", "managed-saas"]),
    interestedModules: z.array(z.string().trim().max(80)).max(12).optional(),
    notes: z.string().trim().max(1000, m.notesMax).optional(),
    /** Honeypot field: must remain empty for legitimate submissions. */
    companyWebsite: z.string().trim().max(200).optional(),
  });
}

export const demoRequestSchema = createDemoRequestSchema();

export type DemoRequestInput = z.infer<typeof demoRequestSchema>;
