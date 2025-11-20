import { render, screen } from "@testing-library/react";
import type { ReactNode, ImgHTMLAttributes } from "react";
import PropertyCard from "@/components/properties/list/PropertyCard";
import type { Property } from "@/types/property";

jest.mock("next/link", () => {
  return function MockLink({ children, href }: { children: ReactNode; href: string }) {
    return <a href={href}>{children}</a>;
  };
});

jest.mock("next/image", () => {
  return function MockImage(props: ImgHTMLAttributes<HTMLImageElement>) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { fill, unoptimized, ...imgProps } = props as ImgHTMLAttributes<HTMLImageElement> & { fill?: boolean; unoptimized?: boolean };
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...imgProps} />;
  };
});

const mockProperty: Property = {
  id: "prop-123",
  idOwner: "owner-456",
  name: "Casa Moderna en Chicó",
  addressProperty: "Calle 123, Chicó Norte, Bogotá",
  priceProperty: 1500000000,
  imageUrl: "https://example.com/image.jpg",
};

describe("PropertyCard", () => {
  it("debe renderizar la información de la propiedad", () => {
    render(<PropertyCard property={mockProperty} />);
    expect(screen.getByText("Casa Moderna en Chicó")).toBeInTheDocument();
    expect(screen.getByText(/Calle 123/)).toBeInTheDocument();
  });

  it("debe mostrar el precio formateado", () => {
    render(<PropertyCard property={mockProperty} />);
    expect(screen.getByText(/\$1,500,000,000/)).toBeInTheDocument();
  });

  it("debe tener un enlace a la página de detalles", () => {
    render(<PropertyCard property={mockProperty} />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/properties/prop-123");
  });

  it("debe mostrar la imagen de la propiedad", () => {
    render(<PropertyCard property={mockProperty} />);
    const image = screen.getByAltText("Casa Moderna en Chicó");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "https://example.com/image.jpg");
  });

  it("debe usar imagen por defecto si no hay imageUrl", () => {
    const propertyWithoutImage = { ...mockProperty, imageUrl: undefined };
    render(<PropertyCard property={propertyWithoutImage} />);
    const image = screen.getByAltText("Casa Moderna en Chicó");
    expect(image).toBeInTheDocument();
  });

  it("debe mostrar el badge 'Destacado'", () => {
    render(<PropertyCard property={mockProperty} />);
    expect(screen.getByText("Destacado")).toBeInTheDocument();
  });

  it("debe mostrar el badge 'Nueva publicación'", () => {
    render(<PropertyCard property={mockProperty} />);
    expect(screen.getByText("Nueva publicación")).toBeInTheDocument();
  });

  it("debe mostrar el icono de ubicación", () => {
    const { container } = render(<PropertyCard property={mockProperty} />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  it("debe mostrar el texto de precio sujeto a disponibilidad", () => {
    render(<PropertyCard property={mockProperty} />);
    expect(
      screen.getByText(/Precio sujeto a disponibilidad/)
    ).toBeInTheDocument();
  });
});

