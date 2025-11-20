/**
 * Pruebas unitarias para el componente WhyTerraNovaSection
 */

import { render, screen } from "@testing-library/react";
import WhyTerraNovaSection from "@/components/sections/WhyTerraNovaSection";

describe("WhyTerraNovaSection", () => {
  it("debe renderizar la sección", () => {
    const { container } = render(<WhyTerraNovaSection />);
    const section = container.querySelector("section");
    expect(section).toBeInTheDocument();
  });

  it("debe renderizar el subtítulo", () => {
    render(<WhyTerraNovaSection />);
    expect(screen.getByText("¿POR QUÉ TERRANOVAMILLION?")).toBeInTheDocument();
  });

  it("debe renderizar el título principal", () => {
    render(<WhyTerraNovaSection />);
    expect(screen.getByText("Vivimos el proceso inmobiliario contigo")).toBeInTheDocument();
  });

  it("debe renderizar todas las razones", () => {
    render(<WhyTerraNovaSection />);
    expect(screen.getByText("Alianzas con las mejores agencias")).toBeInTheDocument();
    expect(screen.getByText("Acompañamiento integral")).toBeInTheDocument();
    expect(screen.getByText("Portafolio curado y actualizado")).toBeInTheDocument();
  });

  it("debe renderizar las descripciones de las razones", () => {
    render(<WhyTerraNovaSection />);
    expect(
      screen.getByText(/En TerraNovaMillion colaboramos con agentes/)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Nuestro equipo comercial y de back-office/)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Encuentra todo en un solo lugar/)
    ).toBeInTheDocument();
  });

  it("debe renderizar las razones como artículos", () => {
    const { container } = render(<WhyTerraNovaSection />);
    const articles = container.querySelectorAll("article");
    expect(articles).toHaveLength(3);
  });
});

