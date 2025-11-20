/**
 * Pruebas unitarias para el componente PropertyDetailTraces
 */

import { render, screen } from "@testing-library/react";
import PropertyDetailTraces from "@/components/properties/detail/PropertyDetailTraces";
import type { PropertyTrace } from "@/types/property";

const mockTraces: PropertyTrace[] = [
  {
    id: "trace-1",
    idProperty: "prop-123",
    name: "Venta Inicial",
    dateSale: "2022-01-01T00:00:00",
    value: 150000000,
    tax: 5000000,
  },
  {
    id: "trace-2",
    idProperty: "prop-123",
    name: "Venta Secundaria",
    dateSale: "2023-06-15T00:00:00",
    value: 200000000,
    tax: 8000000,
  },
];

describe("PropertyDetailTraces", () => {
  it("debe renderizar el título 'Historial de transacciones'", () => {
    render(<PropertyDetailTraces traces={mockTraces} />);
    expect(screen.getByText("Historial de transacciones")).toBeInTheDocument();
  });

  it("debe renderizar todas las trazas", () => {
    render(<PropertyDetailTraces traces={mockTraces} />);
    expect(screen.getByText("Venta Inicial")).toBeInTheDocument();
    expect(screen.getByText("Venta Secundaria")).toBeInTheDocument();
  });

  it("debe renderizar los valores formateados", () => {
    render(<PropertyDetailTraces traces={mockTraces} />);
    expect(screen.getByText(/\$150,000,000/)).toBeInTheDocument();
    expect(screen.getByText(/\$200,000,000/)).toBeInTheDocument();
  });

  it("debe renderizar los impuestos formateados", () => {
    render(<PropertyDetailTraces traces={mockTraces} />);
    expect(screen.getByText(/\$5,000,000/)).toBeInTheDocument();
    expect(screen.getByText(/\$8,000,000/)).toBeInTheDocument();
  });

  it("debe renderizar las fechas formateadas", () => {
    render(<PropertyDetailTraces traces={mockTraces} />);
    // formatSaleDate formatea como "01 de enero de 2022" (formato es-CO)
    expect(screen.getByText(/enero de 2022/)).toBeInTheDocument();
    expect(screen.getByText(/junio de 2023/)).toBeInTheDocument();
  });

  it("debe renderizar las etiquetas 'Valor' e 'Impuesto'", () => {
    render(<PropertyDetailTraces traces={mockTraces} />);
    const valorLabels = screen.getAllByText("Valor");
    const impuestoLabels = screen.getAllByText("Impuesto");
    expect(valorLabels.length).toBe(2);
    expect(impuestoLabels.length).toBe(2);
  });

  it("no debe renderizar nada cuando no hay trazas", () => {
    const { container } = render(<PropertyDetailTraces traces={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("debe usar una key única para cada traza", () => {
    const { container } = render(<PropertyDetailTraces traces={mockTraces} />);
    const traceElements = container.querySelectorAll('[class*="border"]');
    expect(traceElements.length).toBe(2);
  });
});

