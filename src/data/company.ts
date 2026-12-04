import type {
  CompanyPillar,
  ImplementationPhase,
  PricingTier,
  RoiMetricCard,
} from "@/types/hrims";

export const ROI_METRICS: RoiMetricCard[] = [
  {
    id: "zero-duplicates",
    highlight: "Eliminate Duplicate Files",
    description:
      "across ministries, universities, and regional bureaus using one centralized workforce registry.",
    category: "Core HR Registry",
    iconName: "Network",
  },
  {
    id: "automated-payroll",
    highlight: "100% Synced Monthly Payroll",
    description:
      "connecting biometric attendance, leave, overtime, and loans directly to statutory tax and pension runs.",
    category: "Payroll & Time",
    iconName: "Landmark",
  },
  {
    id: "audit-traceability",
    highlight: "End-to-End Audit Clarity",
    description:
      "across every recruitment score, multi-step approval, and institutional payroll disbursement.",
    category: "Governance",
    iconName: "ShieldCheck",
  },
];

export const COMPANY_PILLARS: CompanyPillar[] = [
  {
    id: "compliance",
    title: "Institutional Compliance",
    description:
      "Every workflow is designed around real civil service regulations, multi-level approval chains, and statutory reporting accountability.",
    iconName: "ShieldCheck",
  },
  {
    id: "reliability",
    title: "Enterprise Reliability",
    description:
      "Built for mission-critical daily attendance, personnel administration, and punctual monthly payroll cycles without disruption.",
    iconName: "CheckCircle2",
  },
  {
    id: "localization",
    title: "Localized by Design",
    description:
      "Native bilingual support for English and Amharic interfaces paired with seamless Gregorian and Ethiopian calendar alignment.",
    iconName: "Globe",
  },
  {
    id: "people-first",
    title: "People-Centered Experience",
    description:
      "Intuitive digital tools that reduce administrative workload for HR officers, managers, finance teams, and staff alike.",
    iconName: "Award",
  },
];

export const IMPLEMENTATION_PHASES: ImplementationPhase[] = [
  {
    phase: "01",
    title: "Institutional Discovery & Mapping",
    description:
      "We align HRIMS to your organizational hierarchy, departments, job grades, and regional governance structure.",
  },
  {
    phase: "02",
    title: "Data Migration & Verification",
    description:
      "Our specialists cleanse and import active staff records, leave balances, and payroll structures with complete accuracy.",
  },
  {
    phase: "03",
    title: "Policy, Workflow & Device Setup",
    description:
      "Configure approval chains, tax and pension rules, bilingual preferences, and connect institutional attendance terminals.",
  },
  {
    phase: "04",
    title: "Team Training & Dedicated Support",
    description:
      "Hands-on onboarding for HR officers, finance teams, and leadership backed by responsive ongoing support from GCode Technologies.",
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "core",
    name: "Core",
    scopeLabel: "Up to 500 Employees",
    tagline:
      "Foundational HR automation and employee records to move your institution forward.",
    includesHeader: "Plan Includes:",
    ctaLabel: "Get Quote",
    features: [
      "Centralized employee dossiers & document vault",
      "Organizational & regional tier mapping",
      "Self-service leave, transfer & request desk",
      "Configurable multi-step approvals",
      "Official staff ID card templates",
      "Bilingual English & Amharic interface",
    ],
    groups: [
      {
        category: "HR Data & Reporting",
        items: [
          {
            title: "Employee Records",
            detail:
              "Manage personnel dossiers, education, work history, and dependents in one organized HR database.",
          },
          {
            title: "Org & Position Hierarchy",
            detail:
              "Structure ministries, campuses, departments, and job titles with budgeted headcount visibility.",
          },
          {
            title: "Standard Reports & ID Studio",
            detail:
              "Generate headcount reports and print official duplex staff ID badges.",
          },
        ],
      },
      {
        category: "Leave & Self-Service",
        items: [
          {
            title: "Time-Off & Leave Management",
            detail:
              "Automate leave balances, policy validations, and multi-step supervisor approvals.",
          },
          {
            title: "Digital Request Desk",
            detail:
              "Streamline transfers, overtime, delegations, and clearances with live status tracking.",
          },
        ],
      },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    scopeLabel: "500 – 5,000 Employees",
    tagline:
      "Complete workforce, recruitment, biometric attendance, and payroll suite.",
    includesHeader: "Everything in Core, plus:",
    recommended: true,
    ctaLabel: "Get Quote",
    features: [
      "Everything in Core",
      "Public careers portal & applicant tracking",
      "Structured exam & interview scoring",
      "Performance appraisal cycles & print reports",
      "Executive headcount & turnover analytics",
      "70+ granular role permissions & audit logs",
      "Gregorian & Ethiopian dual calendar engine",
    ],
    groups: [
      {
        category: "Hiring & Onboarding",
        items: [
          {
            title: "Public Careers Portal",
            detail:
              "Publish verified vacancies online and give candidates real-time application tracking codes.",
          },
          {
            title: "Merit Screening & Onboarding",
            detail:
              "Score written exams and interviews cleanly and transition hires directly into active dossiers.",
          },
        ],
      },
      {
        category: "Attendance, Payroll & Performance",
        items: [
          {
            title: "Biometric Time & Shift Sync",
            detail:
              "Connect facial recognition and fingerprint gates straight to department shift schedules.",
          },
          {
            title: "Automated Payroll Runs",
            detail:
              "Sync attendance, overtime, loans, income tax, and pension into verified bank payroll sheets.",
          },
          {
            title: "Performance Appraisals",
            detail:
              "Run criteria-based review cycles and generate official hard-copy evaluation reports.",
          },
        ],
      },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise Sovereign",
    scopeLabel: "5,000+ & Multi-Tier",
    tagline:
      "Full-scale sovereign deployment for national ministries, universities, and regional networks.",
    includesHeader: "Everything in Pro, plus:",
    ctaLabel: "Get Quote",
    features: [
      "Everything in Pro across unlimited departments",
      "On-premise data center or sovereign cloud",
      "Strict regional, zonal & campus isolation",
      "Custom finance & legacy data migration",
      "Dedicated implementation team & 24/7 SLA",
    ],
    groups: [
      {
        category: "Multi-Tier Governance",
        items: [
          {
            title: "Jurisdictional Data Isolation",
            detail:
              "Enforce strict Region, Zone, District, and Campus boundaries so each unit manages only its own data.",
          },
          {
            title: "Audit Trail & Role Matrix",
            detail:
              "70+ granular permissions with complete actor, timestamp, and activity traceability.",
          },
        ],
      },
      {
        category: "Sovereign Rollout & Integrations",
        items: [
          {
            title: "On-Premise or Sovereign Cloud",
            detail:
              "Deploy inside your institution's own servers with full data ownership and security control.",
          },
          {
            title: "Dedicated Migration & SLA",
            detail:
              "Guided legacy data cleansing, hardware calibration, and dedicated GCode Technologies engineering support.",
          },
        ],
      },
    ],
  },
];
