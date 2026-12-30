import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button, ButtonLink } from "@/components/ui/button";

describe("Button", () => {
  it("renders an accessible button and handles click", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Book now</Button>);
    const btn = screen.getByRole("button", { name: "Book now" });
    expect(btn).toHaveAttribute("type", "button");
    await user.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("shows loading text, a busy state and blocks clicks while loading", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button loading loadingText="Saving" onClick={onClick}>
        Save
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "Saving" });
    expect(btn).toHaveAttribute("aria-busy", "true");
    expect(btn).toBeDisabled();
    await user.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("applies variant classes", () => {
    render(<Button variant="secondary">Secondary</Button>);
    expect(screen.getByRole("button", { name: "Secondary" }).className).toContain("border-espresso/60");
  });
});

describe("ButtonLink", () => {
  it("renders a link with the label", () => {
    render(<ButtonLink href="/booking">Book a visit</ButtonLink>);
    const link = screen.getByRole("link", { name: "Book a visit" });
    expect(link).toHaveAttribute("href", "/booking");
  });

  it("renders external links with safe rel", () => {
    render(
      <ButtonLink href="https://example.com" external>
        External
      </ButtonLink>,
    );
    const link = screen.getByRole("link", { name: "External" });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});
