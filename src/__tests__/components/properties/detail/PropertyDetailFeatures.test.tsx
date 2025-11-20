/**
 * Pruebas unitarias para el componente PropertyDetailFeatures
 */

import { render, screen } from "@testing-library/react";
import PropertyDetailFeatures from "@/components/properties/detail/PropertyDetailFeatures";

describe("PropertyDetailFeatures", () => {
  it("debe renderizar el código interno cuando se proporciona", () => {
    render(<PropertyDetailFeatures codeInternal="INT-001" year={2020} />);
    expect(screen.getByText("INT-001")).toBeInTheDocument();
  });

  it("debe mostrar 'No disponible' cuando no hay código interno", () => {
    render(<PropertyDetailFeatures year={2020} />);
    expect(screen.getByText("No disponible")).toBeInTheDocument();
  });

  it("debe renderizar el año cuando se proporciona", () => {
    render(<PropertyDetailFeatures codeInternal="INT-001" year={2020} />);
    expect(screen.getByText("2020")).toBeInTheDocument();
  });

  it("debe mostrar 'N/D' cuando no hay año", () => {
    render(<PropertyDetailFeatures codeInternal="INT-001" />);
    expect(screen.getByText("N/D")).toBeInTheDocument();
  });

  it("debe renderizar ambos valores cuando se proporcionan", () => {
    render(<PropertyDetailFeatures codeInternal="INT-001" year={2020} />);
    expect(screen.getByText("INT-001")).toBeInTheDocument();
    expect(screen.getByText("2020")).toBeInTheDocument();
  });

  it("debe renderizar las etiquetas correctas", () => {
    render(<PropertyDetailFeatures codeInternal="INT-001" year={2020} />);
    expect(screen.getByText("Código interno")).toBeInTheDocument();
    expect(screen.getByText("Año")).toBeInTheDocument();
  });

  it("debe manejar valores null", () => {
    render(<PropertyDetailFeatures codeInternal={null} year={null} />);
    expect(screen.getByText("No disponible")).toBeInTheDocument();
    expect(screen.getByText("N/D")).toBeInTheDocument();
  });
});

