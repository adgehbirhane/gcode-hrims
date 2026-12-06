import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HeroSection } from "@/components/home/hero-section";
import { PlatformStackSection } from "@/components/home/platform-stack-section";
import { RolesCarouselSection } from "@/components/home/roles-carousel-section";
import { SiteHeader } from "@/components/layout/site-header";
import { PricingEstimator } from "@/components/pricing/pricing-estimator";
import { DemoModalProvider } from "@/components/shared/demo-modal-provider";

describe("HRIMS sales website interactive flows", () => {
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
    expect(
      screen.queryByRole("button", { name: /Interactive Demo/i }),
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/gCODE HRIMS · Tablet/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/gCODE Mobile/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Get My Free Demo/i }));
    expect(
      await screen.findByText("Get Your Free Institutional Demo"),
    ).toBeInTheDocument();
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

  it("renders minimal gCODE HRIMS navigation, opens Company with About Us and Contact Us only, and updates pricing estimator", async () => {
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
    expect(
      screen.queryByRole("button", { name: /Modules/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Why HRIMS/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Resources/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Book a Demo/i }),
    ).not.toBeInTheDocument();

    fireEvent.mouseEnter(screen.getByRole("button", { name: /^Company$/i }));
    expect(await screen.findByText("About Us")).toBeInTheDocument();
    expect(screen.getByText("Contact Us")).toBeInTheDocument();
    expect(screen.queryByText("4-Phase Methodology")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "10,000+ Multi-Tier" }));
    expect(
      await screen.findByText("Recommended: Enterprise Sovereign"),
    ).toBeInTheDocument();
  });
});
