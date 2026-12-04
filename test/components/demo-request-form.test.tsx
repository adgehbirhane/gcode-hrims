import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DemoRequestForm } from "@/components/forms/demo-request-form";

describe("DemoRequestForm", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("shows validation feedback when submitted empty", async () => {
    render(<DemoRequestForm />);

    fireEvent.click(screen.getByRole("button", { name: /Get My Free Demo/i }));

    expect(
      await screen.findByText(/Please enter your full name/i),
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/valid institutional or work email/i),
    ).toBeInTheDocument();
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
    fireEvent.change(
      screen.getByLabelText(/Institution \/ Organization Name/i),
      {
        target: { value: "Debre Berhan University" },
      },
    );

    fireEvent.click(screen.getByRole("button", { name: /Get My Free Demo/i }));

    await waitFor(() => {
      expect(screen.getByText("Demo Request Received")).toBeInTheDocument();
    });
    expect(screen.getByText("HR-TEST123")).toBeInTheDocument();
    expect(mockFetch).toHaveBeenCalledWith(
      "/api/demo-request",
      expect.objectContaining({ method: "POST" }),
    );
  });
});
