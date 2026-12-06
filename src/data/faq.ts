import type { FaqItem } from "@/types/hrims";

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-does-gcode-hrims-do",
    question: "What does gCODE HRIMS do?",
    answer:
      "gCODE HRIMS is an end-to-end Human Resource & Finance Information Management System built by gCODE Technologies. It combines 5-tier organizational modeling, employee dossiers, 7-stage recruitment with a public careers portal, biometric attendance, 11 employee request desks, performance appraisals, CR-80 ID card printing, double-entry finance ledgers, and automated payroll.",
  },
  {
    id: "does-gcode-hrims-do-payroll",
    question: "Does gCODE HRIMS include payroll and accounting ledgers?",
    answer:
      "Yes. Alongside Payroll Maintenance, Position Accounts, and Payroll Generation, gCODE HRIMS includes Chart of Accounts, General & Subsidiary Ledgers, and Journal Vouchers—producing Income Tax, Pension, Payroll Sheet, and Bank Payroll transfer reports with zero manual re-entry from HR inputs.",
  },
  {
    id: "how-much-does-gcode-hrims-cost",
    question: "How does gCODE HRIMS pricing work?",
    answer:
      "gCODE HRIMS licensing scales based on your active workforce headcount, optional Payroll & Biometric add-ons, and whether you deploy in Managed Cloud or On-Premise Sovereign mode. Use the Pricing estimator to match your organization tier.",
  },
  {
    id: "bilingual-dual-calendar",
    question: "Which languages and calendars are supported natively?",
    answer:
      "gCODE HRIMS supports four languages natively—English, Amharic (አማርኛ), Afaan Oromo, and Tigrigna (ትግርኛ)—with synchronized Ethiopian and Gregorian calendar engines across fiscal years, leave entitlements, employee dates, and payroll cycles.",
  },
  {
    id: "biometric-devices",
    question: "Does it support biometric attendance and facial recognition?",
    answer:
      "Yes. gCODE HRIMS connects with fingerprint and gate terminals, manages configurable shift rules, and includes built-in facial recognition verification so daily attendance syncs directly into Payroll HR Inputs.",
  },
  {
    id: "where-is-data-hosted",
    question: "Where is our data hosted and how is access governed?",
    answer:
      "gCODE HRIMS deploys on-premise inside your institutional data center, in a private cloud, or in managed cloud environments. Data access is enforced across every layer:",
    bullets: [
      "5-level hierarchical data scoping (Region, Zone, District, Kebele, Org Unit)",
      "Granular role-based permission gates across HR, Finance, and Admin modules",
      "Configurable 1-to-N approval workflows with immutable step tracking",
      "System Audit Logs, BullMQ job monitoring, and built-in interactive manuals",
    ],
  },
];
