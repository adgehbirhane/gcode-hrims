import type { TopNavItem } from "@/types/hrims";

export const SITE_CONFIG = {
  brandName: "GCode HRIMS",
  companyName: "GCode Technologies",
  tagline: "Human Resource Information Management System",
  description:
    "GCode Technologies Human Resource Information Management System (GCode HRIMS) simplifies workforce administration, biometric attendance, approvals, and payroll for public institutions and enterprises.",
  email: "info@gcodetechnologies.com",
  salesEmail: "solutions@gcodetechnologies.com",
  phone: "+251 11 000 0000",
  location: "Addis Ababa, Ethiopia",
} as const;

export const TOP_NAV_ITEMS: TopNavItem[] = [
  {
    id: "solutions",
    label: "Solutions",
    layout: "mega",
    leftTitle: "Solutions Overview",
    subSectionLabel: "Sub Modules",
    leftItems: [
      {
        label: "Core Edition (Standard)",
        href: "/pricing",
        description: "Essential HR records & payroll suite for agencies",
        icon: "Layers",
      },
      {
        label: "Enterprise Sovereign (30-Day Trial)",
        href: "/pricing",
        description: "Multi-tier ministry deployment with scoped portals",
        icon: "Building2",
      },
      {
        label: "Biometric Attendance Sync",
        href: "/#pillar-payroll",
        description: "Live shift logs, tardiness & overtime aggregation",
        icon: "ScanFace",
      },
      {
        label: "System Connectors & API",
        href: "/#integrations",
        description: "Connect GCode HRIMS with payroll, ERP & ID systems",
        icon: "Network",
      },
      {
        label: "Workflow Automation",
        href: "/#pillar-workflows",
        description: "Configurable multi-level leave & clearance routing",
        icon: "Sparkles",
      },
      {
        label: "App & Rule Builder",
        href: "/#pillar-hr-data",
        description: "Tailor custom approval forms & policy rules",
        badge: "NEW",
        icon: "ClipboardCheck",
      },
    ],
    columns: [
      {
        heading: "People Management",
        description:
          "Centralized civil service & enterprise employee registries.",
        href: "/#pillar-hr-data",
        icon: "Users",
        items: [
          {
            label: "HR Administration",
            href: "/#pillar-hr-data",
            description: "Simplify civil service & enterprise staff files.",
          },
          {
            label: "Employee Management",
            href: "/#pillar-hr-data",
            description: "Org hierarchy, grade steps & appointment history.",
          },
          {
            label: "Reporting & Analytics",
            href: "/#pillar-hr-data",
            description: "Instant headcount, establishment & audit briefs.",
          },
          {
            label: "Official ID Card Engine",
            href: "/#pillar-hr-data",
            description: "QR-verified institutional staff credentials.",
          },
        ],
      },
      {
        heading: "Talent Management",
        description:
          "Recruit and onboard qualified candidates with structured ATS.",
        href: "/#pillar-hiring",
        icon: "Briefcase",
        items: [
          {
            label: "Recruitment & ATS",
            href: "/#pillar-hiring",
            description: "Public portal, exam scoring & merit shortlists.",
          },
          {
            label: "Guided Onboarding",
            href: "/#pillar-hiring",
            description: "Document checklists, oaths & workstation setup.",
          },
          {
            label: "Approvals & Request Desk",
            href: "/#pillar-workflows",
            description: "Multi-level leave, transfer & clearance workflows.",
          },
        ],
      },
      {
        heading: "Compensation & Time",
        description: "Automated gross-to-net payroll, biometric time & leave.",
        href: "/#pillar-payroll",
        icon: "Clock",
        items: [
          {
            label: "Leave Management",
            href: "/#pillar-payroll",
            description: "Accruals, statutory holidays & balance tracking.",
          },
          {
            label: "Biometric Time Tracking",
            href: "/#pillar-payroll",
            description: "Shift enforcement & ZKTeco/device sync logs.",
          },
          {
            label: "Payroll Automation",
            href: "/#pillar-payroll",
            description: "Tax brackets, pension remittances & bank sheets.",
          },
        ],
      },
      {
        heading: "Performance & Culture",
        description:
          "Align appraisals, competency growth & workforce accountability.",
        href: "/#pillar-performance",
        icon: "Award",
        items: [
          {
            label: "Performance Appraisals",
            href: "/#pillar-performance",
            description: "Semi-annual KPI cycles & committee moderation.",
          },
          {
            label: "Training & Capacity",
            href: "/#pillar-performance",
            description: "Certification tracking & skill-gap planning.",
          },
          {
            label: "Disciplinary & Compliance",
            href: "/#pillar-workflows",
            description: "Grievance documentation & audit-ready history.",
          },
          {
            label: "Workforce Surveys",
            href: "/#pillar-performance",
            description: "Pulse feedback & institutional engagement metrics.",
          },
        ],
      },
    ],
  },
  {
    id: "why-hrims",
    label: "Why GCode HRIMS",
    layout: "mega",
    leftTitle: "Why GCode HRIMS Overview",
    subSectionLabel: "Institutional Scope",
    leftItems: [
      {
        label: "Core Edition (Standard)",
        href: "/pricing",
        description: "Rapid rollout for single ministries & enterprises",
        icon: "Layers",
      },
      {
        label: "Enterprise Sovereign Suite",
        href: "/pricing",
        description: "Multi-bureau hierarchy & data sovereignty",
        icon: "ShieldCheck",
      },
      {
        label: "On-Premise or Cloud Hosting",
        href: "/contact",
        description: "Deploy on private government infrastructure or cloud",
        icon: "Lock",
      },
    ],
    columns: [
      {
        heading: "Our Institutions",
        description:
          "Measurable impact across public & enterprise deployments.",
        href: "/#roi",
        icon: "Landmark",
        items: [
          {
            label: "Operational Value & ROI",
            href: "/#roi",
            description: "See verified payroll & HR cycle time savings.",
          },
          {
            label: "Connected Ecosystem",
            href: "/#ecosystem",
            description: "Unified data flow across finance, HR & regions.",
          },
        ],
      },
      {
        heading: "Sector Solutions",
        description: "Tailored configuration for your institutional mandate.",
        href: "/#ecosystem",
        icon: "MapPinned",
        items: [
          {
            label: "Federal Ministries & Agencies",
            href: "/#ecosystem",
            description: "Hierarchical civil service establishment control.",
          },
          {
            label: "Public Universities & Institutes",
            href: "/#ecosystem",
            description: "Academic rank, sabbatical & multi-campus payroll.",
          },
          {
            label: "Regional & Woreda Bureaus",
            href: "/#ecosystem",
            description: "Distributed branch scoping with central oversight.",
          },
          {
            label: "State-Owned Enterprises",
            href: "/#ecosystem",
            description: "Shift rosters, commercial payroll & compliance.",
          },
        ],
      },
      {
        heading: "Stakeholder Solutions",
        description: "Built specifically for every decision-maker's workflow.",
        href: "/#roles",
        icon: "GraduationCap",
        items: [
          {
            label: "HR Directors & Officers",
            href: "/#roles",
            description: "Zero paper dossiers & instant personnel lookup.",
          },
          {
            label: "Finance & Payroll Leads",
            href: "/#roles",
            description: "Bank transfer files & reconciled ledger outputs.",
          },
          {
            label: "Commissioners & Executives",
            href: "/#roles",
            description: "Live headcount, vacancy & payroll executive briefs.",
          },
          {
            label: "IT & Security Teams",
            href: "/#roles",
            description: "Role-based access, encryption & audit logging.",
          },
        ],
      },
      {
        heading: "Switch to GCode HRIMS",
        description: "Structured migration from spreadsheets or legacy HR.",
        href: "/about#methodology",
        icon: "TrendingUp",
        items: [
          {
            label: "4-Phase Implementation",
            href: "/about#methodology",
            description: "Predictable 4-stage onboarding with zero downtime.",
          },
          {
            label: "Book a Guided Walkthrough",
            href: "/contact",
            description: "Consult GCode Technologies implementation leads.",
          },
        ],
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    layout: "mega",
    leftTitle: "Resources Overview",
    subSectionLabel: "Documentation & Tools",
    leftItems: [
      {
        label: "Cost & Plan Estimator",
        href: "/pricing#estimator",
        description: "Estimate tier fit by headcount & active sites",
        badge: "TOOL",
        icon: "BarChart3",
      },
      {
        label: "Platform Architecture Brief",
        href: "/#platform",
        description: "Explore all core GCode HRIMS pillars & modules",
        icon: "FileCheck",
      },
      {
        label: "Biometric Hardware Guide",
        href: "/#integrations",
        description: "Supported terminals & attendance sync protocols",
        icon: "ScanFace",
      },
      {
        label: "Implementation Readiness",
        href: "/about#methodology",
        description: "Checklist for civil service & enterprise rollout",
        icon: "CheckCircle2",
      },
    ],
    columns: [
      {
        heading: "Solution Briefs",
        description: "Detailed walk-throughs of GCode HRIMS capabilities.",
        href: "/#spotlight",
        icon: "Layers",
        items: [
          {
            label: "Unified Command Center",
            href: "/#spotlight",
            description: "Live approval inbox, alerts & workforce metrics.",
          },
          {
            label: "Recruitment to Retire Flow",
            href: "/#pillar-hiring",
            description: "End-to-end civil & enterprise lifecycle tracking.",
          },
        ],
      },
      {
        heading: "Deployment Guides",
        description: "How institutions launch cleanly on GCode HRIMS.",
        href: "/about#methodology",
        icon: "ClipboardCheck",
        items: [
          {
            label: "Legacy Data Migration",
            href: "/about#methodology",
            description: "Import clean employee & salary history safely.",
          },
          {
            label: "Payroll Rule Localization",
            href: "/#pillar-payroll",
            description: "Configure tax, pension & allowance formulas.",
          },
        ],
      },
      {
        heading: "Procurement & Security",
        description: "Compliance, hosting & governance specifications.",
        href: "/about",
        icon: "ShieldCheck",
        items: [
          {
            label: "Security & Audit Trails",
            href: "/about",
            description: "Immutable action history & scoped permissions.",
          },
          {
            label: "Hosting Options",
            href: "/pricing",
            description: "On-premise sovereign servers or managed cloud.",
          },
        ],
      },
      {
        heading: "Support & FAQs",
        description: "Common technical and licensing questions answered.",
        href: "/#faq",
        icon: "Globe",
        items: [
          {
            label: "Frequently Asked Questions",
            href: "/#faq",
            description: "Licensing, biometric support & training SLA.",
          },
          {
            label: "Speak with Sales",
            href: "/contact",
            description: "Request tailored RFP & technical scope.",
          },
        ],
      },
    ],
  },
  {
    id: "company",
    label: "Company",
    layout: "compact",
    leftTitle: "GCode Technologies",
    leftItems: [
      {
        label: "Core & Sovereign Editions",
        href: "/pricing",
        description: "Compare deployment packages by institutional scale",
        icon: "Layers",
      },
      {
        label: "Interactive Demo Session",
        href: "/contact",
        description: "Schedule a tailored walkthrough with engineers",
        icon: "CalendarCheck",
      },
      {
        label: "Enterprise Partnership",
        href: "/contact",
        description: "Collaborate with GCode Technologies on large rollouts",
        icon: "Building2",
      },
    ],
    columns: [
      {
        heading: "Organization",
        items: [
          {
            label: "About Us",
            href: "/about",
            description: "Learn more about GCode Technologies & our mission.",
          },
          {
            label: "Our Principles & Story",
            href: "/about",
            description: "Why we engineered a dedicated institutional HRIMS.",
          },
          {
            label: "4-Phase Methodology",
            href: "/about#methodology",
            description: "From discovery & data cleansing to go-live support.",
          },
          {
            label: "Plans & Licensing",
            href: "/pricing",
            description: "Transparent institutional tiers with clear SLAs.",
          },
          {
            label: "Contact Us",
            href: "/contact",
            description: "Connect with our implementation & sales experts.",
          },
        ],
      },
    ],
  },
  {
    id: "pricing",
    label: "Pricing",
    href: "/pricing",
  },
];

export const TRUST_SECTORS = [
  "Federal Ministries",
  "Civil Service Commissions",
  "Public Universities",
  "Regional Bureaus",
  "Zonal Administrations",
  "Woreda & District Offices",
  "Teaching Hospitals",
  "Research Institutes",
  "Public Utilities",
  "State-Owned Enterprises",
] as const;

export const FOOTER_COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "About GCode Technologies", href: "/about" },
      { label: "Why GCode HRIMS", href: "/#roi" },
      { label: "Pricing & Plans", href: "/pricing" },
      { label: "Implementation Path", href: "/about#methodology" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Our Platform",
    links: [
      { label: "Platform Overview", href: "/#platform" },
      { label: "HR Data & Reporting", href: "/#pillar-hr-data" },
      { label: "Hiring & Onboarding", href: "/#pillar-hiring" },
      { label: "Payroll & Biometrics", href: "/#pillar-payroll" },
      { label: "Workflows & Approvals", href: "/#pillar-workflows" },
      { label: "Performance & Governance", href: "/#pillar-performance" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Ecosystem & Integrations", href: "/#ecosystem" },
      { label: "Role Perspectives", href: "/#roles" },
      { label: "Frequently Asked Questions", href: "/#faq" },
      { label: "Get a Live Demo", href: "/contact" },
    ],
  },
] as const;
