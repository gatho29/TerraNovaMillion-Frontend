/**
 * Pruebas unitarias para el componente SiteFooter
 */

import { render, screen } from "@testing-library/react";
import SiteFooter from "@/components/layout/SiteFooter";

describe("SiteFooter", () => {
  it("debe renderizar el footer", () => {
    const { container } = render(<SiteFooter />);
    const footer = container.querySelector("footer");
    expect(footer).toBeInTheDocument();
  });

  it("debe renderizar los títulos de las columnas", () => {
    render(<SiteFooter />);
    expect(screen.getByText("Acerca de TerraNovaMillion")).toBeInTheDocument();
    expect(screen.getByText("Agentes")).toBeInTheDocument();
    expect(screen.getByText("Sede principal")).toBeInTheDocument();
  });

  it("debe renderizar los enlaces de la primera columna", () => {
    render(<SiteFooter />);
    expect(screen.getByText("Publica tu inmueble")).toBeInTheDocument();
    expect(screen.getByText("Blog")).toBeInTheDocument();
  });

  it("debe renderizar los enlaces de la segunda columna", () => {
    render(<SiteFooter />);
    expect(screen.getByText("Directorio de agentes")).toBeInTheDocument();
    expect(screen.getByText("Únete al equipo")).toBeInTheDocument();
  });

  it("debe renderizar la información de contacto", () => {
    render(<SiteFooter />);
    expect(screen.getByText("Carrera 14 #12-78")).toBeInTheDocument();
    expect(screen.getByText("Torre Sekí, Oficina 901")).toBeInTheDocument();
    expect(screen.getByText("Bogotá, D.C.")).toBeInTheDocument();
    expect(screen.getByText("+57 3002649967")).toBeInTheDocument();
  });

  it("debe renderizar el copyright con el año actual", () => {
    render(<SiteFooter />);
    const currentYear = new Date().getFullYear();
    expect(screen.getByText(new RegExp(`© ${currentYear} Todos los derechos reservados`))).toBeInTheDocument();
  });

  it("debe renderizar los enlaces del footer", () => {
    render(<SiteFooter />);
    expect(screen.getByText("Política de privacidad")).toBeInTheDocument();
    expect(screen.getByText("Términos y condiciones")).toBeInTheDocument();
    expect(screen.getByText("TerraNovaMillion Colombia")).toBeInTheDocument();
  });

  it("debe tener enlaces con href correctos", () => {
    render(<SiteFooter />);
    const privacyLink = screen.getByText("Política de privacidad");
    expect(privacyLink).toHaveAttribute("href", "#");
  });
});

