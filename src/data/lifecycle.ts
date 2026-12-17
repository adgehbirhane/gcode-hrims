import type { LifecycleStage, LifecycleStageScreenshot } from "@/types/hrims";

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    step: 1,
    id: "recruitment",
    title: "Recruitment Management",
    phase: "Talent Acquisition & Setup",
    summary:
      "Plan institutional staffing needs, publish verified vacancies, shortlist applicants fairly, and onboard selected hires.",
    iconName: "UserPlus",
    items: [
      "Workforce Planning",
      "Job Requisition",
      "Vacancy Announcement",
      "Application Management",
      "Shortlisting",
      "Interview & Selection",
      "Offer & Onboarding",
    ],
    analyticsFocus: "Recruitment Reports",
  },
  {
    step: 2,
    id: "attendance-management",
    title: "Attendance Management",
    phase: "Workforce Operations",
    summary:
      "Unify manual entry, fingerprint (Ashara) terminals, and face-recognition gates with shift rules and exception handling.",
    iconName: "ScanFace",
    items: [
      "Manual Attendance",
      "Ashara Attendance",
      "Face Recognition Attendance",
      "Attendance Analytics",
      "Exception Handling",
    ],
    analyticsFocus: "Attendance Reports",
  },
  {
    step: 3,
    id: "leave-management",
    title: "Leave Management",
    phase: "Workforce Operations",
    summary:
      "Automate annual, sick, maternity, and study leave requests against real-time entitlements and dual calendars.",
    iconName: "CalendarCheck",
    items: [
      "Leave Request",
      "Leave Approval",
      "Leave Balance Management",
      "Leave Calendar",
      "Leave History",
    ],
    analyticsFocus: "Leave Balance Reports",
  },
  {
    step: 4,
    id: "performance-management",
    title: "Performance Management",
    phase: "Workforce Operations",
    summary:
      "Align institutional mandates with goal setting, structured evaluations, 360° feedback, and improvement plans.",
    iconName: "TrendingUp",
    items: [
      "Goal Setting",
      "Performance Evaluation",
      "360° Feedback",
      "Appraisal",
      "Performance Improvement Plan",
    ],
    analyticsFocus: "Performance Reports",
  },
  {
    step: 5,
    id: "transfer-management",
    title: "Transfer Management",
    phase: "Workforce Operations",
    summary:
      "Route inter-unit, branch, and regional transfer requests through multi-tier approvals while preserving service history.",
    iconName: "ArrowLeftRight",
    items: [
      "Transfer Request",
      "Approval Workflow",
      "Inter-Unit / Level Transfer",
      "Transfer History Tracking",
    ],
    analyticsFocus: "Mobility Reports",
  },
  {
    step: 6,
    id: "delegation-management",
    title: "Delegation Management",
    phase: "Workforce Operations",
    summary:
      "Assign temporary acting authority across positions with defined authority levels, active dates, and full monitoring.",
    iconName: "UsersRound",
    items: [
      "Delegate Assignment",
      "Authority Levels",
      "Delegation Period",
      "Delegation Monitoring",
    ],
    analyticsFocus: "Acting Coverage Logs",
  },
  {
    step: 7,
    id: "loan-management",
    title: "Loan Management",
    phase: "Payroll, Care & Compliance",
    summary:
      "Manage staff loan applications, policy eligibility checks, approval workflows, and automated monthly installment schedules.",
    iconName: "Banknote",
    items: [
      "Loan Application",
      "Advance Payment",
      "Policy Eligibility Check",
      "Approval Routing",
      "Repayment Schedule",
      "Installment Tracking",
    ],
    analyticsFocus: "Loan Recovery Reports",
  },
  {
    step: 8,
    id: "complaint-management",
    title: "Complaint Management",
    phase: "Payroll, Care & Compliance",
    summary:
      "Provide a structured, confidential channel for staff grievances, case assignment, mediation, and timely resolution tracking.",
    iconName: "MessageSquareWarning",
    items: [
      "Complaint Submission",
      "Case Assignment",
      "Review & Mediation",
      "Resolution Tracking",
      "Confidential History",
    ],
    analyticsFocus: "Case Resolution Metrics",
  },
  {
    step: 9,
    id: "discipline-management",
    title: "Discipline Management",
    phase: "Payroll, Care & Compliance",
    summary:
      "Document workplace incidents, formal notices, committee hearings, sanctions, and appeals in full civil service compliance.",
    iconName: "Scale",
    items: [
      "Incident Logging",
      "Notice & Hearing",
      "Committee Review",
      "Sanction & Appeal",
      "Compliance Record",
    ],
    analyticsFocus: "Disciplinary Audit",
  },
  {
    step: 10,
    id: "payroll-management",
    title: "Payroll Management",
    phase: "Payroll, Care & Compliance",
    summary:
      "Process salaries, advances, prorated back payments, overtime, statutory deductions, and payslips without manual re-entry.",
    iconName: "Wallet",
    items: [
      "Salary Processing",
      "Salary Advance",
      "Back Payment",
      "Overtime Calculation",
      "Deductions",
      "Payslip Generation",
    ],
    analyticsFocus: "Payroll Reports",
  },
  {
    step: 11,
    id: "clearance-management",
    title: "Clearance Management",
    phase: "Exit & Closure",
    summary:
      "Coordinate sequential sign-offs across IT, Finance, Property, and Supervisors before any separation finalizes.",
    iconName: "ClipboardCheck",
    items: [
      "Clearance Initiation",
      "Department Clearance",
      "Asset Clearance",
      "Final Clearance Approval",
    ],
    analyticsFocus: "Clearance Tracker",
  },
  {
    step: 12,
    id: "termination-management",
    title: "Retirement & Termination",
    phase: "Exit & Closure",
    summary:
      "Manage resignations, retirements, and terminations through exit interviews, final settlement, record archiving, and post-employment support.",
    iconName: "DoorOpen",
    items: [
      "Resignation Management",
      "Retirement Management",
      "Termination Process",
      "Exit Interview",
      "Final Settlement",
      "Benefits Settlement",
      "Record Closure & Archive",
      "Post-Employment Support",
    ],
    analyticsFocus: "Turnover Reports",
  },
];

