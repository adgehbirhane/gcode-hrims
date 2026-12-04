import type { EcosystemNode, RoleVoiceCard } from "@/types/hrims";

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: "biometrics",
    title: "Biometric Terminals",
    subtitle: "Face & fingerprint gates",
    iconName: "ScanFace",
  },
  {
    id: "banks",
    title: "Bank Disbursements",
    subtitle: "Verified salary export files",
    iconName: "Landmark",
  },
  {
    id: "tax-pension",
    title: "Tax & Pension Rules",
    subtitle: "Statutory reporting schedules",
    iconName: "FileCheck",
  },
  {
    id: "id-printers",
    title: "ID Card Issuance",
    subtitle: "Official duplex staff badges",
    iconName: "IdCard",
  },
  {
    id: "calendars",
    title: "Dual Calendar Engine",
    subtitle: "Gregorian & Ethiopian (EN/AM)",
    iconName: "CalendarCheck",
  },
  {
    id: "hosting",
    title: "Sovereign Hosting",
    subtitle: "On-premise or private cloud",
    iconName: "Lock",
  },
];

export const ROLE_VOICE_CARDS: RoleVoiceCard[] = [
  {
    id: "hr-director",
    role: "HR Director",
    department: "Ministries & Civil Service",
    quote:
      "Core employee dossiers, approved positions, and leave histories sit in one place—ending weeks of manual file verification across directorates.",
    outcome: "Unified Workforce Registry",
    iconName: "Users",
  },
  {
    id: "finance-lead",
    role: "Finance & Payroll Head",
    department: "Treasury & Accounting",
    quote:
      "Attendance logs, approved overtime, loans, and statutory deductions flow directly into monthly payroll—making disbursement calm and predictable.",
    outcome: "Zero-Reconciliation Payroll",
    iconName: "Landmark",
  },
  {
    id: "dept-manager",
    role: "Department Supervisor",
    department: "Academic & Operational Units",
    quote:
      "Leave, transfer, and delegation requests route cleanly with instant balance checks—giving supervisors clear visibility without paper chasing.",
    outcome: "Paperless Team Approvals",
    iconName: "ClipboardCheck",
  },
  {
    id: "it-admin",
    role: "IT & Governance Lead",
    department: "Digital Infrastructure",
    quote:
      "Role-scoped permissions, regional tier isolation, and full audit trails give leadership confidence that sensitive records stay strictly protected.",
    outcome: "Sovereign Data Control",
    iconName: "ShieldCheck",
  },
];
