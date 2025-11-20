/**
 * Pruebas unitarias para el hook useProperties
 */

import { renderHook, waitFor } from "@testing-library/react";
import { useProperties, useProperty } from "@/hooks/useProperties";
import { getProperties, getPropertyById, ApiError } from "@/lib/api/propertyService";
import type { Property } from "@/types/property";

// Mock del servicio de propiedades (solo las funciones que necesitamos)
jest.mock("@/lib/api/propertyService", () => {
  const actualModule = jest.requireActual("@/lib/api/propertyService");
  return {
    ...actualModule,
    getProperties: jest.fn(),
    getPropertyById: jest.fn(),
  };
});

const mockGetProperties = getProperties as jest.MockedFunction<typeof getProperties>;
const mockGetPropertyById = getPropertyById as jest.MockedFunction<typeof getPropertyById>;

describe("useProperties", () => {
  const mockProperties: Property[] = [
    {
      id: "prop-1",
      idOwner: "owner-1",
      name: "Propiedad 1",
      addressProperty: "Dirección 1",
      priceProperty: 1000000000,
    },
    {
      id: "prop-2",
      idOwner: "owner-2",
      name: "Propiedad 2",
      addressProperty: "Dirección 2",
      priceProperty: 2000000000,
    },
  ];

  beforeEach(() => {
    mockGetProperties.mockClear();
  });

  it("debe cargar propiedades automáticamente cuando autoFetch es true", async () => {
    mockGetProperties.mockResolvedValueOnce(mockProperties);

    const { result } = renderHook(() => useProperties(undefined, true));

    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.properties).toEqual(mockProperties);
    expect(result.current.error).toBeNull();
  });

  it("no debe cargar propiedades cuando autoFetch es false", () => {
    const { result } = renderHook(() => useProperties(undefined, false));

    expect(result.current.loading).toBe(false);
    expect(result.current.properties).toEqual([]);
    expect(mockGetProperties).not.toHaveBeenCalled();
  });

  it("debe manejar errores correctamente", async () => {
    const errorMessage = "Error al cargar propiedades";
    mockGetProperties.mockRejectedValueOnce(new ApiError(errorMessage, 500, "Internal Server Error"));

    const { result } = renderHook(() => useProperties(undefined, true));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    }, { timeout: 3000 });

    await waitFor(() => {
      expect(result.current.error).toBe(errorMessage);
    });
    expect(result.current.properties).toEqual([]);
  });

  it("debe pasar los filtros al servicio", async () => {
    mockGetProperties.mockResolvedValueOnce(mockProperties);

    const filters = { name: "Casa", minPrice: 1000000000 };
    renderHook(() => useProperties(filters, true));

    await waitFor(() => {
      expect(mockGetProperties).toHaveBeenCalledWith(filters);
    });
  });

  it("debe permitir refrescar las propiedades", async () => {
    mockGetProperties.mockResolvedValue(mockProperties);

    const { result } = renderHook(() => useProperties(undefined, true));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    mockGetProperties.mockClear();
    
    await waitFor(async () => {
      await result.current.refetch();
      expect(mockGetProperties).toHaveBeenCalled();
    });
  });

  it("debe actualizar cuando cambian los filtros", async () => {
    mockGetProperties.mockResolvedValue(mockProperties);

    const { rerender } = renderHook(
      ({ filters }) => useProperties(filters, true),
      {
        initialProps: { filters: { name: "Casa" } },
      }
    );

    await waitFor(() => {
      expect(mockGetProperties).toHaveBeenCalledWith({ name: "Casa" });
    });

    mockGetProperties.mockClear();

    rerender({ filters: { name: "Apartamento" } });

    await waitFor(() => {
      expect(mockGetProperties).toHaveBeenCalledWith({ name: "Apartamento" });
    });
  });
});

describe("useProperty", () => {
  const mockProperty: Property = {
    id: "prop-1",
    idOwner: "owner-1",
    name: "Propiedad 1",
    addressProperty: "Dirección 1",
    priceProperty: 1000000000,
  };

  beforeEach(() => {
    mockGetPropertyById.mockClear();
  });

  it("debe cargar una propiedad por ID", async () => {
    mockGetPropertyById.mockResolvedValueOnce(mockProperty);

    const { result } = renderHook(() => useProperty("prop-1", true));

    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.property).toEqual(mockProperty);
    expect(result.current.error).toBeNull();
  });

  it("no debe cargar cuando autoFetch es false", () => {
    const { result } = renderHook(() => useProperty("prop-1", false));

    expect(result.current.loading).toBe(false);
    expect(mockGetPropertyById).not.toHaveBeenCalled();
  });

  it("debe manejar errores correctamente", async () => {
    const errorMessage = "Propiedad no encontrada";
    mockGetPropertyById.mockRejectedValueOnce(
      new ApiError(errorMessage, 404, "Not Found")
    );

    const { result } = renderHook(() => useProperty("prop-999", true));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    }, { timeout: 3000 });

    await waitFor(() => {
      expect(result.current.error).toBe(errorMessage);
    });
    expect(result.current.property).toBeNull();
  });

  it("debe establecer error cuando el ID es null", async () => {
    const { result } = renderHook(() => useProperty(null, true));

    await waitFor(() => {
      expect(result.current.error).toBe("ID no proporcionado");
    });
    expect(mockGetPropertyById).not.toHaveBeenCalled();
  });

  it("debe permitir refrescar la propiedad", async () => {
    mockGetPropertyById.mockResolvedValue(mockProperty);

    const { result } = renderHook(() => useProperty("prop-1", true));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    mockGetPropertyById.mockClear();
    
    await waitFor(async () => {
      await result.current.refetch();
      expect(mockGetPropertyById).toHaveBeenCalledWith("prop-1");
    });
  });
});

