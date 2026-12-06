import type {
  AnnouncementCard,
  EcosystemNode,
  PlatformStackPillar,
  RoleVoiceCard,
} from "@/types/hrims";

export const PLATFORM_HIGHLIGHTS: AnnouncementCard[] = [
  {
    id: "connected-workforce",
    badge: "HQ to Branch & Campus",
    title: "Multi-Layer Organization & Workforce Control",
    description:
      "Connect head offices, campuses, directorates, and regional-to-woreda tiers in one unified structure with strict authority-based access control.",
    href: "/#pillar-hr-data",
    ctaLabel: "Learn More",
    imageSrc: "/images/announcement-org.svg",
    imageAlt:
      "gCODE HRIMS organizational hierarchy and employee directory preview",
  },
  {
    id: "zero-reentry-payroll",
    badge: "Attendance to Payroll",
    title: "Stream Attendance, Advances & Back-Pay to Finance",
    description:
      "Sync manual logs, fingerprint (Ashara), and face-recognition attendance with overtime, salary advances, and back payments directly into monthly payroll.",
    href: "/#pillar-payroll",
    ctaLabel: "Learn More",
    imageSrc: "/images/announcement-payroll.svg",
    imageAlt: "gCODE HRIMS biometric attendance and automated payroll summary",
  },
  {
    id: "bilingual-decisions",
    badge: "4 Locales · Dual Calendar",
    title: "Less Paperwork. More Efficiency. Better Governance.",
    description:
      "Operate natively across English, Amharic (አማርኛ), Afaan Oromo, and Tigrigna with synchronized Ethiopian and Gregorian calendars and live executive reports.",
    href: "/#pillar-performance",
    ctaLabel: "Learn More",
    imageSrc: "/images/announcement-locales.svg",
    imageAlt: "gCODE HRIMS workforce analytics and dual calendar overview",
  },
];

