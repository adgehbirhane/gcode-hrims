import type { AnnouncementCard, PlatformStackPillar } from "@/types/hrims";

export const PLATFORM_HIGHLIGHTS: AnnouncementCard[] = [
  {
    id: "connected-workforce",
    badge: "Workforce Registry",
    title: "Put Your People Data to Work Across Every Department",
    description:
      "GCode HRIMS connects organizational hierarchies, active dossiers, and position budgets so leadership works from verified facts.",
    href: "/#pillar-hr-data",
    ctaLabel: "Learn More",
    imageSrc: "/images/announcement-1.jpg",
    imageAlt:
      "GCode HRIMS organizational hierarchy and employee directory preview",
  },
  {
    id: "zero-reentry-payroll",
    badge: "HR-to-Payroll Bridge",
    title: "Connect Biometric Attendance Straight to Monthly Payroll",
    description:
      "Daily check-ins, approved overtime, leave deductions, and staff loans flow directly into payroll runs with zero manual re-entry.",
    href: "/#pillar-payroll",
    ctaLabel: "Learn More",
    imageSrc: "/images/announcement-2.jpg",
    imageAlt: "GCode HRIMS biometric attendance and automated payroll summary",
  },
  {
    id: "bilingual-decisions",
    badge: "Executive Insights",
    title: "Make Smarter Decisions with Bilingual Analytics",
    description:
      "Track headcount, retention, and fiscal cycles across English and Amharic interfaces with dual Gregorian and Ethiopian calendars.",
    href: "/#pillar-performance",
    ctaLabel: "Learn More",
    imageSrc: "/images/announcement-3.jpg",
    imageAlt: "GCode HRIMS workforce analytics and dual calendar overview",
  },
];

