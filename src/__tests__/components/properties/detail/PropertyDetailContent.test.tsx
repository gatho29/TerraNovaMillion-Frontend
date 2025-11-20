/**
 * Pruebas unitarias para el componente PropertyDetailContent
 */

import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PropertyDetailContent from "@/components/properties/detail/PropertyDetailContent";
import type { Property } from "@/types/property";

// Mock de useRouter
const mockPush = jest.fn();
jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

// Mock de useProperty
jest.mock("@/hooks/useProperties", () => ({
  useProperty: jest.fn(),
}));

// Mock de componentes hijos
jest.mock("@/components/properties/detail/PropertyDetailSkeleton", () => {
  return function MockPropertyDetailSkeleton() {
    return <div data-testid="property-detail-skeleton">Skeleton</div>;
  };
});

jest.mock("@/components/properties/detail/PropertyDetailHeader", () => {
  return function MockPropertyDetailHeader({ property }: { property: Property }) {
    return <div data-testid="property-detail-header">{property.name}</div>;
  };
});

jest.mock("@/components/properties/detail/PropertyDetailImages", () => {
  return function MockPropertyDetailImages({ property }: { property: Property }) {
    return <div data-testid="property-detail-images">{property.name}</div>;
  };
});

jest.mock("@/components/properties/detail/PropertyDetailAddress", () => {
  return function MockPropertyDetailAddress({ address }: { address: string }) {
    return <div data-testid="property-detail-address">{address}</div>;
  };
});

jest.mock("@/components/properties/detail/PropertyDetailFeatures", () => {
  return function MockPropertyDetailFeatures({
    codeInternal,
    year,
  }: {
    codeInternal?: string;
    year?: number;
  }) {
    return (
      <div data-testid="property-detail-features">
        {codeInternal} - {year}
      </div>
    );
  };
});

jest.mock("@/components/properties/detail/PropertyDetailInfo", () => {
  return function MockPropertyDetailInfo({
    propertyId,
    ownerId,
  }: {
    propertyId: string;
    ownerId: string;
  }) {
    return (
      <div data-testid="property-detail-info">
        {propertyId} - {ownerId}
      </div>
    );
  };
});

jest.mock("@/components/properties/detail/PropertyDetailOwner", () => {
  return function MockPropertyDetailOwner({ owner }: { owner: { name: string } }) {
    return <div data-testid="property-detail-owner">{owner.name}</div>;
  };
});

jest.mock("@/components/properties/detail/PropertyDetailTraces", () => {
  return function MockPropertyDetailTraces({ traces }: { traces: unknown[] }) {
    return <div data-testid="property-detail-traces">{traces.length} traces</div>;
  };
});

import { useProperty } from "@/hooks/useProperties";

const mockUseProperty = useProperty as jest.MockedFunction<typeof useProperty>;

const mockProperty: Property = {
  id: "prop-123",
  idOwner: "owner-456",
  name: "Casa Moderna",
  addressProperty: "Calle 123, Bogotá",
  priceProperty: 1500000000,
  imageUrl: "https://example.com/image.jpg",
  codeInternal: "INT-001",
  year: 2020,
  owner: {
    idOwner: "owner-456",
    name: "Juan Pérez",
    address: "Calle 456",
  },
  traces: [
    {
      id: "trace-1",
      idProperty: "prop-123",
      name: "Venta Inicial",
      dateSale: "2022-01-01T00:00:00",
      value: 150000000,
      tax: 5000000,
    },
  ],
};

