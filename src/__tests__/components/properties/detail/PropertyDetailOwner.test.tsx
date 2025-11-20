/**
 * Pruebas unitarias para el componente PropertyDetailOwner
 */

import { render, screen } from "@testing-library/react";
import PropertyDetailOwner from "@/components/properties/detail/PropertyDetailOwner";
import type { PropertyOwner } from "@/types/property";
import type { ImgHTMLAttributes } from "react";

// Mock de Next.js Image
jest.mock("next/image", () => {
  return function MockImage(props: ImgHTMLAttributes<HTMLImageElement>) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { fill, unoptimized, ...imgProps } = props as ImgHTMLAttributes<HTMLImageElement> & { 
      fill?: boolean; 
      unoptimized?: boolean;
    };
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...imgProps} />;
  };
});

const mockOwner: PropertyOwner = {
  idOwner: "owner-123",
  name: "Juan Pérez",
  address: "Calle 456, Bogotá",
  photo: "https://example.com/photo.jpg",
  birthday: "1990-01-01",
};

describe("PropertyDetailOwner", () => {
  it("debe renderizar el nombre del propietario", () => {
    render(<PropertyDetailOwner owner={mockOwner} />);
    expect(screen.getByText("Juan Pérez")).toBeInTheDocument();
  });

  it("debe renderizar el título 'Propietario'", () => {
    render(<PropertyDetailOwner owner={mockOwner} />);
    expect(screen.getByText("Propietario")).toBeInTheDocument();
  });

  it("debe renderizar la dirección cuando se proporciona", () => {
    render(<PropertyDetailOwner owner={mockOwner} />);
    expect(screen.getByText("Calle 456, Bogotá")).toBeInTheDocument();
  });

  it("no debe renderizar la dirección cuando no se proporciona", () => {
    const ownerWithoutAddress = { ...mockOwner, address: undefined };
    render(<PropertyDetailOwner owner={ownerWithoutAddress} />);
    expect(screen.queryByText("Calle 456, Bogotá")).not.toBeInTheDocument();
  });

  it("debe renderizar el cumpleaños cuando se proporciona", () => {
    render(<PropertyDetailOwner owner={mockOwner} />);
    expect(screen.getByText(/Cumpleaños:/)).toBeInTheDocument();
  });

  it("no debe renderizar el cumpleaños cuando no se proporciona", () => {
    const ownerWithoutBirthday = { ...mockOwner, birthday: undefined };
    render(<PropertyDetailOwner owner={ownerWithoutBirthday} />);
    expect(screen.queryByText(/Cumpleaños:/)).not.toBeInTheDocument();
  });

  it("debe renderizar la foto del propietario", () => {
    render(<PropertyDetailOwner owner={mockOwner} />);
    const image = screen.getByAltText("Juan Pérez");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", expect.stringContaining("photo.jpg"));
  });

  it("debe usar imagen de fallback cuando no hay foto", () => {
    const ownerWithoutPhoto = { ...mockOwner, photo: undefined };
    render(<PropertyDetailOwner owner={ownerWithoutPhoto} />);
    const image = screen.getByAltText("Juan Pérez");
    expect(image).toBeInTheDocument();
  });
});

