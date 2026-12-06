import type { BlogPost } from "@/types/hrims";

export const BLOG_CATEGORIES = [
  "All",
  "HR Operations",
  "Biometrics & Time",
  "Payroll & Compliance",
  "Governance",
] as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "multilayer-hrm-headquarters-to-branch-and-campus",
    title:
      "gCODE Multilayer HRIMS: From Headquarters to Branch, Campus & Directorate",
    excerpt:
      "How our First Cohort Internship and engineering teams built a centralized multi-layer HRIMS covering recruitment to retirement across regional, zonal, woreda, and sector institutions.",
    category: "Governance",
    publishedAt: "December 04, 2026",
    readTime: "6 min read",
    author: "gCODE Technologies Engineering",
    imageSrc: "/images/announcement-org.svg",
    imageAlt:
      "gCODE Multilayer HRIMS connecting head office, branches, and campuses",
    highlights: [
      "Engineered for universities and government civil service bodies across Region, Zone, Woreda, and Sector levels",
      "Full lifecycle coverage: Recruitment, Employee Records, Transfers, Leave, Performance, Attendance, Finance, Payroll, Delegations, Clearances & Termination",
      "Born in collaboration with the First Cohort of the gCODE Technologies Internship Program—five engineering teams solving real institutional challenges",
    ],
    sections: [
      {
        heading: "Why Conventional Single-Org HR Tools Fall Short",
        paragraphs: [
          "Unlike conventional HRM tools built for a single flat office, civil service institutions, universities, and multi-branch enterprises operate across layered organizational trees—headquarters, campuses, regional bureaus, zones, woredas, and directorates.",
          "gCODE Multilayer HRIMS delivers a flexible, authority-scoped architecture that streamlines employee administration across the entire lifecycle, from recruitment to retirement—reducing paperwork while improving institutional governance.",
        ],
      },
      {
        heading: "Spotlighting the gCODE Technologies First Cohort Milestone",
        paragraphs: [
          "During our three-month First Cohort Internship Program, five dedicated teams collaborated with gCODE Technologies mentors on real software challenges. Highlighted among those initiatives was the Multilayer HRM architecture unifying Recruitment, Employee Management, Transfers, Leave, Performance, Multi-Modal Attendance (manual, Ashara fingerprint, and face recognition), Finance, Payroll (advances, back payments, overtime), Delegations, Clearances, Terminations, and Centralized Reporting.",
          "Less Paperwork. More Efficiency. Better Governance—built to shape institutional digital infrastructure today.",
        ],
      },
    ],
  },
  {
    slug: "unified-hrims-for-public-institutions",
    title: "Eliminating Paper Bottlenecks Across Multi-Tier Establishments",
    excerpt:
      "How civil service commissions and multi-campus institutions replace fragmented spreadsheets and manual files with a single audited gCODE HRIMS dossier.",
    category: "HR Operations",
    publishedAt: "November 18, 2026",
    readTime: "4 min read",
    author: "gCODE HRIMS Product Team",
    imageSrc: "/images/hero-desktop-employee-profile.png",
    imageAlt:
      "gCODE HRIMS organizational hierarchy and workforce directory dashboard",
    highlights: [
      "5-tier hierarchy scoping: Region, Zone, District, Kebele, and Organization Unit",
      "Unified 11-desk self-service covering Leave, Overtime, Loans, Transfers, Back Payments & Clearances",
      "Duplex CR-80 staff ID card studio with custom templates, official seals & Code-128 barcodes",
    ],
    sections: [
      {
        heading: "Why Fragmented HR Spreadsheets Break Down at Scale",
        paragraphs: [
          "When ministries, public universities, or regional bureaus grow across dozens of directorates and sector units, maintaining employee records in isolated folders creates silent errors. Duplicate IDs, outdated grade steps, and unverified headcount counts delay critical promotion and budget decisions.",
          "gCODE HRIMS models Sector Types, Sectors, Departments, Cost Centers, Workplaces, and Job Titles inside one authoritative personnel registry—paired with probation reviews and duplex Code-128 ID card printing.",
        ],
      },
      {
        heading: "11 Self-Service Request Desks in One Approval Architecture",
        paragraphs: [
          "Instead of passing paper folders between offices, employees and supervisors initiate Leave, Overtime, Position Change, Transfer, Delegation, Termination, Clearance, Salary Advance, Back Payment, Discipline, and Loan requests inside a single Request Desk.",
          "Every request flows through configurable 1-to-N approval chains with fiscal balance checks, participation-scoped unit clearances, and immutable step timestamps.",
        ],
      },
    ],
  },
  {
    slug: "biometric-attendance-to-payroll-automation",
    title:
      "Connecting Biometric Attendance & HR Inputs Straight to Double-Entry Finance",
    excerpt:
      "Eliminate month-end CSV exports by streaming shift logs, face recognition checks, loans, advances, and day/month back payments directly into Payroll Generation and Ledgers.",
    category: "Biometrics & Time",
    publishedAt: "November 04, 2026",
    readTime: "5 min read",
    author: "gCODE Engineering",
    imageSrc: "/images/stack-payroll.svg",
    imageAlt:
      "gCODE HRIMS biometric attendance and automated payroll summary interface",
    highlights: [
      "Daily attendance monitoring with shift configurations, device terminals & facial recognition checks",
      "Dedicated Finance HR Inputs queue syncing Overtime, Attendance, Penalties, Loans, Advances & Back Payments",
      "Double-entry Chart of Accounts, Position Accounts, General Ledgers, Journal Vouchers & Bank Payroll exports",
    ],
    sections: [
      {
        heading: "Bridging Daily Attendance and Finance Without Double Entry",
        paragraphs: [
          "Many institutions install biometric terminals only to fall back on manual spreadsheet tallies at month end. Whenever attendance logs or back-payment adjustments are re-typed into payroll sheets, calculation disputes and delays follow.",
          "gCODE HRIMS separates initiation from settlement cleanly: staff and supervisors submit Overtime, Loans, Salary Advances, or Back Payments inside the Request Desk, while Finance inspects approved records inside HR Inputs before generating payroll.",
        ],
      },
      {
        heading: "Payroll Cycles Backed by Double-Entry Accounting",
        paragraphs: [
          "Once approved inputs are locked, Payroll Generation calculates gross pay, income tax brackets, pension remittances, and deductions across Position Accounts—feeding General & Subsidiary Ledgers, Journal Vouchers, and bank-ready Payroll Sheets processed reliably via BullMQ queues.",
        ],
      },
    ],
  },
  {
    slug: "dual-calendar-and-localization-in-hrims",
    title:
      "Engineering 4-Language Localization & Dual Ethiopian/Gregorian Calendars",
    excerpt:
      "Inside gCODE HRIMS support for English, Amharic, Afaan Oromo, and Tigrigna alongside exact Ethiopian and Gregorian fiscal calendar alignment.",
    category: "Payroll & Compliance",
    publishedAt: "October 22, 2026",
    readTime: "4 min read",
    author: "gCODE Platform Architecture",
    imageSrc: "/images/announcement-locales.svg",
    imageAlt: "gCODE HRIMS dual calendar and bilingual operations preview",
    highlights: [
      "4 complete application & manual locales: English, Amharic (አማርኛ), Afaan Oromo, and Tigrigna",
      "Synchronized Ethiopian and Gregorian date engines for Fiscal Years, Leave Entitlements & Probation Dates",
      "7 printable institutional reports covering Employee, Leave, Income Tax, Pension, Payroll Sheet, Bank Payroll & Performance",
    ],
    sections: [
      {
        heading: "Calendar Precision Without Manual Conversion Errors",
        paragraphs: [
          "Public sector HR teams frequently convert dates manually between Gregorian timestamps and Ethiopian fiscal calendars for hire dates, probation milestones, and leave entitlements. Even a one-day boundary mismatch shifts back-payment proration or leave balances.",
          "gCODE HRIMS builds dual-calendar awareness into core models and day/month matching windows—so officers manage contracts, fiscal years, and statutory payroll reports across 4 languages cleanly.",
        ],
      },
    ],
  },
  {
    slug: "sovereign-on-premise-vs-managed-cloud",
    title:
      "5-Tier Scoped Governance, 7-Stage Hiring & Sovereign HRIMS Deployment",
    excerpt:
      "How public bodies and enterprises combine a public Careers Portal, 5-level jurisdictional isolation, audit logs, and sovereign on-premise hosting.",
    category: "Governance",
    publishedAt: "October 09, 2026",
    readTime: "5 min read",
    author: "gCODE Infrastructure Advisory",
    imageSrc: "/images/integrations-ecosystem.svg",
    imageAlt:
      "gCODE HRIMS sovereign server, cloud, and biometric ecosystem diagram",
    highlights: [
      "Standalone Public Careers Portal supporting open vacancy search and live applicant status tracking",
      "7-stage internal pipeline: Manpower Requests, Vacancies, Applications, Bulk Paper Exams, Interviews, Background Checks & Onboarding",
      "5 user-level data scopes (Region, Zone, District, Kebele, Org Unit) backed by System Logs & Interactive Guides",
    ],
    sections: [
      {
        heading: "Merit-Driven Recruitment Meets Public Self-Service",
        paragraphs: [
          "Instead of juggling email attachments or physical drop-boxes, gCODE HRIMS separates a clean public Careers Portal from internal committee evaluation. Exam boards record paper exam scores in bulk, log interview panel scoring, and track background checks before seamlessly converting selected candidates into onboarded staff.",
        ],
      },
      {
        heading: "Zero-Drift Security & Sovereign Infrastructure",
        paragraphs: [
          "Whether deployed on institutional servers or private cloud, route guards, sidebar permissions, and 5-tier user-level scopes share one single navigation tree—backed by immutable System Logs and on-screen interactive user manuals.",
        ],
      },
    ],
  },
];
