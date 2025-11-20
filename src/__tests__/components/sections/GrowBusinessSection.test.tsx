/**
 * Pruebas unitarias para el componente GrowBusinessSection
 */

import { render, screen } from "@testing-library/react";
import type { ImgHTMLAttributes } from "react";
import GrowBusinessSection from "@/components/sections/GrowBusinessSection";

// Mock de Next.js Image
jest.mock("next/image", () => {
  return function MockImage(props: ImgHTMLAttributes<HTMLImageElement>) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { fill, unoptimized, priority, ...imgProps } = props as ImgHTMLAttributes<HTMLImageElement> & {
      fill?: boolean;
      unoptimized?: boolean;
      priority?: boolean;
    };
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...imgProps} />;
  };
});

describe("GrowBusinessSection", () => {
  it("debe renderizar la sección", () => {
    const { container } = render(<GrowBusinessSection />);
    const section = container.querySelector("section");
    expect(section).toBeInTheDocument();
  });

  it("debe renderizar el título", () => {
    render(<GrowBusinessSection />);
    expect(screen.getByText("Acelera tu negocio inmobiliario")).toBeInTheDocument();
  });

  it("debe renderizar el subtítulo AGENTES", () => {
    render(<GrowBusinessSection />);
    expect(screen.getByText("AGENTES")).toBeInTheDocument();
  });

  it("debe renderizar la descripción", () => {
    render(<GrowBusinessSection />);
    expect(
      screen.getByText(/¿Eres agente inmobiliario\? Conoce cómo TerraNovaMillion/)
    ).toBeInTheDocument();
  });

  it("debe renderizar el botón 'Me interesa'", () => {
    render(<GrowBusinessSection />);
    expect(screen.getByRole("button", { name: /me interesa/i })).toBeInTheDocument();
  });

  it("debe renderizar la imagen", () => {
    render(<GrowBusinessSection />);
    const image = screen.getByAltText("Agente inmobiliaria");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "/image/Agente-inmbiliari.png");
  });
});

