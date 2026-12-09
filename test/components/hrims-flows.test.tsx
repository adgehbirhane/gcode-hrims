import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HeroSection } from "@/components/home/hero-section";
import { LifecycleWorkflowSection } from "@/components/home/lifecycle-workflow-section";
import { PlatformStackSection } from "@/components/home/platform-stack-section";
import { RolesCarouselSection } from "@/components/home/roles-carousel-section";
import { SiteHeader } from "@/components/layout/site-header";
import { PricingEstimator } from "@/components/pricing/pricing-estimator";
import { DemoModalProvider } from "@/components/shared/demo-modal-provider";

describe("HRIMS product website interactive flows", () => {
  it("displays desktop dashboard, tablet dashboard, and mobile employee profile screenshots and opens demo modal", async () => {
    render(
      <DemoModalProvider>
        <HeroSection />
      </DemoModalProvider>,
    );

    expect(
      screen.getByAltText(
        "gCODE HRIMS unified human resource, attendance, and payroll dashboard",
      ),
    ).toHaveAttribute(
      "src",
      expect.stringContaining("hero-desktop-dashboard.png"),
    );
    expect(
      screen.getByAltText("gCODE HRIMS tablet dashboard workspace view"),
    ).toHaveAttribute(
      "src",
      expect.stringContaining("hero-tablet-dashboard.png"),
    );
    expect(
      screen.getByAltText("gCODE HRIMS mobile employee profile view"),
    ).toHaveAttribute(
      "src",
      expect.stringContaining("hero-mobile-employee-profile.png"),
    );

    fireEvent.click(screen.getByRole("button", { name: /Request a Demo/i }));
    expect(
      await screen.findByText("Request an Institutional Demo"),
    ).toBeInTheDocument();
  });

  it("switches sub-feature tabs inside stacking platform pillar cards", async () => {
    render(
      <DemoModalProvider>
        <PlatformStackSection />
      </DemoModalProvider>,
    );

    fireEvent.click(
      screen.getByRole("tab", { name: "Multi-Tier Org & Positions" }),
    );
    expect(await screen.findByText("Position Budgeting")).toBeInTheDocument();
  });

  it("cycles through roles carousel slides", async () => {
    render(
      <DemoModalProvider>
        <RolesCarouselSection />
      </DemoModalProvider>,
    );

    expect(
      screen.getByText("Strategic Workforce Visibility"),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Next role" }));
    expect(
      await screen.findByText("Predictable Budget Control"),
    ).toBeInTheDocument();
  });

  it("renders gCODE HRIMS navigation, opens Company dropdown, and aligns pricing estimator bands", async () => {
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
    expect(screen.getByText("Contact Us")).toBeInTheDocument();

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
    expect(
      await screen.findByText("Complaint Submission"),
    ).toBeInTheDocument();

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
  });
});
