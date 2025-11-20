/**
 * Pruebas unitarias para el hook useHeroCarousel
 */

import { renderHook, act } from "@testing-library/react";
import { useHeroCarousel } from "@/hooks/useHeroCarousel";
import type { Property } from "@/types/property";

describe("useHeroCarousel", () => {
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
    {
      id: "prop-3",
      idOwner: "owner-3",
      name: "Propiedad 3",
      addressProperty: "Dirección 3",
      priceProperty: 3000000000,
      // Sin imageUrl - debe ser filtrada
    },
  ];

  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("debe filtrar propiedades sin imageUrl", () => {
    const { result } = renderHook(() =>
      useHeroCarousel({ properties: mockProperties })
    );

    expect(result.current.heroProperties).toHaveLength(2);
    expect(result.current.heroProperties[0].id).toBe("prop-1");
    expect(result.current.heroProperties[1].id).toBe("prop-2");
  });

  it("debe limitar a 6 propiedades", () => {
    const manyProperties: Property[] = Array.from({ length: 10 }, (_, i) => ({
      id: `prop-${i}`,
      idOwner: `owner-${i}`,
      name: `Propiedad ${i}`,
      addressProperty: `Dirección ${i}`,
      priceProperty: 1000000000,
      imageUrl: `https://example.com/image${i}.jpg`,
    }));

    const { result } = renderHook(() =>
      useHeroCarousel({ properties: manyProperties })
    );

    expect(result.current.heroProperties).toHaveLength(6);
  });

  it("debe iniciar en el índice 0", () => {
    const { result } = renderHook(() =>
      useHeroCarousel({ properties: mockProperties })
    );

    expect(result.current.heroIndex).toBe(0);
  });

  it("debe cambiar al siguiente índice automáticamente", () => {
    const { result } = renderHook(() =>
      useHeroCarousel({
        properties: mockProperties,
        autoRotateInterval: 100,
      })
    );

    expect(result.current.heroIndex).toBe(0);

    act(() => {
      jest.advanceTimersByTime(100);
    });

    // Con timers falsos, el cambio debería ser inmediato
    expect(result.current.heroIndex).toBe(1);
  });

  it("debe volver al inicio cuando llega al final", () => {
    const { result } = renderHook(() =>
      useHeroCarousel({
        properties: mockProperties,
        autoRotateInterval: 100,
      })
    );

    // Avanzar al último índice
    act(() => {
      jest.advanceTimersByTime(100);
    });

    expect(result.current.heroIndex).toBe(1);

    // Avanzar de nuevo debería volver a 0
    act(() => {
      jest.advanceTimersByTime(100);
    });

    expect(result.current.heroIndex).toBe(0);
  });

  it("debe permitir cambiar manualmente el índice", () => {
    const { result } = renderHook(() =>
      useHeroCarousel({ properties: mockProperties })
    );

    expect(result.current.heroIndex).toBe(0);

    act(() => {
      result.current.handleHeroIndexChange(1);
    });

    // El hook usa setTimeout con 10ms de delay
    act(() => {
      jest.advanceTimersByTime(20);
    });

    expect(result.current.heroIndex).toBe(1);
  });

  it("no debe cambiar si el nuevo índice es igual al actual", () => {
    const { result } = renderHook(() =>
      useHeroCarousel({ properties: mockProperties })
    );

    const initialIndex = result.current.heroIndex;

    act(() => {
      result.current.handleHeroIndexChange(initialIndex);
    });

    expect(result.current.heroIndex).toBe(initialIndex);
  });

  it("no debe rotar automáticamente si hay una sola propiedad", () => {
    const singleProperty: Property[] = [
      {
        id: "prop-1",
        idOwner: "owner-1",
        name: "Propiedad 1",
        addressProperty: "Dirección 1",
        priceProperty: 1000000000,
        imageUrl: "https://example.com/image1.jpg",
      },
    ];

    const { result } = renderHook(() =>
      useHeroCarousel({
        properties: singleProperty,
        autoRotateInterval: 100,
      })
    );

    const initialIndex = result.current.heroIndex;

    act(() => {
      jest.advanceTimersByTime(200);
    });

    expect(result.current.heroIndex).toBe(initialIndex);
  });

  it("debe manejar propiedades vacías", () => {
    const { result } = renderHook(() =>
      useHeroCarousel({ properties: [] })
    );

    expect(result.current.heroProperties).toHaveLength(0);
    expect(result.current.heroIndex).toBe(0);
  });

  it("debe activar isTransitioning durante el cambio", () => {
    const { result } = renderHook(() =>
      useHeroCarousel({ properties: mockProperties })
    );

    act(() => {
      result.current.handleHeroIndexChange(1);
    });

    expect(result.current.isTransitioning).toBe(true);
  });
});

