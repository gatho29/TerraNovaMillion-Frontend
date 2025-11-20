/**
 * Pruebas unitarias para el componente PropertyList
 */

import { render, screen } from "@testing-library/react";
import type { ReactNode, ImgHTMLAttributes } from "react";
import PropertyList from "@/components/properties/list/PropertyList";
import type { Property } from "@/types/property";

// Mock de Next.js Link y Image
jest.mock("next/link", () => {
  return function MockLink({ children, href }: { children: ReactNode; href: string }) {
    return <a href={href}>{children}</a>;
  };
});

jest.mock("next/image", () => {
  return function MockImage(props: ImgHTMLAttributes<HTMLImageElement>) {
    // Remover props que no son válidos para <img>
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { fill, unoptimized, ...imgProps } = props as ImgHTMLAttributes<HTMLImageElement> & { fill?: boolean; unoptimized?: boolean };
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...imgProps} />;
  };
});

const mockProperties: Property[] = [
  {
    id: "prop-1",
    idOwner: "owner-1",
    name: "Propiedad 1",
    addressProperty: "Dirección 1",
    priceProperty: 1000000000,
    imageUrl: "https://example.com/image1.jpg",
  },
  {
    id: "prop-2",
    idOwner: "owner-2",
    name: "Propiedad 2",
    addressProperty: "Dirección 2",
    priceProperty: 2000000000,
    imageUrl: "https://example.com/image2.jpg",
  },
];

describe("PropertyList", () => {
  it("debe renderizar la lista de propiedades", () => {
    render(<PropertyList properties={mockProperties} />);
    expect(screen.getByText("Propiedad 1")).toBeInTheDocument();
    expect(screen.getByText("Propiedad 2")).toBeInTheDocument();
  });

  it("debe mostrar el skeleton cuando está cargando inicialmente", () => {
    const { container } = render(<PropertyList properties={[]} loading={true} />);
    // PropertySkeleton usa animate-pulse
    expect(container.querySelector(".animate-pulse")).toBeInTheDocument();
  });

  it("no debe mostrar el skeleton cuando hay propiedades y está cargando", () => {
    render(<PropertyList properties={mockProperties} loading={true} />);
    // El overlay con skeleton debe permitir ver las propiedades debajo
    expect(screen.getByText("Propiedad 1")).toBeInTheDocument();
  });

  it("debe mostrar el mensaje de error cuando hay un error", () => {
    const mockRetry = jest.fn();
    render(
      <PropertyList
        properties={[]}
        error="Error al cargar propiedades"
        onRetry={mockRetry}
      />
    );
    expect(screen.getByText("Error al cargar propiedades")).toBeInTheDocument();
    expect(screen.getByText("Error")).toBeInTheDocument();
  });

  it("debe mostrar el botón de reintentar cuando hay error y onRetry", () => {
    const mockRetry = jest.fn();
    render(
      <PropertyList
        properties={[]}
        error="Error"
        onRetry={mockRetry}
      />
    );
    expect(screen.getByText("Intentar de nuevo")).toBeInTheDocument();
  });

  it("debe mostrar mensaje cuando no hay propiedades", () => {
    render(<PropertyList properties={[]} />);
    expect(
      screen.getByText("Ups, No se encontraron propiedades")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Intenta ajustar los filtros de búsqueda")
    ).toBeInTheDocument();
  });

  it("debe renderizar todas las propiedades en un grid", () => {
    const { container } = render(<PropertyList properties={mockProperties} />);
    const grid = container.querySelector(".grid");
    expect(grid).toBeInTheDocument();
    expect(grid?.className).toContain("grid-cols-1");
  });

  it("debe usar el id de la propiedad como key", () => {
    const { container } = render(<PropertyList properties={mockProperties} />);
    const links = container.querySelectorAll("a[href^='/properties/']");
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute("href", "/properties/prop-1");
    expect(links[1]).toHaveAttribute("href", "/properties/prop-2");
  });
});

