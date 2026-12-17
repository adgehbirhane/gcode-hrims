import { existsSync } from "node:fs";
import path from "node:path";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { BlogsExplorer } from "@/components/blogs/blogs-explorer";
import { CapabilitiesSection } from "@/components/home/capabilities-section";
import { CustomersMarqueeSection } from "@/components/home/customers-marquee-section";
import { DeliveryMethodologySection } from "@/components/home/delivery-methodology-section";
import { HeroSection } from "@/components/home/hero-section";
import { LifecycleWorkflowSection } from "@/components/home/lifecycle-workflow-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { LifecycleModuleWorkbench } from "@/components/lifecycle/lifecycle-module-workbench";
import { LifecycleScreenShowcase } from "@/components/lifecycle/lifecycle-screen-showcase";
import { PricingEstimator } from "@/components/pricing/pricing-estimator";
import { IMPLEMENTATION_PHASES } from "@/data/company";
import { LIFECYCLE_SCREENSHOTS, LIFECYCLE_STAGES } from "@/data/lifecycle";

describe("HRMS product website interactive flows", () => {
  it("displays desktop dashboard, tablet dashboard, and mobile employee profile screenshots and links Request a Demo to contact form", () => {
    render(<HeroSection />);

    expect(
      screen.getByAltText(
        "gCODE HRMS unified human resource, attendance, and payroll dashboard",
      ),
    ).toHaveAttribute(
      "src",
      expect.stringContaining("hero-desktop-dashboard.png"),
    );
    expect(
      screen.getByAltText("gCODE HRMS tablet dashboard workspace view"),
    ).toHaveAttribute(
      "src",
      expect.stringContaining("hero-tablet-dashboard.png"),
    );
    expect(
      screen.getByAltText("gCODE HRMS mobile employee profile view"),
    ).toHaveAttribute(
      "src",
      expect.stringContaining("hero-mobile-employee-profile.png"),
    );

    expect(
      screen.getByRole("link", { name: /Request a Demo/i }),
    ).toHaveAttribute("href", "/contact#demo-request-form");
  });

  it("renders concise platform capabilities and outcomes without exposing internal screens", () => {
    render(<CapabilitiesSection />);

    expect(
      screen.getByRole("heading", {
        name: "Everything Your HR & Finance Teams Need",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Multi-Tier Org Control")).toBeInTheDocument();
    expect(screen.getByText("Zero Paper File Chasing")).toBeInTheDocument();
  });

  it("cycles through the 4-phase delivery methodology onboarding carousel", async () => {
    render(<DeliveryMethodologySection />);

    expect(
      screen.getByRole("heading", {
        name: "A Structured 4-Phase Onboarding Path",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Phase 01")).toBeInTheDocument();
    expect(
      screen.getByText("Institutional Discovery & Mapping"),
    ).toBeInTheDocument();
    expect(
      screen.getByAltText("Institutional Discovery & Mapping"),
    ).toHaveAttribute(
      "src",
      expect.stringContaining("phase-01-discovery-mapping.jpg"),
    );

    for (const item of IMPLEMENTATION_PHASES) {
      const assetPath = path.join(
        process.cwd(),
        "public",
        item.image.replace(/^\//, ""),
      );
      expect(existsSync(assetPath)).toBe(true);
    }

    fireEvent.click(screen.getByRole("button", { name: "Next phase" }));
    expect(await screen.findByText("Phase 02")).toBeInTheDocument();
    expect(
      screen.getByText("Data Migration & Verification"),
    ).toBeInTheDocument();
    expect(
      await screen.findByAltText("Data Migration & Verification"),
    ).toHaveAttribute(
      "src",
      expect.stringContaining("phase-02-data-migration.jpg"),
    );
  });

  it("renders gCODE HRMS navigation, opens Company dropdown, and aligns pricing estimator bands", async () => {
    render(
      <>
        <SiteHeader />
        <PricingEstimator />
      </>,
    );

    expect(screen.getByRole("link", { name: /^Home$/i })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /^Pricing$/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /^Blogs$/i })).toBeInTheDocument();

    fireEvent.mouseEnter(screen.getByRole("button", { name: /^Company$/i }));
    expect(await screen.findByText("About Us")).toBeInTheDocument();
    expect(
      screen.queryByText("Security & Sovereignty"),
    ).not.toBeInTheDocument();
    expect(screen.getByText("Contact Us")).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /Request a Demo/i }),
    ).toHaveAttribute("href", "/contact#demo-request-form");
    expect(
      screen.getByRole("link", { name: /Request Custom Quote/i }),
    ).toHaveAttribute("href", expect.stringContaining("/contact?mode=quote"));
    expect(
      screen.getByRole("link", { name: /Request Custom Quote/i }),
    ).toHaveAttribute("href", expect.stringContaining("#demo-request-form"));
    fireEvent.click(
      screen.getByRole("button", { name: "2,500 – 5,000 Staff" }),
    );
    expect(await screen.findByText("Recommended: Pro")).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "5,000+ & Multi-Tier" }),
    );
    expect(
      await screen.findByText("Recommended: Enterprise Sovereign"),
    ).toBeInTheDocument();
  });

  it("lists all 12 employee lifecycle stages linking directly to independent module pages and renders screen showcase", async () => {
    render(<LifecycleWorkflowSection />);

    expect(
      screen.getByRole("heading", { name: "Employee Lifecycle" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(12);
    expect(
      screen.getByRole("heading", { name: "Recruitment Management" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "Retirement & Termination",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Benefits Settlement")).toBeInTheDocument();

    const recruitmentLink = screen.getByRole("link", {
      name: "Explore full details for Recruitment Management",
    });
    expect(recruitmentLink).toHaveAttribute("href", "/lifecycle/recruitment");

    const payrollLink = screen.getByRole("link", {
      name: "Explore full details for Payroll Management",
    });
    expect(payrollLink).toHaveAttribute(
      "href",
      "/lifecycle/payroll-management",
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    for (const stage of LIFECYCLE_STAGES) {
      const shots = LIFECYCLE_SCREENSHOTS[stage.id] ?? [];
      expect(shots.length).toBeGreaterThanOrEqual(4);
      for (const shot of shots) {
        const assetPath = path.join(
          process.cwd(),
          "public",
          shot.src.replace(/^\//, ""),
        );
        expect(existsSync(assetPath)).toBe(true);
      }
    }

    render(
      <LifecycleScreenShowcase
        stageTitle="Payroll Management"
        screenshots={LIFECYCLE_SCREENSHOTS["payroll-management"]}
        labels={{
          galleryHeading: "Live System Screens",
          inspectFullscreen: "Expand view",
          closeFullscreen: "Exit expanded view",
          prevScreen: "Previous screen",
          nextScreen: "Next screen",
        }}
      />,
    );

    expect(
      screen.getByAltText("Payroll Management — Monthly Payroll Generation"),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Itemized Employee Payslip" }),
    );
    expect(
      await screen.findByAltText(
        "Payroll Management — Itemized Employee Payslip",
      ),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Expand view" }));
    const dialog = await screen.findByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByRole("status")).toBeInTheDocument();
    const lightboxImg = within(dialog).getByAltText(
      "Payroll Management — Itemized Employee Payslip",
    );
    expect(lightboxImg).toHaveClass("opacity-0");
    fireEvent.load(lightboxImg);
    await waitFor(() => {
      expect(within(dialog).queryByRole("status")).not.toBeInTheDocument();
    });
    expect(lightboxImg).toHaveClass("opacity-100");
    fireEvent.click(
      screen.getByRole("button", { name: /Exit expanded view/i }),
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    render(
      <LifecycleModuleWorkbench
        overview="End-to-end Ethiopian civil service payroll automation."
        workflowSteps={["Gather Attendance", "Compute Tax & Pension"]}
        capabilities={[
          {
            title: "Proclamation No. 979/2016 Tax Engine",
            description: "Progressive brackets calculated automatically.",
          },
        ]}
        governanceRules={["Draft runs require HR & Finance sign-off."]}
        rolesAndApprovals={["Payroll Officer", "Finance Director"]}
        outputsAndReports={["Master Payroll Register PDF"]}
        items={["Salary Processing", "Payslip Generation"]}
      />,
    );

    expect(
      screen.getByText("Proclamation No. 979/2016 Tax Engine"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Draft runs require HR & Finance sign-off."),
    ).toBeInTheDocument();
    expect(screen.getByText("Finance Director")).toBeInTheDocument();
    expect(screen.getByText("Master Payroll Register PDF")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Policies & Approval Chain/i }),
    ).not.toBeInTheDocument();
  });

  it("renders all 7 blogs with editorial cover images, filters categories, and renders the footer", async () => {
    render(
      <>
        <BlogsExplorer />
        <SiteFooter />
      </>,
    );

    expect(screen.getByText("Showing 7 articles")).toBeInTheDocument();
    expect(
      screen.getByAltText(
        "Editorial 3D architectural illustration of regional satellite offices connected by glowing data arcs to one headquarters hub",
      ),
    ).toHaveAttribute("src", expect.stringContaining("live-monitoring.jpg"));

    fireEvent.click(screen.getByRole("button", { name: "Governance" }));
    expect(await screen.findByText("Showing 2 articles")).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: "Pricing Plans" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Contact Us" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("solutions@gcodetechnologies.com"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: "Join gCODE Technologies on Telegram",
      }),
    ).toHaveAttribute("href", "https://t.me/gcodetechnologies");
    expect(
      screen.getByRole("link", {
        name: "Follow gCODE Technologies on LinkedIn",
      }),
    ).toHaveAttribute(
      "href",
      "https://et.linkedin.com/company/gcode-technologies-2024",
    );
    expect(
      screen.getByRole("link", {
        name: "gCODE Technologies",
      }),
    ).toHaveAttribute("href", "https://gcode.com.et/");
    expect(
      screen.queryByText(/On-Premise & Cloud · EN/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText("Human Resource Information Management System"),
    ).not.toBeInTheDocument();
  });

  it("renders Client Testimonials carousel with DBU and North Shoa Diocese, numbered vertical rail, and website links", async () => {
    render(<CustomersMarqueeSection />);

    expect(
      screen.getByRole("heading", { name: "Client Testimonials" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("tab")).toHaveLength(2);
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: "Debre Birhan University",
      }),
    ).toBeInTheDocument();
    expect(screen.getByAltText("Debre Birhan University logo")).toHaveAttribute(
      "src",
      expect.stringContaining("dbu-logo.png"),
    );
    const dbuLink = screen.getByRole("link", {
      name: "Debre Birhan University",
    });
    expect(dbuLink).toHaveAttribute("href", "https://www.dbu.edu.et/");
    expect(dbuLink).toHaveAttribute("target", "_blank");
    expect(dbuLink).toHaveAttribute("rel", "noopener noreferrer");

    fireEvent.click(
      screen.getByRole("tab", { name: "02. North Shoa Diocese" }),
    );
    expect(
      await screen.findByRole("heading", {
        level: 3,
        name: "North Shoa Diocese",
      }),
    ).toBeInTheDocument();
    expect(
      await screen.findByAltText("North Shoa Diocese logo"),
    ).toHaveAttribute("src", expect.stringContaining("abukelemsis-logo.png"));
    expect(
      screen.getByRole("link", {
        name: "North Shoa Diocese",
      }),
    ).toHaveAttribute("href", "https://northshoadiocese.com/");

    fireEvent.click(
      screen.getByRole("button", { name: "Previous testimonial" }),
    );
    expect(
      await screen.findByRole("heading", {
        level: 3,
        name: "Debre Birhan University",
      }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Next testimonial" }));
    expect(
      await screen.findByRole("heading", {
        level: 3,
        name: "North Shoa Diocese",
      }),
    ).toBeInTheDocument();
  });
});