export const LIFECYCLE_SCREENSHOTS: Record<
  string,
  readonly LifecycleStageScreenshot[]
> = {
  recruitment: [
    {
      src: "/images/emp-lifecycle/recruitment/01-vacancies-overview.png",
      title: "Vacancies Registry",
    },
    {
      src: "/images/emp-lifecycle/recruitment/02-create-vacancy-modal.png",
      title: "Create Vacancy Workflow",
    },
    {
      src: "/images/emp-lifecycle/recruitment/03-job-applications.png",
      title: "Applicant Pipeline & Screening",
    },
    {
      src: "/images/emp-lifecycle/recruitment/04-interviews-schedule.png",
      title: "Panel Interview Schedule",
    },
    {
      src: "/images/emp-lifecycle/recruitment/05-manpower-notifier.png",
      title: "Manpower Shortage Notifier",
    },
  ],
  "attendance-management": [
    {
      src: "/images/emp-lifecycle/attendance-management/01-attendance-logs.png",
      title: "Daily Attendance Logs",
    },
    {
      src: "/images/emp-lifecycle/attendance-management/02-manual-attendance-entry.png",
      title: "Manual Punch & Exception Entry",
    },
    {
      src: "/images/emp-lifecycle/attendance-management/03-shift-configurations.png",
      title: "Shift Rules & Grace Periods",
    },
    {
      src: "/images/emp-lifecycle/attendance-management/04-attendance-analytics.png",
      title: "Attendance Analytics Dashboard",
    },
    {
      src: "/images/emp-lifecycle/attendance-management/05-working-days-config.png",
      title: "Working Calendar & Schedule Rules",
    },
  ],
  "leave-management": [
    {
      src: "/images/emp-lifecycle/leave-management/01-leave-approvals.png",
      title: "Leave Approvals Queue",
    },
    {
      src: "/images/emp-lifecycle/leave-management/02-leave-approval-workflow.png",
      title: "3-Tier Approval Detail View",
    },
    {
      src: "/images/emp-lifecycle/leave-management/03-leave-types.png",
      title: "Leave Policies & Entitlements",
    },
    {
      src: "/images/emp-lifecycle/leave-management/04-request-leave-modal.png",
      title: "Leave Request Portal",
    },
    {
      src: "/images/emp-lifecycle/leave-management/05-leave-history.png",
      title: "Approved Leave History",
    },
  ],
  "performance-management": [
    {
      src: "/images/emp-lifecycle/performance-management/01-evaluation-overview.png",
      title: "Evaluation Cycle Overview",
    },
    {
      src: "/images/emp-lifecycle/performance-management/02-evaluator-monitoring.png",
      title: "Evaluator Completion Monitoring",
    },
    {
      src: "/images/emp-lifecycle/performance-management/03-evaluators-mapping.png",
      title: "Evaluator Assignment Matrix",
    },
    {
      src: "/images/emp-lifecycle/performance-management/04-evaluation-criteria.png",
      title: "Weighted Criteria Configuration",
    },
    {
      src: "/images/emp-lifecycle/performance-management/05-manager-appraisals.png",
      title: "Manager Appraisal Console",
    },
  ],
  "transfer-management": [
    {
      src: "/images/emp-lifecycle/transfer-management/01-transfer-approvals-workflow.png",
      title: "Transfer Approval Console",
    },
    {
      src: "/images/emp-lifecycle/transfer-management/02-transfer-requests-list.png",
      title: "Mobility & Transfer Register",
    },
    {
      src: "/images/emp-lifecycle/transfer-management/03-request-transfer-modal.png",
      title: "Internal Inter-Unit Transfer",
    },
    {
      src: "/images/emp-lifecycle/transfer-management/04-external-transfer-fields.png",
      title: "External Agency Transfer Mode",
    },
  ],
  "delegation-management": [
    {
      src: "/images/emp-lifecycle/delegation-management/01-delegation-requests.png",
      title: "Acting Delegation Register",
    },
    {
      src: "/images/emp-lifecycle/delegation-management/02-request-delegation-modal.png",
      title: "Assign Acting Authority",
    },
    {
      src: "/images/emp-lifecycle/delegation-management/03-delegation-approvals.png",
      title: "Delegation Approvals Queue",
    },
    {
      src: "/images/emp-lifecycle/delegation-management/04-delegation-policies.png",
      title: "Acting Coverage Policies",
    },
  ],
  "loan-management": [
    {
      src: "/images/emp-lifecycle/loan-management/01-loan-approvals.png",
      title: "Loan Approvals Desk",
    },
    {
      src: "/images/emp-lifecycle/loan-management/02-loan-disbursements.png",
      title: "Active Loan Disbursements",
    },
    {
      src: "/images/emp-lifecycle/loan-management/03-loan-repayment-schedule.png",
      title: "Installment & Recovery Progress",
    },
    {
      src: "/images/emp-lifecycle/loan-management/04-loan-transactions.png",
      title: "Payroll Deduction Transactions",
    },
    {
      src: "/images/emp-lifecycle/loan-management/05-loan-application-modal.png",
      title: "Loan & Advance Application",
    },
  ],
  "complaint-management": [
    {
      src: "/images/emp-lifecycle/complaint-management/01-complaints-list.png",
      title: "Employee Grievance Queue",
    },
    {
      src: "/images/emp-lifecycle/complaint-management/02-complaint-case-details.png",
      title: "Case Dossier & Signed Resolution",
    },
    {
      src: "/images/emp-lifecycle/complaint-management/03-approved-complaints.png",
      title: "Resolved Grievance Archive",
    },
    {
      src: "/images/emp-lifecycle/complaint-management/04-file-complaint-modal.png",
      title: "Grievance Submission Form",
    },
  ],
  "discipline-management": [
    {
      src: "/images/emp-lifecycle/discipline-management/01-discipline-approvals.png",
      title: "Disciplinary Approval Console",
    },
    {
      src: "/images/emp-lifecycle/discipline-management/02-discipline-requests.png",
      title: "Disciplinary Case Log",
    },
    {
      src: "/images/emp-lifecycle/discipline-management/03-request-discipline-modal.png",
      title: "Log Disciplinary Incident",
    },
    {
      src: "/images/emp-lifecycle/discipline-management/04-discipline-penalties-config.png",
      title: "Statutory Penalty Tiers",
    },
    {
      src: "/images/emp-lifecycle/discipline-management/05-discipline-cases-config.png",
      title: "Infraction Case Catalog",
    },
  ],
  "payroll-management": [
    {
      src: "/images/emp-lifecycle/payroll-management/01-payroll-generation.png",
      title: "Monthly Payroll Generation",
    },
    {
      src: "/images/emp-lifecycle/payroll-management/02-payroll-sheet.png",
      title: "Master Payroll Register",
    },
    {
      src: "/images/emp-lifecycle/payroll-management/03-employee-payslip.png",
      title: "Itemized Employee Payslip",
    },
    {
      src: "/images/emp-lifecycle/payroll-management/04-payroll-hr-inputs-overtime.png",
      title: "Unified HR-to-Payroll Inputs",
    },
    {
      src: "/images/emp-lifecycle/payroll-management/05-payroll-analytics-dashboard.png",
      title: "Executive Payroll Analytics",
    },
  ],
  "clearance-management": [
    {
      src: "/images/emp-lifecycle/clearance-management/01-termination-clearance.png",
      title: "Exit Clearance Tracker",
    },
    {
      src: "/images/emp-lifecycle/clearance-management/02-transfer-clearance.png",
      title: "Inter-Unit Transfer Clearance",
    },
    {
      src: "/images/emp-lifecycle/clearance-management/03-study-leave-clearance.png",
      title: "Study Leave Clearance",
    },
    {
      src: "/images/emp-lifecycle/clearance-management/04-clearance-policies.png",
      title: "Sequential Clearance Policies",
    },
  ],
  "termination-management": [
    {
      src: "/images/emp-lifecycle/termination-management/01-termination-requests.png",
      title: "Separation & Exit Requests",
    },
    {
      src: "/images/emp-lifecycle/termination-management/02-request-termination-modal.png",
      title: "Initiate Separation Workflow",
    },
    {
      src: "/images/emp-lifecycle/termination-management/03-termination-approvals.png",
      title: "Separation Approval Pipeline",
    },
    {
      src: "/images/emp-lifecycle/termination-management/04-termination-settings.png",
      title: "Retirement & Severance Settings",
    },
  ],
};
