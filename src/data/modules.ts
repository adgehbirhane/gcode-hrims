import type { CapabilityItem } from "@/types/hrims";

export const PLATFORM_CAPABILITIES: CapabilityItem[] = [
  {
    id: "cap-org",
    title: "Multi-Tier Org Control",
    description:
      "Structure headquarters, regional offices, campuses, and departments with clear jurisdictional boundaries.",
    iconName: "Network",
  },
  {
    id: "cap-biometrics",
    title: "Biometric & Face Attendance",
    description:
      "Sync fingerprint (Ashara) and facial recognition terminals straight to daily shift schedules.",
    iconName: "ScanFace",
  },
  {
    id: "cap-payroll",
    title: "Payroll, Tax & Ledgers",
    description:
      "Calculate pay runs, overtime, tax brackets, pension, and bank transfer sheets without spreadsheet re-entry.",
    iconName: "Landmark",
  },
  {
    id: "cap-careers",
    title: "Public Careers Portal",
    description:
      "Publish openings online, track applicants transparently, and convert hires directly without re-typing.",
    iconName: "Briefcase",
  },
  {
    id: "cap-locales",
    title: "4 Languages & Dual Calendars",
    description:
      "Operate seamlessly in English, አማርኛ, Afaan Oromo, and ትግርኛ across Ethiopian and Gregorian dates.",
    iconName: "CalendarCheck",
  },
  {
    id: "cap-hosting",
    title: "On-Premise or Cloud Hosting",
    description:
      "Run inside your institution’s own data center or on managed cloud with full data ownership.",
    iconName: "Lock",
  },
];
