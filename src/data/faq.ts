import type { FaqItem } from "@/types/hrims";

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-does-gcode-hrims-do",
    question: "What does gCODE HRIMS cover?",
    answer:
      "gCODE HRIMS unifies the complete employee lifecycle—recruitment, personnel dossiers, biometric attendance, leave, performance appraisals, transfers, loans, complaints, discipline, payroll, and exit clearances—in one system.",
  },
  {
    id: "does-gcode-hrims-do-payroll",
    question: "Does gCODE HRIMS include payroll and statutory reporting?",
    answer:
      "Yes. Attendance, overtime, approved loans, salary advances, and prorated adjustments flow straight into monthly payroll runs, producing income tax, pension, and bank disbursement files.",
  },
  {
    id: "how-much-does-gcode-hrims-cost",
    question: "How does licensing and pricing work?",
    answer:
      "Licensing scales based on active workforce size, optional modules such as payroll and biometric integration, and whether you deploy in Managed Cloud or On-Premise mode.",
  },
  {
    id: "bilingual-dual-calendar",
    question: "Which languages and calendars are supported natively?",
    answer:
      "gCODE HRIMS supports English, Amharic (አማርኛ), Afaan Oromo, and Tigrigna natively, paired with synchronized Ethiopian and Gregorian calendar engines across leave, contracts, and fiscal cycles.",
  },
  {
    id: "biometric-devices",
    question: "Does it connect with biometric attendance terminals?",
    answer:
      "Yes. gCODE HRIMS integrates with fingerprint (Ashara) and facial recognition attendance terminals alongside manual registration and configurable shift rules.",
  },
  {
    id: "where-is-data-hosted",
    question:
      "Where is institutional data hosted and how is access controlled?",
    answer:
      "gCODE HRIMS deploys inside your institution’s own data center, on a private cloud, or in managed cloud environments with strict governance:",
    bullets: [
      "Multi-level organizational scoping across regions, campuses, and units",
      "Role-based permission gates across HR, Finance, and Admin teams",
      "Configurable multi-step approval workflows with full traceability",
      "Complete audit logs and built-in interactive user guidance",
    ],
  },
];
