import type {
  CompanyPillar,
  ImplementationPhase,
  PricingTier,
  RoiMetricCard,
} from "@/types/hrims";

export const ROI_METRICS: RoiMetricCard[] = [
  {
    id: "zero-duplicates",
    highlight: "Zero Paper File Chasing",
    description:
      "Replace physical folders and scattered spreadsheets with instant staff record lookup and transparent digital request histories.",
    category: "Speed & Clarity",
    iconName: "Network",
  },
  {
    id: "automated-payroll",
    highlight: "Single-Pass Period Close",
    description:
      "Eliminate month-end manual reconciliation by keeping approved operational changes aligned directly with monthly pay runs.",
    category: "Financial Accuracy",
    iconName: "Landmark",
  },
  {
    id: "audit-traceability",
    highlight: "Inspection-Ready Accountability",
    description:
      "Every approval decision, record adjustment, and status change automatically records the actor, timestamp, and justification.",
    category: "Compliance",
    iconName: "ShieldCheck",
  },
];

export const COMPANY_PILLARS: CompanyPillar[] = [
  {
    id: "engineering",
    title: "Institutional Engineering",
    description:
      "We design software around real public-sector governance, long-term maintainability, and verifiable accountability.",
    iconName: "ShieldCheck",
  },
  {
    id: "local-context",
    title: "Built in Ethiopia, for Ethiopia",
    description:
      "Our teams work directly alongside local institutions to respect national regulations, languages, and calendar conventions.",
    iconName: "Globe",
  },
  {
    id: "delivery",
    title: "End-to-End Ownership",
    description:
      "From discovery and legacy record cleansing to deployment, our specialists take responsibility for every rollout milestone.",
    iconName: "CheckCircle2",
  },
  {
    id: "partnership",
    title: "Dedicated Local Support",
    description:
      "Hands-on onboarding, practical staff training, and responsive local engineering support long after go-live.",
    iconName: "Award",
  },
];

export const IMPLEMENTATION_PHASES: ImplementationPhase[] = [
  {
    phase: "01",
    title: "Institutional Discovery & Mapping",
    description:
      "We align HRMS to your organizational hierarchy, departments, job grades, and regional governance structure.",
    image: "/images/onboarding-path/phase-01-discovery-mapping.jpg",
  },
  {
    phase: "02",
    title: "Data Migration & Verification",
    description:
      "Our specialists cleanse and import active staff records, leave balances, and payroll structures with complete accuracy.",
    image: "/images/onboarding-path/phase-02-data-migration.jpg",
  },
  {
    phase: "03",
    title: "Policy, Workflow & Device Setup",
    description:
      "Configure approval chains, tax and pension rules, bilingual preferences, and connect institutional attendance terminals.",
    image: "/images/onboarding-path/phase-03-policy-device-setup.jpg",
  },
  {
    phase: "04",
    title: "Team Training & Dedicated Support",
    description:
      "Hands-on onboarding for HR officers, finance teams, and leadership backed by responsive ongoing support from gCODE Technologies.",
    image: "/images/onboarding-path/phase-04-training-support.jpg",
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
    ctaLabel: "Request Quote",
    features: [
      "Centralized staff dossiers & probation tracking",
      "Multi-tier organizational & cost-center mapping",
      "Employee self-service desks & approval chains",
      "Official staff ID card printing studio",
      "4 languages (EN / AM / OM / TI) & dual calendars",
      "Built-in interactive user guides",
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
    ctaLabel: "Request Quote",
    features: [
      "Public careers portal & merit hiring pipeline",
      "Exam scoring, panel interviews & vetting flows",
      "Automated payroll runs & back-pay proration",
      "Accounting ledgers, vouchers & statutory reports",
      "Criteria-based performance appraisals",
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
    ctaLabel: "Request Quote",
    features: [
      "Unlimited departments, campuses & regional units",
      "On-premise data center or sovereign cloud hosting",
      "Strict regional, zonal & campus data isolation",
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
              "Granular role-based permissions with complete actor, timestamp, and activity traceability.",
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
