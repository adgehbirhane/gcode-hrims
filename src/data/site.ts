import type { TopNavItem } from "@/types/hrims";

export const SITE_CONFIG = {
  brandName: "gCODE HRIMS",
  companyName: "gCODE Technologies",
  tagline: "Less Paperwork. More Efficiency. Better Governance.",
  description:
    "From headquarters to branch, campus, and department—gCODE HRIMS unifies recruitment, biometric & face-recognition attendance, employee request desks, finance, and payroll across multi-tier institutions.",
  email: "info@gcodetechnologies.com",
  salesEmail: "solutions@gcodetechnologies.com",
  phone: "+251 967 912 540",
  secondaryPhone: "+251 922 941 367",
  location: "Addis Ababa, Ethiopia",
} as const;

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
              "Learn about gCODE Technologies and our institutional HRIMS mission.",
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
      { label: "Overview", href: "/" },
      { label: "Employee Lifecycle", href: "/#lifecycle-workflow" },
      { label: "Platform Capabilities", href: "/#capabilities" },
      { label: "Onboarding Path", href: "/#methodology" },
    ],
  },
  {
    title: "Plans & Support",
    links: [
      { label: "Pricing & Plans", href: "/pricing" },
      { label: "Frequently Asked Questions", href: "/#faq" },
      { label: "Schedule a Demo", href: "/contact" },
    ],
  },
  {
    title: "Insights",
    links: [
      { label: "All Articles", href: "/blogs" },
      {
        label: "Workforce Productivity",
        href: "/blogs/how-hrims-improves-organizational-productivity",
      },
      {
        label: "Live Branch Monitoring",
        href: "/blogs/centralized-live-monitoring-for-dispersed-teams",
      },
      {
        label: "Dual Calendar Localization",
        href: "/blogs/dual-calendar-and-localization-in-hrims",
      },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About gCODE Technologies", href: "/about" },
      { label: "Our Principles", href: "/about#principles" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
] as const;
