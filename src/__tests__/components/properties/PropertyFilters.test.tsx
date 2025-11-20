/**
 * Pruebas unitarias para el componente PropertyFilters
 */

import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PropertyFilters from "@/components/properties/filters/PropertyFilters";
import type { PropertyFilters as PropertyFiltersType } from "@/types/property";

// Mock de debounce para controlar el timing
jest.mock("@/lib/utils/debounce", () => ({
  debounce: <T extends (...args: unknown[]) => unknown>(fn: T) => fn,
}));

describe("PropertyFilters", () => {
  const mockOnFiltersChange = jest.fn();

  beforeEach(() => {
    mockOnFiltersChange.mockClear();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("debe renderizar todos los campos de filtro", () => {
    render(<PropertyFilters onFiltersChange={mockOnFiltersChange} />);
    expect(screen.getByLabelText("Nombre")).toBeInTheDocument();
    expect(screen.getByLabelText("Ubicación")).toBeInTheDocument();
    expect(screen.getByLabelText("Precio mínimo")).toBeInTheDocument();
    expect(screen.getByLabelText("Precio máximo")).toBeInTheDocument();
  });

  it("debe inicializar con valores vacíos", () => {
    render(<PropertyFilters onFiltersChange={mockOnFiltersChange} />);
    const nameInput = screen.getByLabelText("Nombre") as HTMLInputElement;
    expect(nameInput.value).toBe("");
  });

  it("debe inicializar con filtros proporcionados", () => {
    const initialFilters: PropertyFiltersType = {
      name: "Casa",
      addressProperty: "Bogotá",
      minPrice: 100000000,
      maxPrice: 500000000,
    };

    render(
      <PropertyFilters
        onFiltersChange={mockOnFiltersChange}
        initialFilters={initialFilters}
      />
    );

    expect((screen.getByLabelText("Nombre") as HTMLInputElement).value).toBe(
      "Casa"
    );
    expect(
      (screen.getByLabelText("Ubicación") as HTMLInputElement).value
    ).toBe("Bogotá");
  });

  it("debe actualizar el filtro de nombre cuando el usuario presiona buscar", async () => {
    const user = userEvent.setup({ delay: null });
    render(<PropertyFilters onFiltersChange={mockOnFiltersChange} />);

    const nameInput = screen.getByLabelText("Nombre");
    await user.type(nameInput, "Casa Moderna");

    // Presionar el botón de buscar
    const searchButton = screen.getByRole("button", { name: /buscar/i });
    await user.click(searchButton);

    await waitFor(() => {
      expect(mockOnFiltersChange).toHaveBeenCalled();
    });
  });

  it("debe actualizar el filtro de dirección cuando el usuario presiona buscar", async () => {
    const user = userEvent.setup({ delay: null });
    render(<PropertyFilters onFiltersChange={mockOnFiltersChange} />);

    const addressInput = screen.getByLabelText("Ubicación");
    await user.type(addressInput, "Bogotá Norte");

    // Presionar el botón de buscar
    const searchButton = screen.getByRole("button", { name: /buscar/i });
    await user.click(searchButton);

    await waitFor(() => {
      expect(mockOnFiltersChange).toHaveBeenCalled();
    });
  });

  it("debe filtrar solo números y formatear con puntos en los campos de precio", async () => {
    const user = userEvent.setup({ delay: null });
    render(<PropertyFilters onFiltersChange={mockOnFiltersChange} />);

    const minPriceInput = screen.getByLabelText("Precio mínimo");
    await user.type(minPriceInput, "abc123def456");

    // El valor debe estar formateado con puntos cada 3 dígitos
    expect((minPriceInput as HTMLInputElement).value).toBe("123.456");
  });

  it("debe mostrar el botón limpiar cuando hay filtros activos", () => {
    const initialFilters: PropertyFiltersType = {
      name: "Casa",
    };

    render(
      <PropertyFilters
        onFiltersChange={mockOnFiltersChange}
        initialFilters={initialFilters}
      />
    );

    expect(screen.getByText("Limpiar filtros")).toBeInTheDocument();
  });

  it("no debe mostrar el botón limpiar cuando no hay filtros", () => {
    render(<PropertyFilters onFiltersChange={mockOnFiltersChange} />);
    expect(screen.queryByText("Limpiar filtros")).not.toBeInTheDocument();
  });

  it("debe limpiar todos los filtros cuando se hace clic en limpiar", async () => {
    const user = userEvent.setup({ delay: null });
    const initialFilters: PropertyFiltersType = {
      name: "Casa",
      addressProperty: "Bogotá",
    };

    render(
      <PropertyFilters
        onFiltersChange={mockOnFiltersChange}
        initialFilters={initialFilters}
      />
    );

    const clearButton = screen.getByText("Limpiar filtros");
    await user.click(clearButton);

    expect(mockOnFiltersChange).toHaveBeenCalledWith({});
    expect(
      (screen.getByLabelText("Nombre") as HTMLInputElement).value
    ).toBe("");
  });

  it("debe sincronizar con initialFilters cuando cambian", () => {
    const { rerender } = render(
      <PropertyFilters
        onFiltersChange={mockOnFiltersChange}
        initialFilters={{ name: "Casa" }}
      />
    );

    expect((screen.getByLabelText("Nombre") as HTMLInputElement).value).toBe(
      "Casa"
    );

    rerender(
      <PropertyFilters
        onFiltersChange={mockOnFiltersChange}
        initialFilters={{ name: "Apartamento" }}
      />
    );

    expect((screen.getByLabelText("Nombre") as HTMLInputElement).value).toBe(
      "Apartamento"
    );
  });
});

