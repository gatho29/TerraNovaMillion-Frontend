/**
 * Pruebas unitarias para el componente PropertyDetailInfo
 */

import { render, screen } from "@testing-library/react";
import PropertyDetailInfo from "@/components/properties/detail/PropertyDetailInfo";

describe("PropertyDetailInfo", () => {
  it("debe renderizar el componente", () => {
    const { container } = render(
      <PropertyDetailInfo propertyId="prop-123" ownerId="owner-456" />
    );
    expect(container.firstChild).toBeInTheDocument();
  });

  it("debe renderizar un contenedor vacío (componente reservado para futuro)", () => {
    const { container } = render(
      <PropertyDetailInfo propertyId="prop-123" ownerId="owner-456" />
    );
    const div = container.querySelector("div");
    expect(div).toBeInTheDocument();
    expect(div?.className).toContain("space-y-4");
  });

  it("debe aceptar propertyId y ownerId como props", () => {
    const { container } = render(
      <PropertyDetailInfo propertyId="prop-123" ownerId="owner-456" />
    );
    // El componente no renderiza estos valores actualmente, pero acepta las props
    // Solo renderiza un div vacío
    const div = container.querySelector("div");
    expect(div).toBeInTheDocument();
    expect(div?.className).toContain("space-y-4");
  });
});

