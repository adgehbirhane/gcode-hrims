import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { BlogsExplorer } from "@/components/blogs/blogs-explorer";
import { CapabilitiesSection } from "@/components/home/capabilities-section";
import { CustomersMarqueeSection } from "@/components/home/customers-marquee-section";
import { DeliveryMethodologySection } from "@/components/home/delivery-methodology-section";
import { HeroSection } from "@/components/home/hero-section";
import { LifecycleWorkflowSection } from "@/components/home/lifecycle-workflow-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PricingEstimator } from "@/components/pricing/pricing-estimator";
import { DemoModalProvider } from "@/components/shared/demo-modal-provider";

describe("HRMS product website interactive flows", () => {
  it("displays desktop dashboard, tablet dashboard, and mobile employee profile screenshots and opens demo modal", async () => {
    render(
      <DemoModalProvider>
        <HeroSection />
      </DemoModalProvider>,
    );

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

    fireEvent.click(screen.getByRole("button", { name: /Request a Demo/i }));
    expect(
      await screen.findByText("Request an Institutional Demo"),
    ).toBeInTheDocument();
  });

  it("renders concise platform capabilities and outcomes without exposing internal screens", () => {
    render(
      <DemoModalProvider>
        <CapabilitiesSection />
      </DemoModalProvider>,
    );

    expect(
      screen.getByRole("heading", {
        name: "Everything Your HR & Finance Teams Need",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Multi-Tier Org Control")).toBeInTheDocument();
    expect(screen.getByText("Zero Paper File Chasing")).toBeInTheDocument();
  });

  it("cycles through the 4-phase delivery methodology onboarding carousel", async () => {
    render(
      <DemoModalProvider>
        <DeliveryMethodologySection />
      </DemoModalProvider>,
    );

    expect(
      screen.getByRole("heading", {
        name: "A Structured 4-Phase Onboarding Path",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Phase 01")).toBeInTheDocument();
    expect(
      screen.getByText("Institutional Discovery & Mapping"),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Next phase" }));
    expect(await screen.findByText("Phase 02")).toBeInTheDocument();
    expect(
      screen.getByText("Data Migration & Verification"),
    ).toBeInTheDocument();
  });

  it("renders gCODE HRMS navigation, opens Company dropdown, and aligns pricing estimator bands", async () => {
    render(
      <DemoModalProvider>
        <SiteHeader />
        <PricingEstimator />
      </DemoModalProvider>,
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
      screen.getByRole("button", { name: /Request a Demo/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Compare Editions Side by Side" }),
    ).toBeInTheDocument();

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

  it("steps through the 14-stage employee lifecycle workflow from Recruitment to Exit", async () => {
    render(
      <DemoModalProvider>
        <LifecycleWorkflowSection />
      </DemoModalProvider>,
    );

    expect(
      screen.getByRole("heading", {
        name: "Employee Lifecycle",
      }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /See Stage in Demo/i }),
    ).not.toBeInTheDocument();
    expect(screen.getAllByText("Workforce Planning").length).toBeGreaterThan(0);

    fireEvent.click(
      screen.getByRole("button", { name: "Next lifecycle stage" }),
    );
    expect(
      await screen.findByText("Job & Position Management"),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("tab", {
        name: "Stage 8: Loan Management",
      }),
    );
    expect(await screen.findByText("Loan Application")).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("tab", {
        name: "Stage 9: Complaint Management",
      }),
    );
    expect(await screen.findByText("Complaint Submission")).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("tab", {
        name: "Stage 10: Discipline Management",
      }),
    );
    expect(await screen.findByText("Incident Logging")).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("tab", {
        name: "Stage 14: Retirement / Termination Complete",
      }),
    );
    expect(await screen.findByText("Benefits Settlement")).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(await screen.findByText("Final Settlement")).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(await screen.findByText("Benefits Settlement")).toBeInTheDocument();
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
