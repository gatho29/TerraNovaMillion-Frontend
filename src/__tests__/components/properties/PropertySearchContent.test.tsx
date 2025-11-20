/**
 * Pruebas unitarias para el componente PropertySearchContent
 */

import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PropertySearchContent from "@/components/properties/PropertySearchContent";
import type { Property } from "@/types/property";

// Mock de hooks
jest.mock("@/hooks/useSearchParamsSync", () => ({
  useSearchParamsSync: jest.fn(),
}));

jest.mock("@/hooks/useProperties", () => ({
  useProperties: jest.fn(),
}));

// Mock de componentes
jest.mock("@/components/hero/HeroSection", () => {
  return function MockHeroSection({
    properties,
    heroQuery,
    onQueryChange,
    onSearchSubmit,
  }: {
    properties: Property[];
    heroQuery: string;
    onQueryChange: (value: string) => void;
    onSearchSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  }) {
    return (
      <div data-testid="hero-section">
        <form
          data-testid="hero-form"
          onSubmit={(e) => {
            e.preventDefault();
            onSearchSubmit(e);
          }}
        >
          <input
            data-testid="hero-query-input"
            value={heroQuery}
            onChange={(e) => onQueryChange(e.target.value)}
          />
          <button data-testid="hero-submit" type="submit">
            Buscar
          </button>
        </form>
      </div>
    );
  };
});

jest.mock("@/components/hero/HeroSearchCard", () => {
  return function MockHeroSearchCard({
    heroQuery,
    onQueryChange,
    onSubmit,
  }: {
    heroQuery: string;
    onQueryChange: (value: string) => void;
    onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  }) {
    return (
      <div data-testid="hero-search-card">
        <form
          data-testid="mobile-hero-form"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(e);
          }}
        >
          <input
            data-testid="mobile-hero-query-input"
            value={heroQuery}
            onChange={(e) => onQueryChange(e.target.value)}
          />
          <button data-testid="mobile-hero-submit" type="submit">
            Buscar
          </button>
        </form>
      </div>
    );
  };
});

jest.mock("@/components/properties/filters/PropertyFilters", () => {
  return function MockPropertyFilters({
    onFiltersChange,
    initialFilters,
  }: {
    onFiltersChange: (filters: unknown) => void;
    initialFilters: unknown;
  }) {
    return (
      <div data-testid="property-filters">
        <button
          data-testid="apply-filters"
          onClick={() => onFiltersChange({ name: "test" })}
        >
          Aplicar filtros
        </button>
      </div>
    );
  };
});

jest.mock("@/components/properties/list/PropertyList", () => {
  return function MockPropertyList({
    properties,
    loading,
    error,
    onRetry,
  }: {
    properties: Property[];
    loading?: boolean;
    error?: string | null;
    onRetry?: () => void;
  }) {
    if (loading) {
      return <div data-testid="property-list-loading">Cargando...</div>;
    }
    if (error) {
      return (
        <div data-testid="property-list-error">
          {error}
          {onRetry && (
            <button data-testid="retry-button" onClick={onRetry}>
              Reintentar
            </button>
          )}
        </div>
      );
    }
    return (
      <div data-testid="property-list">
        {properties.map((prop) => (
          <div key={prop.id} data-testid={`property-${prop.id}`}>
            {prop.name}
          </div>
        ))}
      </div>
    );
  };
});

jest.mock("@/components/ui/Pagination", () => {
  return function MockPagination({
    currentPage,
    totalPages,
    onPageChange,
  }: {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
  }) {
    return (
      <div data-testid="pagination">
        <span data-testid="current-page">{currentPage}</span>
        <span data-testid="total-pages">{totalPages}</span>
        <button
          data-testid="next-page"
          onClick={() => onPageChange(currentPage + 1)}
        >
          Siguiente
        </button>
        <button
          data-testid="prev-page"
          onClick={() => onPageChange(currentPage - 1)}
        >
          Anterior
        </button>
      </div>
    );
  };
});

import { useSearchParamsSync } from "@/hooks/useSearchParamsSync";
import { useProperties } from "@/hooks/useProperties";

const mockUseSearchParamsSync = useSearchParamsSync as jest.MockedFunction<typeof useSearchParamsSync>;
const mockUseProperties = useProperties as jest.MockedFunction<typeof useProperties>;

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

