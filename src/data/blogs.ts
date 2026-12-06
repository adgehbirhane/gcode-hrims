import type { BlogPost } from "@/types/hrims";

export const BLOG_CATEGORIES = [
  "All",
  "Biometrics & Time",
  "Payroll & Compliance",
] as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "biometric-attendance-to-payroll-automation",
    title:
      "From Raw Biometric Punches to Double-Entry Payroll: Designing Audit-Proof Time-to-Ledger Pipelines",
    excerpt:
      "Why streaming fingerprint and face-recognition logs straight into payroll fails at scale—and how staging queues, immutable HR inputs, and double-entry accounting prevent month-end reconciliation drift.",
    category: "Biometrics & Time",
    publishedAt: "December 04, 2026",
    readTime: "7 min read",
    author: "gCODE Technologies Engineering",
    imageSrc: "/images/stack-payroll.svg",
    imageAlt:
      "Architecture diagram showing biometric attendance normalization flowing into finance inputs and double-entry payroll ledgers",
    highlights: [
      "Normalize raw biometric device events through shift-window and grace-period rules before touching payroll",
      "Decouple HR approvals from financial settlement using an inspectable Finance HR Inputs staging queue",
      "Make payroll generation idempotent with deterministic batch keys and background job queues (BullMQ)",
      "Back every pay component with double-entry Position Accounts, General Ledgers, and immutable Journal Vouchers",
    ],
    sections: [
      {
        heading: "Lesson 1: Raw Device Events Are Not Payroll Facts",
        paragraphs: [
          "A common architectural mistake in attendance systems is treating raw biometric terminal logs as finalized payroll data. In real institutions, employees tap twice by mistake, terminals buffer offline punches during power outages and flush them in bursts, and night shifts cross midnight boundaries.",
          "Before finance ever sees an attendance figure, a dedicated normalization layer must evaluate each punch against assigned shift schedules, grace periods, approved leave records, and holiday calendars—producing explicit daily states (Present, Late, Half-Day, Absent, or Overtime) with a traceable link back to the original device event.",
        ],
      },
      {
        heading: "Lesson 2: Decouple HR Initiation from Financial Settlement",
        paragraphs: [
          "When HR approval workflows directly mutate payroll tables, auditors lose visibility into what changed and why. A far cleaner boundary is an explicit staging queue between HR operations and Finance: employees and supervisors initiate Overtime, Salary Advances, Loans, or Back Payments inside the Request Desk, and multi-step approvers sign off on the operational validity.",
          "Only approved records enter the Finance HR Inputs queue. There, finance officers verify fiscal impact, hold or adjust disputed entries, and freeze the exact input snapshot for a payroll period—guaranteeing that late approvals never silently alter an already-audited payroll run.",
        ],
      },
      {
        heading: "Lesson 3: Make Payroll Runs Idempotent and Queue-Driven",
        paragraphs: [
          "Calculating gross salary, progressive income tax brackets, pension remittances, loan installments, and prorated day/month back payments across thousands of staff in a single synchronous HTTP request invites timeouts and partial writes. Offloading Payroll Generation to background workers (such as BullMQ) keeps the interface responsive and allows structured progress tracking.",
          "Equally important is idempotency: every payroll batch and adjustment row should carry a deterministic period-and-input key. If a worker retries after a transient database error, already-settled deductions or advances are never applied twice.",
        ],
      },
      {
        heading: "Lesson 4: Close the Loop with Double-Entry Ledgers",
        paragraphs: [
          "Payroll should not end as an isolated CSV export. By mapping earning codes, statutory tax liabilities, pension payables, and net bank transfers to Position Accounts inside a double-entry Chart of Accounts, every finalized payroll run automatically generates balanced General Ledger entries and Journal Vouchers—eliminating month-end manual reconciliation between HR and Finance.",
        ],
      },
    ],
  },
  {
    slug: "dual-calendar-and-localization-in-hrims",
    title:
      "Engineering Dual Ethiopian & Gregorian Calendars Alongside 5-Tier Institutional Governance",
    excerpt:
      "Practical architecture lessons from building a 4-language HR platform that reconciles 13-month Pagume fiscal boundaries, prorated pay formulas, and strict multi-tier data isolation.",
    category: "Payroll & Compliance",
    publishedAt: "November 18, 2026",
    readTime: "8 min read",
    author: "gCODE Platform Architecture",
    imageSrc: "/images/announcement-locales.svg",
    imageAlt:
      "Dual Ethiopian and Gregorian calendar engine paired with four-language localization and multi-tier institutional governance",
    highlights: [
      "Persist canonical UTC timestamps while resolving Ethiopian (13-month) and Gregorian boundaries in domain helpers",
      "Prevent off-by-one proration errors across Pagume (5 or 6 days), probation milestones, and leave accrual windows",
      "Enforce 5-tier organizational isolation (Region, Zone, District, Kebele, Org Unit) inside backend queries, not UI filters",
      "Drive routes, sidebar visibility, audit logs, and multilingual guides from one shared capability registry",
    ],
    sections: [
      {
        heading:
          "Lesson 1: UI Date Formatting Is Not Dual-Calendar Engineering",
        paragraphs: [
          "Converting dates only at display time works for simple timestamps, but it breaks down immediately in civil service HR and finance. Leave entitlements, probation completion checks, fiscal year closes, and statutory pension filings often follow the 13-month Ethiopian calendar while banking integrations, server logs, and international contracts run on Gregorian dates.",
          "The reliable pattern is to store one unambiguous canonical UTC instant in the database, then pass it through deterministic calendar resolvers whenever the domain asks a calendar-dependent question—such as which fiscal month owns a transaction or when a 90-day probation window closes.",
        ],
      },
      {
        heading:
          "Lesson 2: Handle Pagume and Prorated Back Payments Explicitly",
        paragraphs: [
          "The 13th Ethiopian month (Pagume) lasts five days in ordinary years and six days in leap years. Naive formulas that assume 30-day uniform months or hardcode 12-month loops produce subtle off-by-one discrepancies in day/month back-payment proration and leave carry-over.",
          "Treating calendar windows as first-class tested domain primitives—covering exact day counts, leap-year boundaries, and overlap checks between retroactive promotion dates and closed payroll periods—ensures officers in English, Amharic, Afaan Oromo, and Tigrigna see identical financial outcomes regardless of which calendar mode they work in.",
        ],
      },
      {
        heading: "Lesson 3: Enforce 5-Tier Governance at the Query Layer",
        paragraphs: [
          "Public institutions and multi-campus organizations rarely fit a flat single-tenant model. Authority flows through layered jurisdictions—Region, Zone, District, Kebele, and Organization Unit—where a regional auditor needs aggregate visibility across zones while a district officer may act only on their assigned unit.",
          "Hiding rows or buttons in the frontend is never security. Every API handler, search query, and report generator must derive the caller's effective scope on the server and inject hierarchical predicates directly into the data-access layer, ensuring zero cross-tier data leakage even under crafted requests.",
        ],
      },
      {
        heading:
          "Lesson 4: Keep Permissions, Navigation, and Docs in One Registry",
        paragraphs: [
          "In large enterprise platforms, route guards, sidebar menus, and user documentation frequently drift apart as modules evolve. Defining modules, required capabilities, and help topics in a single shared registry ensures that disabling a capability hides its menu link, blocks its API endpoint, logs the action consistently, and scopes interactive on-screen guides automatically.",
        ],
      },
    ],
  },
];
