import { PLATFORM_MODULES } from "@/data/modules";
import type { TopNavItem } from "@/types/hrims";

export const SITE_CONFIG = {
  brandName: "gCODE HRIMS",
  companyName: "gCODE Technologies",
  tagline: "Less Paperwork. More Efficiency. Better Governance!",
  description:
    "From headquarters to branch, campus, and department—gCODE Multilayer HRIMS unifies recruitment, biometric & face-recognition attendance, 11 request desks, finance, and payroll across multi-tier institutions.",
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
              "Learn about gCODE Technologies and our Multilayer HRIMS mission.",
          },
          {
            label: "Contact Us",
            href: "/contact",
            description:
              "Schedule a product demo or speak directly with our engineers.",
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

export const TRUSTED_CUSTOMERS = [
  {
    id: "dbu",
    name: "Debre Birhan University",
    category: "Public Higher Education",
    logoSrc: "/images/customers/dbu-logo.png",
    logoAlt: "Debre Birhan University logo",
  },
  {
    id: "abukelemsis",
    name: "North Shoa Diocese",
    category: "Diocesan Administration",
    logoSrc: "/images/customers/abukelemsis-logo.png",
    logoAlt: "North Shoa Diocese logo",
  },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: "Modules",
    links: PLATFORM_MODULES.map((mod) => ({
      label: mod.title,
      href: `/#${mod.id}`,
    })),
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Pricing & Plans", href: "/pricing" },
      { label: "Blogs & Insights", href: "/blogs" },
      { label: "Frequently Asked Questions", href: "/#faq" },
    ],
  },
] as const;
