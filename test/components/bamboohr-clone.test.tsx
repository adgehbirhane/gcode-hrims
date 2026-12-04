import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HeroSection } from "@/components/home/hero-section";
import { PlatformStackSection } from "@/components/home/platform-stack-section";
import { RolesCarouselSection } from "@/components/home/roles-carousel-section";
import { SiteHeader } from "@/components/layout/site-header";
import { PricingEstimator } from "@/components/pricing/pricing-estimator";
import { DemoModalProvider } from "@/components/shared/demo-modal-provider";

describe("HRIMS sales website interactive flows", () => {
  it("switches hero workbench tabs, approves sample request, toggles full UI view, and opens pre-filled demo modal", async () => {
    render(
      <DemoModalProvider>
        <HeroSection />
      </DemoModalProvider>,
    );

    expect(
      screen.getByRole("heading", {
        name: "Ministry & Regional Establishment Overview",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("GCode HRIMS · Tablet")).toBeInTheDocument();
    expect(screen.getByText("GCode Mobile")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Approvals Desk/i }));
    expect(
      await screen.findByRole("heading", {
        name: "Multi-Level Request Queue",
      }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Approve Request" }));
    expect(
      screen.getByRole("button", { name: /Approved & Synced/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Full UI View/i }));
    expect(
      screen.getByAltText(
        "GCode HRIMS unified human resource, attendance, and payroll dashboard",
      ),
    ).toHaveAttribute("src", expect.stringContaining("hero-hrims.jpg"));

    fireEvent.click(screen.getByRole("button", { name: /Get My Free Demo/i }));
    expect(
      await screen.findByText("Get Your Free Institutional Demo"),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/Priority Modules or Notes/i)).toHaveValue(
      "Interested in: Approvals Desk",
    );
  });

  it("switches sub-feature tabs inside stacking platform pillar cards", async () => {
    render(
      <DemoModalProvider>
        <PlatformStackSection />
      </DemoModalProvider>,
    );

    fireEvent.click(
      screen.getByRole("tab", { name: "Org & Position Hierarchy" }),
    );
    expect(await screen.findByText("Multi-Tier Scoping")).toBeInTheDocument();
  });

  it("cycles through roles carousel slides", async () => {
    render(
      <DemoModalProvider>
        <RolesCarouselSection />
      </DemoModalProvider>,
    );

    expect(screen.getByText("Unified Workforce Registry")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Next role" }));
    expect(
      await screen.findByText("Zero-Reconciliation Payroll"),
    ).toBeInTheDocument();
  });

  it("opens OrangeHRM-style split mega-menus in SiteHeader and updates pricing estimator", async () => {
    render(
      <DemoModalProvider>
        <SiteHeader />
        <PricingEstimator />
      </DemoModalProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: /^Solutions$/i }));
    expect(await screen.findByText("Solutions Overview")).toBeInTheDocument();
    expect(screen.getByText("People Management")).toBeInTheDocument();
    expect(screen.getByText("Biometric Time Tracking")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /^Company$/i }));
    expect(await screen.findByText("4-Phase Methodology")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "10,000+ Multi-Tier" }));
    expect(
      await screen.findByText("Recommended: Enterprise Sovereign"),
    ).toBeInTheDocument();
  });
});
