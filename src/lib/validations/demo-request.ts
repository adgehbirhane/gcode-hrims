import { z } from "zod";

export const demoRequestSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters)."),
  workEmail: z
    .string()
    .trim()
    .email("Please enter a valid institutional or work email address."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number must be 30 characters or fewer.")
    .refine(
      (val) => val.length === 0 || /^[+\d\s()-]{7,30}$/.test(val),
      "Please enter a valid phone number.",
    )
    .optional(),
  organizationName: z
    .string()
    .trim()
    .min(2, "Please enter your ministry, university, or organization name."),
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
  notes: z
    .string()
    .trim()
    .max(1000, "Notes must be 1,000 characters or fewer.")
    .optional(),
  /** Honeypot field: must remain empty for legitimate submissions. */
  companyWebsite: z.string().trim().max(200).optional(),
});

export type DemoRequestInput = z.infer<typeof demoRequestSchema>;
