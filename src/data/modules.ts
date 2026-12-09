import type {
  EcosystemNode,
  PlatformStackPillar,
  RoleVoiceCard,
} from "@/types/hrims";

export const PLATFORM_MODULES: PlatformStackPillar[] = [
  {
    id: "pillar-hr-data",
    title: "Org Structure & Registry",
    summary:
      "Model your entire institution from headquarters to regional directorates, campuses, workplaces, cost centers, and budgeted job positions.",
    iconName: "Network",
    imageSrc: "/images/hero-desktop-dashboard.png",
    imageAlt: "gCODE HRIMS organizational structure and workforce registry",
    subFeatures: [
      {
        id: "employee-records",
        title: "Centralized Staff Registry",
        description:
          "Maintain verified personal records, dependents, education, work history, probation milestones, and contract status in one searchable directory.",
        previewBadge: "Staff Registry",
        previewMetric: "Single Source of Truth",
        imageSrc: "/images/hero-desktop-employee-profile.png",
        imageAlt: "gCODE HRIMS employee profile dossier and position details",
      },
      {
        id: "org-hierarchy",
        title: "Multi-Tier Org & Positions",
        description:
          "Configure sectors, departments, campuses, job grades, and position reporting lines with real-time vacancy and headcount visibility.",
        previewBadge: "Org Modeling",
        previewMetric: "Position Budgeting",
        imageSrc: "/images/announcement-org.svg",
        imageAlt: "gCODE HRIMS organizational hierarchy",
      },
      {
        id: "automated-reporting",
        title: "Workforce & Statutory Reports",
        description:
          "Generate instant headcount, gender, tenure, turnover, and statutory summary reports ready for leadership review.",
        previewBadge: "Analytics Suite",
        previewMetric: "Live Dashboards",
        imageSrc: "/images/hero-desktop-dashboard.png",
        imageAlt: "gCODE HRIMS executive workforce analytics dashboard",
      },
    ],
  },
  {
    id: "pillar-hiring",
    title: "Public Careers & Merit Hiring",
    summary:
      "Publish approved openings to a public job portal, score written exams in bulk, and transition selected candidates straight into active staff.",
    iconName: "Briefcase",
    imageSrc: "/images/stack-hiring.svg",
    imageAlt: "gCODE HRIMS recruitment and public careers portal",
    subFeatures: [
      {
        id: "manpower-portal",
        title: "Public Job Portal",
        description:
          "Let citizens and candidates browse verified openings, submit credentials online, and track application progress with unique tracking codes.",
        previewBadge: "Candidate Portal",
        previewMetric: "Self-Service Tracking",
      },
      {
        id: "exam-interview",
        title: "Bulk Exams & Panel Scoring",
        description:
          "Record paper exam scores, shortlists, committee interview rubrics, and background vetting in one transparent audit-ready pipeline.",
        previewBadge: "Merit Selection",
        previewMetric: "Committee Rubrics",
      },
      {
        id: "onboarding-tasks",
        title: "Direct Hire Conversion",
        description:
          "Convert approved offers directly into active employee appointments, workplace assignments, and official onboarding checklists.",
        previewBadge: "Seamless Handoff",
        previewMetric: "Zero Re-Typing",
      },
    ],
  },
  {
    id: "pillar-payroll",
    title: "Finance Ledgers & Accounting",
    summary:
      "Bridge HR cost centers with double-entry Chart of Accounts, Position Accounts, General & Subsidiary Ledgers, and Journal Vouchers.",
    iconName: "Landmark",
    imageSrc: "/images/stack-payroll.svg",
    imageAlt: "gCODE HRIMS double-entry finance and payroll accounting",
    subFeatures: [
      {
        id: "hr-inputs-backpay",
        title: "Finance HR Inputs Staging",
        description:
          "Review approved overtime, salary advances, loan installments, and prorated back payments in an inspectable staging queue before posting.",
        previewBadge: "Staging Queue",
        previewMetric: "Verified Inputs",
      },
      {
        id: "payroll-automation",
        title: "Double-Entry Ledgers & Vouchers",
        description:
          "Auto-generate balanced General Ledger postings, Subsidiary Ledgers, and Journal Vouchers mapped cleanly to Position Accounts.",
        previewBadge: "Accounting Core",
        previewMetric: "Balanced Ledgers",
      },
      {
        id: "period-settlement",
        title: "Period Lock & Audit Freeze",
        description:
          "Freeze finalized pay periods so retroactive adjustments prorate cleanly into the next cycle without altering closed financial history.",
        previewBadge: "Period Control",
        previewMetric: "Zero Drift",
      },
    ],
  },
  {
    id: "pillar-workflows",
    title: "1-to-N Approval Engine",
    summary:
      "Route employee and supervisor requests across sequential institutional tiers with balance validation and clear escalation paths.",
    iconName: "ClipboardCheck",
    imageSrc: "/images/stack-workflows.svg",
    imageAlt: "gCODE HRIMS multi-step approval routing engine",
    subFeatures: [
      {
        id: "request-desk",
        title: "Configurable Approval Chains",
        description:
          "Define 1-to-N approval steps per request type—routing cleanly from direct supervisors to department heads, sector heads, HR, and finance.",
        previewBadge: "Workflow Rules",
        previewMetric: "Multi-Tier Routing",
      },
      {
        id: "approval-routing",
        title: "Submit-on-Behalf & Notifications",
        description:
          "Empower supervisors and HR officers to initiate requests for field staff with real-time alerts and pending action queues.",
        previewBadge: "Team Operations",
        previewMetric: "Live Action Queue",
      },
      {
        id: "clearance-offboarding",
        title: "Policy & Balance Guardrails",
        description:
          "Validate leave entitlements, loan caps, and acting delegation dates automatically before a request ever enters the queue.",
        previewBadge: "Automated Checks",
        previewMetric: "Policy Enforced",
      },
    ],
  },
  {
    id: "pillar-performance",
    title: "Access Governance & Audit",
    summary:
      "Protect sensitive institutional data with jurisdictional scoping, role-based permission gates, and complete activity audit trails.",
    iconName: "ShieldCheck",
    imageSrc: "/images/stack-performance.svg",
    imageAlt: "gCODE HRIMS role-based access governance and audit logs",
    subFeatures: [
      {
        id: "rbac-governance",
        title: "5-Tier Jurisdictional Isolation",
        description:
          "Enforce strict server-side boundaries across Region, Zone, District/Woreda, Kebele, and Organization Unit so each office sees only its own data.",
        previewBadge: "Scoped Access",
        previewMetric: "5 Governance Tiers",
      },
      {
        id: "role-matrix",
        title: "Granular Role Permissions",
        description:
          "Compose employee self-service with specialized HR, Finance, Clearance, and Executive roles using 200+ fine-grained permission gates.",
        previewBadge: "RBAC Matrix",
        previewMetric: "200+ Permissions",
      },
      {
        id: "audit-trail",
        title: "System Logs & Built-In Manuals",
        description:
          "Inspect immutable actor-and-timestamp audit trails alongside interactive on-screen manuals tailored to each module.",
        previewBadge: "Traceability",
        previewMetric: "Full Audit Log",
      },
    ],
  },
];

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: "biometrics",
    title: "Biometric Gate Hardware",
    subtitle: "Fingerprint (Ashara) & facial terminals synced on schedule",
    iconName: "ScanFace",
  },
  {
    id: "banks",
    title: "Bank Disbursement Formats",
    subtitle: "Export-ready salary transfer & remittance files for banks",
    iconName: "Landmark",
  },
  {
    id: "tax-pension",
    title: "Statutory Tax & Pension Rules",
    subtitle: "Configurable national income tax brackets & pension rates",
    iconName: "FileCheck",
  },
  {
    id: "id-printers",
    title: "CR-80 Card Printers",
    subtitle: "Duplex thermal ID badges with Code-128 barcodes",
    iconName: "IdCard",
  },
  {
    id: "calendars",
    title: "4 Locales · Dual Calendars",
    subtitle: "EN / AM / OM / TI interfaces with ET & GC date engines",
    iconName: "CalendarCheck",
  },
  {
    id: "hosting",
    title: "Sovereign Infrastructure",
    subtitle: "On-premise servers, private cloud & background job workers",
    iconName: "Lock",
  },
];