describe("PropertyDetailContent", () => {
  const mockRefetch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockPush.mockClear();
  });

  it("debe mostrar el skeleton cuando está cargando", () => {
    mockUseProperty.mockReturnValue({
      property: null,
      loading: true,
      error: null,
      refetch: mockRefetch,
    });

    render(<PropertyDetailContent id="prop-123" />);
    expect(screen.getByTestId("property-detail-skeleton")).toBeInTheDocument();
  });

  it("debe mostrar el error cuando hay un error", () => {
    mockUseProperty.mockReturnValue({
      property: null,
      loading: false,
      error: "Error al cargar",
      refetch: mockRefetch,
    });

    render(<PropertyDetailContent id="prop-123" />);
    expect(screen.getByText("Error al cargar")).toBeInTheDocument();
    expect(screen.getByText("Volver a la lista")).toBeInTheDocument();
  });

  it("debe mostrar mensaje cuando la propiedad no existe", () => {
    mockUseProperty.mockReturnValue({
      property: null,
      loading: false,
      error: null,
      refetch: mockRefetch,
    });

    render(<PropertyDetailContent id="prop-123" />);
    expect(screen.getByText("Propiedad no encontrada")).toBeInTheDocument();
    expect(screen.getByText(/La propiedad que buscas no existe/)).toBeInTheDocument();
  });

  it("debe renderizar la propiedad cuando está disponible", () => {
    mockUseProperty.mockReturnValue({
      property: mockProperty,
      loading: false,
      error: null,
      refetch: mockRefetch,
    });

    render(<PropertyDetailContent id="prop-123" />);
    expect(screen.getByTestId("property-detail-header")).toBeInTheDocument();
    expect(screen.getByTestId("property-detail-images")).toBeInTheDocument();
    expect(screen.getByTestId("property-detail-address")).toBeInTheDocument();
  });

  it("debe renderizar las características de la propiedad", () => {
    mockUseProperty.mockReturnValue({
      property: mockProperty,
      loading: false,
      error: null,
      refetch: mockRefetch,
    });

    render(<PropertyDetailContent id="prop-123" />);
    expect(screen.getByTestId("property-detail-features")).toBeInTheDocument();
    expect(screen.getByText("INT-001 - 2020")).toBeInTheDocument();
  });

  it("debe renderizar el propietario cuando está disponible", () => {
    mockUseProperty.mockReturnValue({
      property: mockProperty,
      loading: false,
      error: null,
      refetch: mockRefetch,
    });

    render(<PropertyDetailContent id="prop-123" />);
    expect(screen.getByTestId("property-detail-owner")).toBeInTheDocument();
    expect(screen.getByText("Juan Pérez")).toBeInTheDocument();
  });

  it("debe renderizar las trazas cuando están disponibles", () => {
    mockUseProperty.mockReturnValue({
      property: mockProperty,
      loading: false,
      error: null,
      refetch: mockRefetch,
    });

    render(<PropertyDetailContent id="prop-123" />);
    expect(screen.getByTestId("property-detail-traces")).toBeInTheDocument();
    expect(screen.getByText("1 traces")).toBeInTheDocument();
  });

  it("no debe renderizar el propietario cuando no está disponible", () => {
    const propertyWithoutOwner = { ...mockProperty, owner: undefined };
    mockUseProperty.mockReturnValue({
      property: propertyWithoutOwner,
      loading: false,
      error: null,
      refetch: mockRefetch,
    });

    render(<PropertyDetailContent id="prop-123" />);
    expect(screen.queryByTestId("property-detail-owner")).not.toBeInTheDocument();
  });

  it("no debe renderizar las trazas cuando no están disponibles", () => {
    const propertyWithoutTraces = { ...mockProperty, traces: undefined };
    mockUseProperty.mockReturnValue({
      property: propertyWithoutTraces,
      loading: false,
      error: null,
      refetch: mockRefetch,
    });

    render(<PropertyDetailContent id="prop-123" />);
    expect(screen.queryByTestId("property-detail-traces")).not.toBeInTheDocument();
  });

  it("debe llamar a router.push cuando se hace clic en 'Volver a la lista'", async () => {
    const user = userEvent.setup();
    mockUseProperty.mockReturnValue({
      property: null,
      loading: false,
      error: "Error al cargar",
      refetch: mockRefetch,
    });

    render(<PropertyDetailContent id="prop-123" />);
    const backButton = screen.getByText("Volver a la lista");
    await user.click(backButton);

    expect(mockPush).toHaveBeenCalledWith("/");
  });

  it("debe llamar a refetch cuando se hace clic en reintentar", async () => {
    const user = userEvent.setup();
    mockUseProperty.mockReturnValue({
      property: null,
      loading: false,
      error: "Error al cargar",
      refetch: mockRefetch,
    });

    render(<PropertyDetailContent id="prop-123" />);
    const retryButton = screen.getByText("Intentar de nuevo");
    await user.click(retryButton);

    expect(mockRefetch).toHaveBeenCalled();
  });
});

