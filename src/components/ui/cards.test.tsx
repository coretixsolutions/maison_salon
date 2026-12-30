import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ServiceCard } from "@/components/ui/service-card";
import { StylistCard } from "@/components/ui/stylist-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/data/services";
import { stylists } from "@/lib/data/stylists";

describe("ServiceCard", () => {
  it("links to the service page and shows duration and price", () => {
    const service = services[0];
    render(<ServiceCard service={service} imageSrc={null} />);
    const link = screen.getByRole("link", { name: new RegExp(service.name) });
    expect(link).toHaveAttribute("href", `/services/${service.slug}`);
    expect(screen.getByText("1 h 15 min")).toBeInTheDocument();
    expect(screen.getByText("From €120")).toBeInTheDocument();
  });
});

describe("StylistCard", () => {
  it("links to the stylist profile and shows name and role", () => {
    const stylist = stylists[0];
    render(<StylistCard stylist={stylist} imageSrc={null} />);
    const link = screen.getByRole("link", { name: new RegExp(stylist.name) });
    expect(link).toHaveAttribute("href", `/stylists/${stylist.slug}`);
    expect(screen.getByRole("heading", { name: stylist.name })).toBeInTheDocument();
    expect(screen.getAllByText(stylist.role).length).toBeGreaterThan(0);
  });
});

describe("SectionHeading", () => {
  it("renders the heading level, eyebrow and description", () => {
    render(
      <SectionHeading eyebrow="The menu" title="Cut and colour" description="Private, unhurried." as="h1" />,
    );
    const heading = screen.getByRole("heading", { level: 1, name: "Cut and colour" });
    expect(heading).toBeInTheDocument();
    expect(screen.getByText("The menu")).toBeInTheDocument();
    expect(screen.getByText("Private, unhurried.")).toBeInTheDocument();
  });
});
