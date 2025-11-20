import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import HeroHighlight from "@/components/hero/HeroHighlight";

// Mock de Next.js Link
jest.mock("next/link", () => {
  return function MockLink({
    children,
    href,
  }: {
    children: ReactNode;
    href: string;
  }) {
    return <a href={href}>{children}</a>;
  };
});

describe("HeroHighlight", () => {
  it("debe renderizar la descripción por defecto", () => {
    render(<HeroHighlight />);
    expect(screen.getByText("Colección TerraNova")).toBeInTheDocument();
  });

  it("debe renderizar la descripción personalizada", () => {
    render(<HeroHighlight description="Casa en Chicó" />);
    expect(screen.getByText("Casa en Chicó")).toBeInTheDocument();
  });

  it("debe renderizar el precio cuando se proporciona", () => {
    render(<HeroHighlight price={1500000000} />);
    expect(screen.getByText(/\$1,500,000,000/)).toBeInTheDocument();
  });

  it("no debe renderizar el precio cuando es null", () => {
    render(<HeroHighlight price={null} />);
    const priceText = screen.queryByText(/\$/);
    expect(priceText).not.toBeInTheDocument();
  });

  it("debe renderizar como enlace cuando se proporciona href", () => {
    render(<HeroHighlight href="/properties/123" description="Casa" />);
    const link = screen.getByRole("link");
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/properties/123");
  });

  it("debe renderizar como div cuando no se proporciona href", () => {
    const { container } = render(<HeroHighlight description="Casa" />);
    const link = container.querySelector("a");
    const div = container.querySelector("div");
    expect(link).not.toBeInTheDocument();
    expect(div).toBeInTheDocument();
  });

  it("debe aplicar clases personalizadas", () => {
    const { container } = render(
      <HeroHighlight className="custom-class" />
    );
    const element = container.firstChild as HTMLElement;
    expect(element.className).toContain("custom-class");
  });

  it("debe mostrar descripción y precio juntos", () => {
    render(
      <HeroHighlight
        description="Casa en Chicó"
        price={1500000000}
      />
    );
    expect(screen.getByText("Casa en Chicó")).toBeInTheDocument();
    expect(screen.getByText(/\$1,500,000,000/)).toBeInTheDocument();
  });
});