export const PLATFORM_MODULES: PlatformStackPillar[] = [
  {
    id: "pillar-hr-data",
    title: "Employees & Org Structure",
    shortDescription: "Staff profiles, org tree, cost centers & IDs.",
    summary:
      "Your single source of truth from head office to branch and campus—uniting employee dossiers, 5-tier org trees, probation tracking, CR-80 ID badges, and statutory reports.",
    iconName: "Network",
    imageSrc: "/images/hero-desktop-dashboard.png",
    imageAlt: "gCODE HRIMS employee records and organizational hierarchy UI",
    subFeatures: [
      {
        id: "employee-records",
        title: "Employee Profiles & Probation",
        navNote: "Dossiers, education, families & probation",
        description:
          "Manage digital staff profiles, appointments, education, dependents, study & warranty tracking, and probation review workflows in one place.",
        previewBadge: "Digital Dossier",
        previewMetric: "Centralized Registry",
      },
      {
        id: "org-hierarchy",
        title: "Org & Position Hierarchy",
        navNote: "Sectors, cost centers & Region-to-Unit scope",
        description:
          "Model Sectors, Departments, Workplaces, Cost Centers, Job Titles, and multi-layer hierarchies from Region, Zone, and District down to Branch and Unit.",
        previewBadge: "Multi-Layer Scope",
        previewMetric: "Multi-Tier Scoping",
      },
      {
        id: "automated-reporting",
        title: "CR-80 ID Cards & Reports",
        navNote: "Code-128 ID studio & 7 statutory reports",
        description:
          "Generate centralized HR, Leave, Income Tax, Pension, Payroll Sheet, Bank Payroll, and Performance analytics alongside duplex Code-128 ID cards.",
        previewBadge: "Executive Outputs",
        previewMetric: "7 Core Reports",
      },
    ],
  },
  {
    id: "pillar-hiring",
    title: "Recruitment & Career Portal",
    shortDescription: "Manpower plan, exams, interviews & onboarding.",
    summary:
      "Manage every step from manpower requests and public job portals to exam scoring, panel interviews, background checks, and day-one onboarding.",
    iconName: "Briefcase",
    imageSrc: "/images/stack-hiring.svg",
    imageAlt: "gCODE HRIMS applicant tracking and onboarding pipeline UI",
    subFeatures: [
      {
        id: "manpower-portal",
        title: "Public Careers Portal",
        navNote: "Online vacancies & live status tracking",
        description:
          "Publish verified vacancies online so candidates browse open positions and track application status in real time without manual calls.",
        previewBadge: "Merit Hiring",
        previewMetric: "Public Portal",
      },
      {
        id: "exam-interview",
        title: "Exams, Interviews & Vetting",
        navNote: "Manpower plans, bulk exam & interviews",
        description:
          "Process Manpower Requests, Vacancies, Applications, bulk Paper Exam recording, Panel Interviews, and Background Checks cleanly.",
        previewBadge: "Committee Review",
        previewMetric: "7-Stage Hiring",
      },
      {
        id: "onboarding-tasks",
        title: "Day-One Onboarding",
        navNote: "Convert selected hires to active staff",
        description:
          "Transition selected candidates straight into active employee dossiers, workplace assignments, and official CR-80 ID issuance.",
        previewBadge: "Day-One Ready",
        previewMetric: "Guided Onboarding",
      },
    ],
  },
  {
    id: "pillar-payroll",
    title: "Attendance, Finance & Payroll",
    shortDescription: "Shifts, biometrics, HR inputs & ledgers.",
    summary:
      "Capture presence via manual registration, fingerprint (Ashara), or face recognition and connect HR inputs straight to monthly payroll and ledgers.",
    iconName: "Landmark",
    imageSrc: "/images/stack-payroll.svg",
    imageAlt: "gCODE HRIMS biometric attendance and automated payroll UI",
    subFeatures: [
      {
        id: "biometric-time",
        title: "Biometric Time Tracking",
        navNote: "Shifts, Ashara fingerprint & face recognition",
        description:
          "Track daily attendance across manual entry, fingerprint (Ashara) devices, and facial recognition cameras aligned with department shift rules.",
        previewBadge: "Live Attendance",
        previewMetric: "Ashara & Face Sync",
      },
      {
        id: "hr-inputs-backpay",
        title: "Payroll, Advances & Back-Pay",
        navNote: "Overtime, loans, advances & proration",
        description:
          "Process salaries, overtime, loans, salary advances, penalties, and day/month prorated back payments through Finance HR Inputs and Maintenance.",
        previewBadge: "Payroll Engine",
        previewMetric: "Zero Re-Entry",
      },
      {
        id: "payroll-automation",
        title: "Chart of Accounts & Ledgers",
        navNote: "General ledgers, vouchers & bank sheets",
        description:
          "Unify Position Accounts, Chart of Accounts, General & Subsidiary Ledgers, Journal Vouchers, Income Tax, Pension, and Bank Payroll sheets.",
        previewBadge: "Finance Suite",
        previewMetric: "Full Ledger Sync",
      },
    ],
  },
  {
    id: "pillar-workflows",
    title: "Request Desk & Approvals",
    shortDescription: "11 employee desks & multi-step workflows.",
    summary:
      "Digitize the entire employee lifecycle—handling leave, promotions, transfers, delegations, complaints, clearances, resignation, and retirement.",
    iconName: "ClipboardCheck",
    imageSrc: "/images/stack-workflows.svg",
    imageAlt: "gCODE HRIMS digital leave and multi-step approval workflow UI",
    subFeatures: [
      {
        id: "request-desk",
        title: "Leave, Transfer & Promotion",
        navNote: "Entitlements, unit moves & grade changes",
        description:
          "Automate leave approvals and entitlements alongside inter-unit Transfer Management, Position Changes, and Promotion workflows.",
        previewBadge: "Lifecycle Mobility",
        previewMetric: "11 Request Desks",
      },
      {
        id: "approval-routing",
        title: "Delegations & Complaints",
        navNote: "Acting assignments, study & discipline",
        description:
          "Manage acting responsibility Delegations, employee Complaint submissions, Study Leave, and Discipline reviews through 1-to-N approval chains.",
        previewBadge: "Approval Chain",
        previewMetric: "1-to-N Routing",
      },
      {
        id: "clearance-offboarding",
        title: "Clearance & Separation",
        navNote: "Exit clearance, resignation & retirement",
        description:
          "Coordinate multi-department Clearance sign-offs plus structured Resignation and Retirement termination workflows with full audit history.",
        previewBadge: "Exit Control",
        previewMetric: "Clean Offboarding",
      },
    ],
  },
  {
    id: "pillar-performance",
    title: "Performance & Governance",
    shortDescription: "Appraisals, 5-tier RBAC & audit logs.",
    summary:
      "Drive merit appraisals and capacity building while safeguarding institutional data through authority-based access control and audit logs.",
    iconName: "ShieldCheck",
    imageSrc: "/images/stack-performance.svg",
    imageAlt: "gCODE HRIMS performance appraisals and governance UI",
    subFeatures: [
      {
        id: "appraisals",
        title: "Appraisals & Criteria",
        navNote: "Weighted reviews, evaluators & reports",
        description:
          "Configure weighted appraisal criteria, assign evaluators cleanly, monitor capacity/training milestones, and print official evaluation reports.",
        previewBadge: "Evaluation Cycle",
        previewMetric: "Weighted Criteria",
      },
      {
        id: "rbac-governance",
        title: "User Roles & Access Scope",
        navNote: "Permission gates across 5 org tiers",
        description:
          "Enforce role-based permissions and strict Region, Zone, District/Woreda, Kebele, and Org-Unit access isolation across every action.",
        previewBadge: "Data Isolation",
        previewMetric: "5 Scope Tiers",
      },
      {
        id: "audit-trail",
        title: "System Logs, Jobs & Manual",
        navNote: "Audit logs, BullMQ queues & 4 locales",
        description:
          "Monitor System Audit Logs and BullMQ queues alongside native English, Amharic, Afaan Oromo, and Tigrigna interactive page manuals.",
        previewBadge: "Governance",
        previewMetric: "Full Traceability",
      },
    ],
  },
];

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: "biometrics",
    title: "Biometric & Face Auth",
    subtitle: "Shift logs & face recognition",
    iconName: "ScanFace",
  },
  {
    id: "banks",
    title: "Finance & Bank Sheets",
    subtitle: "Ledgers, vouchers & transfers",
    iconName: "Landmark",
  },
  {
    id: "tax-pension",
    title: "Tax & Pension Rules",
    subtitle: "7 statutory & HR reports",
    iconName: "FileCheck",
  },
  {
    id: "id-printers",
    title: "CR-80 ID Card Studio",
    subtitle: "Duplex cards with Code-128",
    iconName: "IdCard",
  },
  {
    id: "calendars",
    title: "4 Locales · Dual Calendar",
    subtitle: "EN / AM / OM / TI + ET & GC",
    iconName: "CalendarCheck",
  },
  {
    id: "hosting",
    title: "5-Tier Scoped Access",
    subtitle: "Region to Org-Unit isolation",
    iconName: "Lock",
  },
];

