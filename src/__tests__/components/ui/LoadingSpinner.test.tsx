/**
 * Pruebas unitarias para el componente LoadingSpinner
 */

import { render } from "@testing-library/react";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

describe("LoadingSpinner", () => {
  it("debe renderizar el spinner", () => {
    const { container } = render(<LoadingSpinner />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  it("debe aplicar tamaño md por defecto", () => {
    const { container } = render(<LoadingSpinner />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("class")).toContain("h-8 w-8");
  });

  it("debe aplicar tamaño sm cuando se especifica", () => {
    const { container } = render(<LoadingSpinner size="sm" />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("class")).toContain("h-4 w-4");
  });

  it("debe aplicar tamaño lg cuando se especifica", () => {
    const { container } = render(<LoadingSpinner size="lg" />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("class")).toContain("h-12 w-12");
  });

  it("debe tener la clase animate-spin", () => {
    const { container } = render(<LoadingSpinner />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("class")).toContain("animate-spin");
  });

  it("debe aplicar clases personalizadas", () => {
    const { container } = render(<LoadingSpinner className="custom-class" />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toContain("custom-class");
  });

  it("debe tener un círculo y un path para la animación", () => {
    const { container } = render(<LoadingSpinner />);
    const circle = container.querySelector("circle");
    const path = container.querySelector("path");
    expect(circle).toBeInTheDocument();
    expect(path).toBeInTheDocument();
  });
});