describe("PropertySearchContent", () => {
  const mockUpdateFilters = jest.fn();
  const mockUpdatePage = jest.fn();
  const mockClearFilters = jest.fn();
  const mockRefetch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    
    // Mock window.scrollTo
    window.scrollTo = jest.fn();
    
    // Mock window.performance
    Object.defineProperty(window, "performance", {
      value: {
        getEntriesByType: jest.fn(() => [
          { type: "navigate" } as PerformanceNavigationTiming,
        ]),
        now: jest.fn(() => Date.now()),
      },
      writable: true,
    });

    mockUseSearchParamsSync.mockReturnValue({
      filters: {},
      page: 1,
      updateFilters: mockUpdateFilters,
      updatePage: mockUpdatePage,
      clearFilters: mockClearFilters,
    });

    mockUseProperties.mockReturnValue({
      properties: mockProperties,
      loading: false,
      error: null,
      refetch: mockRefetch,
    });
  });

  it("debe renderizar el componente", async () => {
    render(<PropertySearchContent />);
    expect(screen.getByTestId("hero-section")).toBeInTheDocument();
    // PropertyList ahora es lazy loaded, esperar a que se cargue
    await waitFor(() => {
      expect(screen.getByTestId("property-list")).toBeInTheDocument();
    });
  });

  it("debe renderizar HeroSection con las propiedades visibles", () => {
    render(<PropertySearchContent />);
    expect(screen.getByTestId("hero-section")).toBeInTheDocument();
  });

  it("debe renderizar PropertyList con las propiedades visibles", async () => {
    render(<PropertySearchContent />);
    // Esperar a que se renderice el componente y las propiedades
    await waitFor(() => {
      expect(screen.getByTestId("property-list")).toBeInTheDocument();
    });
    // Las propiedades visibles se calculan con paginación, pero con 2 propiedades y ITEMS_PER_PAGE=6, ambas deberían estar visibles
    await waitFor(() => {
      expect(screen.getByTestId("property-prop-1")).toBeInTheDocument();
      expect(screen.getByTestId("property-prop-2")).toBeInTheDocument();
    });
  });

  it("debe renderizar SectionHeader", () => {
    render(<PropertySearchContent />);
    expect(screen.getByText("Propiedades seleccionadas para ti")).toBeInTheDocument();
    expect(screen.getByText("Últimas publicaciones")).toBeInTheDocument();
  });

  it("debe mostrar el estado de carga cuando loading es true", () => {
    mockUseProperties.mockReturnValue({
      properties: [],
      loading: true,
      error: null,
      refetch: mockRefetch,
    });

    render(<PropertySearchContent />);
    expect(screen.getByTestId("property-list-loading")).toBeInTheDocument();
  });

  it("debe mostrar el error cuando hay un error", () => {
    mockUseProperties.mockReturnValue({
      properties: [],
      loading: false,
      error: "Error al cargar",
      refetch: mockRefetch,
    });

    render(<PropertySearchContent />);
    expect(screen.getByTestId("property-list-error")).toBeInTheDocument();
    expect(screen.getByText("Error al cargar")).toBeInTheDocument();
  });

  it("debe llamar refetch cuando se hace clic en reintentar", async () => {
    const user = userEvent.setup();
    mockUseProperties.mockReturnValue({
      properties: [],
      loading: false,
      error: "Error al cargar",
      refetch: mockRefetch,
    });

    render(<PropertySearchContent />);
    const retryButton = screen.getByTestId("retry-button");
    await user.click(retryButton);

    expect(mockRefetch).toHaveBeenCalled();
  });

  it("debe renderizar paginación cuando hay más propiedades que ITEMS_PER_PAGE", async () => {
    // Crear más propiedades que ITEMS_PER_PAGE (que es 6)
    const manyProperties = Array.from({ length: 10 }, (_, i) => ({
      id: `prop-${i + 1}`,
      idOwner: `owner-${i + 1}`,
      name: `Propiedad ${i + 1}`,
      addressProperty: `Dirección ${i + 1}`,
      priceProperty: 1000000000,
      imageUrl: "https://example.com/image.jpg",
    }));

    mockUseProperties.mockReturnValue({
      properties: manyProperties,
      loading: false,
      error: null,
      refetch: mockRefetch,
    });

    render(<PropertySearchContent />);
    // Esperar a que se cargue el componente lazy de Pagination
    await waitFor(() => {
      expect(screen.getByTestId("pagination")).toBeInTheDocument();
    });
  });

  it("no debe renderizar paginación cuando hay menos propiedades que ITEMS_PER_PAGE", () => {
    render(<PropertySearchContent />);
    expect(screen.queryByTestId("pagination")).not.toBeInTheDocument();
  });

  it("debe actualizar la página cuando se hace clic en siguiente", async () => {
    const user = userEvent.setup();
    const manyProperties = Array.from({ length: 10 }, (_, i) => ({
      id: `prop-${i + 1}`,
      idOwner: `owner-${i + 1}`,
      name: `Propiedad ${i + 1}`,
      addressProperty: `Dirección ${i + 1}`,
      priceProperty: 1000000000,
      imageUrl: "https://example.com/image.jpg",
    }));

    mockUseProperties.mockReturnValue({
      properties: manyProperties,
      loading: false,
      error: null,
      refetch: mockRefetch,
    });

    render(<PropertySearchContent />);
    const nextButton = screen.getByTestId("next-page");
    await user.click(nextButton);

    expect(mockUpdatePage).toHaveBeenCalledWith(2);
    expect(window.scrollTo).toHaveBeenCalled();
  });

  it("debe sincronizar heroQuery con filters.addressProperty", () => {
    mockUseSearchParamsSync.mockReturnValue({
      filters: { addressProperty: "bogota" },
      page: 1,
      updateFilters: mockUpdateFilters,
      updatePage: mockUpdatePage,
      clearFilters: mockClearFilters,
    });

    render(<PropertySearchContent />);
    const input = screen.getByTestId("hero-query-input") as HTMLInputElement;
    expect(input.value).toBe("bogota");
  });
});

