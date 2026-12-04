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
  employeeScale: z.enum(["under-500", "500-2500", "2500-10000", "10000-plus"]),
  deploymentPreference: z.enum(["on-premise", "private-cloud", "managed-saas"]),
  notes: z
    .string()
    .trim()
    .max(1000, "Notes must be 1,000 characters or fewer.")
    .optional(),
});

export type DemoRequestInput = z.infer<typeof demoRequestSchema>;
