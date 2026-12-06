import type {
  CompanyPillar,
  ImplementationPhase,
  PricingTier,
  RoiMetricCard,
} from "@/types/hrims";

export const ROI_METRICS: RoiMetricCard[] = [
  {
    id: "zero-duplicates",
    highlight: "11 Self-Service Desks",
    description:
      "unifying Leave, Overtime, Loans, Salary Advances, Back Payments, Transfers, Delegations, Discipline, Position Changes, Resignations & Clearances.",
    category: "Unified Request Desk",
    iconName: "Network",
  },
  {
    id: "automated-payroll",
    highlight: "100% Finance & Payroll Sync",
    description:
      "bridging biometric attendance and HR payroll inputs straight to Payroll Maintenance, Chart of Accounts, Journal Vouchers & Bank Sheets.",
    category: "Finance & Payroll",
    iconName: "Landmark",
  },
  {
    id: "audit-traceability",
    highlight: "5-Tier Hierarchical Control",
    description:
      "scoping users cleanly across Region, Zone, District, Kebele, and Organization Units with granular RBAC and System Audit Logs.",
    category: "Governance",
    iconName: "ShieldCheck",
  },
];

export const COMPANY_PILLARS: CompanyPillar[] = [
  {
    id: "compliance",
    title: "Institutional Compliance",
    description:
      "Every module is structured around civil service regulations—from Position Budgets and 1-to-N Approval Chains to Pension & Income Tax schedules.",
    iconName: "ShieldCheck",
  },
  {
    id: "reliability",
    title: "Integrated Finance Core",
    description:
      "Unlike standalone HR tools, gCODE HRIMS combines Payroll Generation, Back-Pay Proration, General Ledgers, and BullMQ background processing.",
    iconName: "CheckCircle2",
  },
  {
    id: "localization",
    title: "4-Language Localization",
    description:
      "Full interface, reports, and built-in interactive guides across English, Amharic, Afaan Oromo, and Tigrigna with dual Ethiopian/Gregorian calendars.",
    iconName: "Globe",
  },
  {
    id: "people-first",
    title: "On-Screen Guided Adoption",
    description:
      "Built-in interactive manual callouts, unified Request Desks, and a public Recruitment Portal keep adoption effortless for staff and citizens.",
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
      "Hands-on onboarding for HR officers, finance teams, and leadership backed by responsive ongoing support from gCODE Technologies.",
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
      "Centralized employee dossiers & probation reviews",
      "5-tier Region-to-Kebele org & cost-center mapping",
      "11 employee request desks & 1-to-N approval chains",
      "Duplex CR-80 ID studio with Code-128 barcodes",
      "4 languages (EN / AM / OM / TI) & dual calendars",
      "Built-in interactive module guide & manual",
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
      "Public careers portal & 7-stage recruitment pipeline",
      "Bulk paper exam, interview & background check flows",
      "Payroll inputs, back-payment proration & maintenance",
      "Chart of accounts, ledgers, vouchers & 7 reports",
      "Criteria-based appraisals & evaluation overview",
      "Biometric terminal & face recognition attendance",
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
              "Guided legacy data cleansing, hardware calibration, and dedicated gCODE Technologies engineering support.",
          },
        ],
      },
    ],
  },
];
