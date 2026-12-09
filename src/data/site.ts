import type { CustomerTestimonial, TopNavItem } from "@/types/hrims";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://hrms.gcodetechnologies.com";

export const SITE_CONFIG = {
  brandName: "gCODE HRMS",
  companyName: "gCODE Technologies",
  tagline: "Less Paperwork. More Efficiency. Better Governance.",
  description:
    "From headquarters to branch, campus, and department—gCODE HRMS unifies recruitment, biometric & face-recognition attendance, employee request desks, finance, and payroll across multi-tier institutions.",
  email: "info@gcodetechnologies.com",
  salesEmail: "solutions@gcodetechnologies.com",
  phone: "+251 967 912 540",
  secondaryPhone: "+251 922 941 367",
  location: "Addis Ababa & Debre Birhan, Ethiopia",
  telegramUrl: "https://t.me/gcodetechnologies",
  linkedinUrl: "https://et.linkedin.com/company/gcode-technologies-2024",
} as const;

export const TRUSTED_CUSTOMERS: CustomerTestimonial[] = [
  {
    id: "dbu",
    name: "Debre Birhan University",
    category: "Public Higher Education",
    logoSrc: "/images/customers/dbu-logo.png",
    logoAlt: "Debre Birhan University logo",
    websiteUrl: "https://www.dbu.edu.et/",
    websiteLabel: "dbu.edu.et",
    quote:
      "Unifying academic and administrative staff records with biometric shift tracking eliminated month-end payroll delays across all campuses.",
    attribution: "Human Resource & Payroll Directorate",
    impactMetric: "Multi-Campus HR & Payroll",
    summary:
      "Deployed gCODE HRMS across academic and administrative divisions to unify personnel dossiers, biometric shift tracking, and automated payroll workflows across campuses.",
  },
  {
    id: "abukelemsis",
    name: "North Shoa Diocese",
    category: "Diocesan Administration",
    logoSrc: "/images/customers/abukelemsis-logo.png",
    logoAlt: "North Shoa Diocese logo",
    websiteUrl: "https://northshoadiocese.com/",
    websiteLabel: "northshoadiocese.com",
    quote:
      "Centralized personnel records and structured leave and transfer approvals gave every parish office consistent, transparent HR oversight.",
    attribution: "Diocesan Administration & Finance Office",
    impactMetric: "Multi-Tier Parish Approvals",
    summary:
      "Adopted gCODE HRMS to centralize multi-tier staff records, leave requests, hierarchical approvals, and monthly payroll coordination across parish offices.",
  },
];

export const TOP_NAV_ITEMS: TopNavItem[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
  },
  {
    id: "company",
    label: "Company",
    columns: [
      {
        heading: "Company",
        items: [
          {
            label: "About Us",
            href: "/about",
            description:
              "Learn about gCODE Technologies and our institutional HRMS mission.",
          },
          {
            label: "Security & Sovereignty",
            href: "/security",
            description:
              "On-premise data ownership, role-based access, and full audit logging.",
          },
          {
            label: "Contact Us",
            href: "/contact",
            description:
              "Schedule a live demonstration or speak directly with our specialists.",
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
  {
    id: "blogs",
    label: "Blogs",
    href: "/blogs",
  },
];

export const FOOTER_COLUMNS = [
  {
    title: "Platform",
    links: [
      { label: "Employee Lifecycle", href: "/#lifecycle-workflow" },
      { label: "Platform Capabilities", href: "/#capabilities" },
      { label: "Onboarding Path", href: "/#methodology" },
      { label: "Pricing Plans", href: "/pricing" },
      { label: "Blog & Insights", href: "/blogs" },
      { label: "Security & Sovereignty", href: "/security" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Principles", href: "/about#principles" },
      { label: "Frequently Asked Questions", href: "/#faq" },
      { label: "Contact Us", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
] as const;