export const ROLE_VOICE_CARDS: RoleVoiceCard[] = [
  {
    id: "hr-director",
    role: "HR Director",
    department: "Workforce Strategy & Staffing",
    quote:
      "Gain real-time visibility into staffing gaps, probation milestones, and workforce turnover across every campus or branch so strategic hiring stays proactive.",
    outcome: "Strategic Workforce Visibility",
    iconName: "Users",
  },
  {
    id: "finance-lead",
    role: "Finance & Payroll Head",
    department: "Budgeting & Disbursement",
    quote:
      "Verify departmental payroll budgets against approved positions before disbursement, ensuring clean statutory remittances and timely monthly closure.",
    outcome: "Predictable Budget Control",
    iconName: "Landmark",
  },
  {
    id: "dept-manager",
    role: "Department Supervisor",
    department: "Daily Unit Operations",
    quote:
      "Monitor team attendance trends, act quickly on time-off or acting coverage requests, and keep unit productivity high without chasing signatures.",
    outcome: "Agile Team Supervision",
    iconName: "ClipboardCheck",
  },
  {
    id: "it-admin",
    role: "IT & Governance Lead",
    department: "Security & Infrastructure",
    quote:
      "Maintain strict jurisdictional data boundaries across offices, automate scheduled backups, and monitor system health in cloud or on-premise setups.",
    outcome: "Reliable Infrastructure Control",
    iconName: "ShieldCheck",
  },
];
