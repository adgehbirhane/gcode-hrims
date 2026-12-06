import { act, fireEvent, render, screen } from "@testing-library/react";
import { motionValue } from "framer-motion";
import { describe, expect, it, vi } from "vitest";

import { BackToTop } from "@/components/shared/back-to-top";

const mockScrollY = motionValue(0);
const mockScrollYProgress = motionValue(0);

vi.mock("framer-motion", async () => {
  const actual =
    await vi.importActual<typeof import("framer-motion")>("framer-motion");
  return {
    ...actual,
    useScroll: () => ({
      scrollY: mockScrollY,
      scrollYProgress: mockScrollYProgress,
    }),
  };
});

describe("BackToTop", () => {
  it("stays hidden near top and displays scrolled percentage pie chart once scrolled past threshold", async () => {
    mockScrollY.set(0);
    mockScrollYProgress.set(0);

    const scrollToSpy = vi
      .spyOn(window, "scrollTo")
      .mockImplementation(() => {});

    render(<BackToTop />);

    expect(
      screen.queryByRole("button", { name: /Back to top/i }),
    ).not.toBeInTheDocument();

    act(() => {
      mockScrollY.set(700);
      mockScrollYProgress.set(0.65);
    });

    const button = await screen.findByRole("button", {
      name: /Back to top \(65% scrolled\)/i,
    });
    expect(button).toBeInTheDocument();
    expect(screen.getByText("65%")).toBeInTheDocument();

    act(() => {
      mockScrollYProgress.set(1);
    });
    expect(screen.getByText("100%")).toBeInTheDocument();

    fireEvent.click(button);
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });

    scrollToSpy.mockRestore();
  });
});
