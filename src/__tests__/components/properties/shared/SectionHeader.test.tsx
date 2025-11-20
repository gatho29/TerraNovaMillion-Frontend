/**
 * Pruebas unitarias para el componente SectionHeader
 */

import { render, screen } from "@testing-library/react";
import SectionHeader from "@/components/properties/shared/SectionHeader";

describe("SectionHeader", () => {
  it("debe renderizar el título", () => {
    render(<SectionHeader title="Título de Sección" />);
    expect(screen.getByText("Título de Sección")).toBeInTheDocument();
  });

  it("debe renderizar el subtítulo cuando se proporciona", () => {
    render(<SectionHeader title="Título" subtitle="Subtítulo" />);
    expect(screen.getByText("Subtítulo")).toBeInTheDocument();
    expect(screen.getByText("Título")).toBeInTheDocument();
  });

  it("no debe renderizar el subtítulo cuando no se proporciona", () => {
    render(<SectionHeader title="Título" />);
    expect(screen.getByText("Título")).toBeInTheDocument();
    expect(screen.queryByText("Subtítulo")).not.toBeInTheDocument();
  });

  it("debe aplicar clases personalizadas", () => {
    const { container } = render(
      <SectionHeader title="Título" className="custom-class" />
    );
    const firstElement = container.firstElementChild as HTMLElement;
    expect(firstElement?.className).toContain("custom-class");
  });

  it("debe renderizar el título como h2", () => {
    render(<SectionHeader title="Título" />);
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent("Título");
  });

  it("debe renderizar el subtítulo con las clases correctas", () => {
    render(<SectionHeader title="Título" subtitle="Subtítulo" />);
    const subtitle = screen.getByText("Subtítulo");
    expect(subtitle).toBeInTheDocument();
    expect(subtitle.className).toContain("text-pink-600");
    expect(subtitle.className).toContain("uppercase");
  });
});
