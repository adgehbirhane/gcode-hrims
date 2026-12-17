import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DemoRequestForm } from "@/components/forms/demo-request-form";

describe("DemoRequestForm", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    window.history.replaceState(null, "", "/");
  });

  it("shows validation feedback when submitted empty", async () => {
    render(<DemoRequestForm />);

    fireEvent.click(screen.getByRole("button", { name: /Request a Demo/i }));

    expect(
      await screen.findByText(/Please enter your full name/i),
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/valid institutional or work email/i),
    ).toBeInTheDocument();
  });

  it("preserves user notes when toggling quick-select focus areas", () => {
    render(<DemoRequestForm />);

    const notesInput = screen.getByLabelText(
      /Additional Notes/i,
    ) as HTMLTextAreaElement;
    fireEvent.change(notesInput, {
      target: { value: "Rollout planned for Q2 across 4 campuses." },
    });

    fireEvent.click(screen.getByRole("button", { name: /Payroll & Finance/i }));
    expect(notesInput.value).toBe("Rollout planned for Q2 across 4 campuses.");
  });

  it("submits valid form data and renders reference confirmation", async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ referenceId: "HR-TEST123" }),
    });
    vi.stubGlobal("fetch", mockFetch);

    render(<DemoRequestForm />);

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: "Tigist Alemu" },
    });
    fireEvent.change(screen.getByLabelText(/Work Email/i), {
      target: { value: "tigist@university.edu.et" },
    });
    fireEvent.change(screen.getByLabelText(/Institution \/ Organization/i), {
      target: { value: "Debre Berhan University" },
    });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), {
      target: { value: "+251 911 234 567" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: /Biometric Attendance/i }),
    );
    fireEvent.click(screen.getByRole("button", { name: /Request a Demo/i }));

    await waitFor(() => {
      expect(screen.getByText("Demo Request Received")).toBeInTheDocument();
    });
    expect(screen.getByText("HR-TEST123")).toBeInTheDocument();
    expect(mockFetch).toHaveBeenCalledWith(
      "/api/demo-request",
      expect.objectContaining({ method: "POST" }),
    );
  });

  it("adapts CTA and confirmation copy when rendered in quote mode", async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ referenceId: "HR-QUOTE1" }),
    });
    vi.stubGlobal("fetch", mockFetch);

    render(<DemoRequestForm compact mode="quote" />);

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: "Dawit Bekele" },
    });
    fireEvent.change(screen.getByLabelText(/Work Email/i), {
      target: { value: "dawit@ministry.gov.et" },
    });
    fireEvent.change(screen.getByLabelText(/Institution \/ Organization/i), {
      target: { value: "Ministry of Innovation" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: /Request Custom Quote/i }),
    );

    await waitFor(() => {
      expect(screen.getByText("Quote Request Received")).toBeInTheDocument();
    });
  });

  it("reads focus scope and quote mode from URL query parameters on the contact page", async () => {
    window.history.replaceState(
      null,
      "",
      "/contact?mode=quote&focus=Payroll+Management&focus=Pro+Plan#demo-request-form",
    );

    render(<DemoRequestForm />);

    expect(await screen.findByText("Payroll Management")).toBeInTheDocument();
    expect(screen.getByText("Pro Plan")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Request Custom Quote/i }),
    ).toBeInTheDocument();
  });
});