export const ROLE_VOICE_CARDS: RoleVoiceCard[] = [
  {
    id: "hr-director",
    role: "HR Director",
    department: "Civil Service & People Operations",
    quote:
      "Employee dossiers, probation reviews, 7-stage recruitment, and CR-80 ID cards sit inside one centralized registry—ending manual folder chasing across directorates.",
    outcome: "Unified Workforce Registry",
    iconName: "Users",
  },
  {
    id: "finance-lead",
    role: "Finance & Payroll Head",
    department: "Payroll, Accounts & Ledgers",
    quote:
      "Overtime, attendance logs, loans, advances, and day/month back payments flow directly into Payroll Generation, Position Accounts, Journal Vouchers, and Bank Sheets.",
    outcome: "Zero-Reconciliation Payroll",
    iconName: "Landmark",
  },
  {
    id: "dept-manager",
    role: "Department Supervisor",
    department: "Operations & Request Desk",
    quote:
      "All 11 request desks—from leave and delegations to transfers and clearances—route automatically through approval chains with live fiscal balance validation.",
    outcome: "11-Desk Paperless Flow",
    iconName: "ClipboardCheck",
  },
  {
    id: "it-admin",
    role: "IT & Governance Lead",
    department: "Security & System Admin",
    quote:
      "5-tier jurisdictional scoping (Region, Zone, District, Kebele, Org Unit), role permissions, System Logs, and BullMQ job queues keep enterprise data strictly isolated.",
    outcome: "5-Tier Sovereign Control",
    iconName: "ShieldCheck",
  },
];
