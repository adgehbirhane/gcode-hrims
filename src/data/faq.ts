import type { FaqItem } from "@/types/hrims";

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-does-gcode-hrims-do",
    question: "What does GCode HRIMS do?",
    answer:
      "GCode HRIMS is the complete Human Resource Information Management System built by GCode Technologies. It brings recruitment, employee dossiers, organizational hierarchies, biometric attendance, self-service approvals, performance appraisals, and payroll together in one unified platform.",
  },
  {
    id: "does-gcode-hrims-do-payroll",
    question: "Does GCode HRIMS include payroll and statutory reporting?",
    answer:
      "Yes. GCode HRIMS includes a fully integrated payroll solution where attendance logs, overtime, leave adjustments, allowances, and loans flow automatically—eliminating manual double entry and producing tax, pension, and bank-ready payroll reports.",
  },
  {
    id: "how-much-does-gcode-hrims-cost",
    question: "How does GCode HRIMS pricing work?",
    answer:
      "GCode HRIMS licensing scales based on your active workforce headcount, optional Payroll & Biometric add-ons, and whether you deploy in Managed Cloud or On-Premise Sovereign mode. Visit our Pricing estimator or request a custom institutional quote.",
  },
  {
    id: "bilingual-dual-calendar",
    question: "Does the platform support Amharic and the Ethiopian Calendar?",
    answer:
      "Yes. Both English and Amharic interfaces are natively supported alongside seamless Gregorian and Ethiopian calendar alignment across fiscal years, leave entitlements, and payroll cycles.",
  },
  {
    id: "biometric-devices",
    question: "Does it connect with biometric attendance terminals?",
    answer:
      "Yes. GCode HRIMS integrates with facial recognition, fingerprint devices, and entry gates so daily staff presence syncs directly with department shifts and monthly payroll.",
  },
  {
    id: "where-is-data-hosted",
    question: "Where is our data hosted and how secure is GCode HRIMS?",
    answer:
      "GCode HRIMS supports sovereign on-premise deployment inside your own institutional data center, private cloud hosting, or managed cloud operated by GCode Technologies. Access is protected at every layer:",
    bullets: [
      "Role-based permissions across 70+ granular HR & finance actions",
      "Strict regional, zonal, and institutional data isolation",
      "Multi-step idempotent approvals preventing skipped reviews",
      "Complete actor, timestamp, and activity audit logs",
    ],
  },
];
