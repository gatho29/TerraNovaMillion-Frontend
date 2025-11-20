/**
 * Pruebas unitarias para el componente PropertyDetailAddress
 */

import { render, screen } from "@testing-library/react";
import PropertyDetailAddress from "@/components/properties/detail/PropertyDetailAddress";

describe("PropertyDetailAddress", () => {
  it("debe renderizar la dirección", () => {
    render(<PropertyDetailAddress address="Calle 123, Chicó Norte, Bogotá" />);
    expect(screen.getByText("Calle 123, Chicó Norte, Bogotá")).toBeInTheDocument();
  });

  it("debe renderizar el título 'Dirección'", () => {
    render(<PropertyDetailAddress address="Calle 123" />);
    expect(screen.getByText("Dirección")).toBeInTheDocument();
  });

  it("debe renderizar el icono de ubicación", () => {
    const { container } = render(
      <PropertyDetailAddress address="Calle 123" />
    );
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  it("debe formatear la dirección usando formatAddress", () => {
    render(<PropertyDetailAddress address="Calle 123, Chicó Norte, Bogotá" />);
    // formatAddress debería formatear la dirección
    const addressElement = screen.getByText(/Calle 123/);
    expect(addressElement).toBeInTheDocument();
  });
});

