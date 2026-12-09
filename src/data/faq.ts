import type { FaqItem } from "@/types/hrims";

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-does-gcode-hrms-do",
    question: "What does gCODE HRMS cover?",
    answer:
      "gCODE HRMS unifies the complete employee lifecycle—recruitment, personnel dossiers, biometric attendance, leave, performance appraisals, transfers, loans, complaints, discipline, payroll, and exit clearances—in one system.",
  },
  {
    id: "does-gcode-hrms-do-payroll",
    question: "Does gCODE HRMS include payroll and statutory reporting?",
    answer:
      "Yes. Attendance, overtime, approved loans, salary advances, and prorated adjustments flow straight into monthly payroll runs, producing income tax, pension, and bank disbursement files.",
  },
  {
    id: "how-much-does-gcode-hrms-cost",
    question: "How does licensing and pricing work?",
    answer:
      "Licensing scales based on active workforce size, optional modules such as payroll and biometric integration, and whether you deploy in Managed Cloud or On-Premise mode.",
  },
  {
    id: "bilingual-dual-calendar",
    question: "Which languages and calendars are supported natively?",
    answer:
      "gCODE HRMS supports English, Amharic (አማርኛ), Afaan Oromo, and Tigrigna natively, paired with synchronized Ethiopian and Gregorian calendar engines across leave, contracts, and fiscal cycles.",
  },
  {
    id: "biometric-devices",
    question: "Does it connect with biometric attendance terminals?",
    answer:
      "Yes. gCODE HRMS integrates with fingerprint (Ashara) and facial recognition attendance terminals alongside manual registration and configurable shift rules.",
  },
  {
    id: "where-is-data-hosted",
    question:
      "Where is institutional data hosted and how is access controlled?",
    answer:
      "gCODE HRMS deploys inside your institution’s own data center, on a private cloud, or in managed cloud environments with strict governance:",
    bullets: [
      "Multi-level organizational scoping across regions, campuses, and units",
      "Role-based permission gates across HR, Finance, and Admin teams",
      "Configurable multi-step approval workflows with full traceability",
      "Complete audit logs and built-in interactive user guidance",
    ],
  },
  {
    id: "onboarding-timeline",
    question: "How long does institutional onboarding and migration take?",
    answer:
      "Most Core and Pro deployments launch within 3 to 6 weeks depending on legacy dossier readiness and biometric terminal rollouts. Larger multi-tier Enterprise Sovereign rollouts follow our structured 4-phase discovery, migration, device setup, and staff training roadmap.",
  },
  {
    id: "bank-erp-exports",
    question:
      "Can gCODE HRMS export payroll sheets and accounting ledgers for banks and finance systems?",
    answer:
      "Yes. Verified pay runs produce bank-ready disbursement sheets, statutory tax and pension schedules, payslip batches, and structured ledger exports that reconcile cleanly with institutional finance workflows.",
  },
];