export const PLATFORM_STACK_PILLARS: PlatformStackPillar[] = [
  {
    id: "pillar-hr-data",
    title: "HR Data & Reporting",
    summary:
      "GCode HRIMS is your single source of truth for employee dossiers, regional organizational trees, official ID badges, and instant workforce reporting.",
    iconName: "Network",
    imageSrc: "/images/stack-hr-data.jpg",
    imageAlt: "GCode HRIMS employee records and organizational hierarchy UI",
    subFeatures: [
      {
        id: "employee-records",
        title: "Employee Records",
        description:
          "Complete digital personnel files covering appointments, education, work history, dependents, and probation reviews.",
        previewBadge: "Digital Dossier",
        previewMetric: "Centralized Registry",
      },
      {
        id: "org-hierarchy",
        title: "Org & Position Hierarchy",
        description:
          "Model ministries, campuses, directorates, and regional-to-district tiers with budgeted headcount controls.",
        previewBadge: "Structure Map",
        previewMetric: "Multi-Tier Scoping",
      },
      {
        id: "automated-reporting",
        title: "Automated Reporting",
        description:
          "Generate instant headcount, demographic, staff turnover, and institutional ID card sheets without manual spreadsheets.",
        previewBadge: "Executive Reports",
        previewMetric: "One-Click Export",
      },
    ],
  },
  {
    id: "pillar-hiring",
    title: "Hiring & Onboarding",
    summary:
      "Find, evaluate, and onboard qualified talent transparently. From annual manpower requests to public job applications and day-one setup.",
    iconName: "Briefcase",
    imageSrc: "/images/stack-hiring.jpg",
    imageAlt: "GCode HRIMS applicant tracking and onboarding pipeline UI",
    subFeatures: [
      {
        id: "manpower-portal",
        title: "Public Careers Portal",
        description:
          "Publish verified institutional vacancies online and give applicants real-time tracking codes without manual calls.",
        previewBadge: "Merit Hiring",
        previewMetric: "Public Portal",
      },
      {
        id: "exam-interview",
        title: "Screening & Scoring",
        description:
          "Record written exam scores, panel interview evaluations, and background checks cleanly in one auditable workflow.",
        previewBadge: "Committee Review",
        previewMetric: "Merit Scoring",
      },
      {
        id: "onboarding-tasks",
        title: "Onboarding Tasks",
        description:
          "Transition selected candidates straight into active employee records, workplace assignments, and official ID issuance.",
        previewBadge: "Day-One Ready",
        previewMetric: "Guided Onboarding",
      },
    ],
  },
  {
    id: "pillar-payroll",
    title: "Payroll, Time & Attendance",
    summary:
      "Capture accurate daily attendance, simplify leave tracking, and run compliant monthly payroll—all from one connected platform.",
    iconName: "Landmark",
    imageSrc: "/images/stack-payroll.jpg",
    imageAlt: "GCode HRIMS biometric attendance and automated payroll UI",
    subFeatures: [
      {
        id: "biometric-time",
        title: "Biometric Time Tracking",
        description:
          "Sync facial recognition, fingerprint terminals, and campus entry gates directly with flexible department shift schedules.",
        previewBadge: "Live Attendance",
        previewMetric: "96.4% On-Time",
      },
      {
        id: "leave-balances",
        title: "Leave & Absence Rules",
        description:
          "Track annual, sick, maternity, and study leave entitlements across fiscal years with automatic balance validation.",
        previewBadge: "Policy Engine",
        previewMetric: "Dual Calendar",
      },
      {
        id: "payroll-automation",
        title: "Payroll Automation",
        description:
          "Calculate monthly salaries, allowances, loans, income tax, and pension contributions—ready for finance approval and bank export.",
        previewBadge: "Monthly Run",
        previewMetric: "Zero Reconciliation",
      },
    ],
  },
  {
    id: "pillar-workflows",
    title: "Workflows & Self-Service",
    summary:
      "Replace paper memos and hallway follow-ups with one self-service desk covering leave, transfers, delegations, loans, and clearances.",
    iconName: "ClipboardCheck",
    imageSrc: "/images/stack-workflows.svg",
    imageAlt: "GCode HRIMS digital leave and multi-step approval workflow UI",
    subFeatures: [
      {
        id: "request-desk",
        title: "Unified Request Desk",
        description:
          "Employees submit leave, overtime, salary advance, transfer, and clearance requests from one consistent portal.",
        previewBadge: "Self-Service",
        previewMetric: "11+ Request Desks",
      },
      {
        id: "approval-routing",
        title: "Multi-Step Approvals",
        description:
          "Route every request automatically across supervisors, department heads, and HR officers with zero skipped steps.",
        previewBadge: "Approval Chain",
        previewMetric: "1-to-N Steps",
      },
      {
        id: "clearance-offboarding",
        title: "Clearance & Offboarding",
        description:
          "Coordinate multi-department clearances across IT, finance, library, and property units before final settlement.",
        previewBadge: "Exit Control",
        previewMetric: "Multi-Unit Sign-Off",
      },
    ],
  },
  {
    id: "pillar-performance",
    title: "Performance & Governance",
    summary:
      "Align staff evaluations with institutional goals while protecting every sensitive personnel and payroll record with strict access control.",
    iconName: "ShieldCheck",
    imageSrc: "/images/stack-performance.svg",
    imageAlt: "GCode HRIMS performance appraisals and governance UI",
    subFeatures: [
      {
        id: "appraisals",
        title: "Performance Appraisals",
        description:
          "Run structured evaluation cycles using weighted criteria and produce official hard-copy appraisal reports.",
        previewBadge: "Evaluation Cycle",
        previewMetric: "Standardized Scoring",
      },
      {
        id: "rbac-governance",
        title: "Role-Based Access Control",
        description:
          "Ensure HR officers, finance teams, and regional bureaus access only the records and actions authorized for their scope.",
        previewBadge: "Data Isolation",
        previewMetric: "70+ Permissions",
      },
      {
        id: "audit-trail",
        title: "Complete Audit Visibility",
        description:
          "Maintain an immutable record of every approval, salary adjustment, and profile change across the organization.",
        previewBadge: "Accountability",
        previewMetric: "Full Traceability",
      },
    ],
  },
];
