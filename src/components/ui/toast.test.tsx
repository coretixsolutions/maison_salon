import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ToastProvider, useToast } from "@/components/ui/toast";

function Trigger() {
  const { toast } = useToast();
  return (
    <button
      type="button"
      onClick={() =>
        toast({ title: "Booking confirmed", description: "Reference MS-TEST01", tone: "success", duration: 60 })
      }
    >
      Show toast
    </button>
  );
}

describe("Toast", () => {
  it("shows a toast with title and description and dismisses on click", async () => {
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Show toast" }));
    const toast = screen.getByRole("status");
    expect(toast).toHaveTextContent("Booking confirmed");
    expect(toast).toHaveTextContent("Reference MS-TEST01");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss notification" }));
    await waitFor(() => {
      expect(screen.queryByText("Booking confirmed")).not.toBeInTheDocument();
    });
  });

  it("auto-dismisses after the duration", async () => {
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Show toast" }));
    expect(screen.getByText("Booking confirmed")).toBeInTheDocument();
    await waitFor(
      () => {
        expect(screen.queryByText("Booking confirmed")).not.toBeInTheDocument();
      },
      { timeout: 2000 },
    );
  });

  it("throws a clear error outside the provider", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Trigger />)).toThrow(/ToastProvider/);
    spy.mockRestore();
  });
});
