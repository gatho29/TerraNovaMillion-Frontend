import { getProperties, getPropertyById, ApiError } from "@/lib/api/propertyService";

global.fetch = jest.fn();

describe("propertyService", () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockClear();
  });

  describe("getProperties", () => {
    it("debe obtener todas las propiedades sin filtros y normalizar la respuesta", async () => {
      const mockApiResponse = [
        {
          idProperty: 1,
          idOwner: 10,
          name: "Propiedad 1",
          address: "Dirección 1",
          price: 100000,
          codeInternal: "INT-001",
          year: 2020,
          owner: {
            idOwner: 10,
            name: "Propietario Demo",
            address: "Calle Demo 123",
            photo: "https://example.com/photo.jpg",
          },
          propertyImages: [
            {
              idPropertyImage: 100,
              idProperty: 1,
              file: "https://example.com/image.jpg",
              enabled: true,
            },
          ],
          propertyTraces: [
            {
              idPropertyTrace: 200,
              idProperty: 1,
              name: "Venta Inicial",
              dateSale: "2022-01-01T00:00:00",
              value: 150000,
              tax: 5000,
            },
          ],
        },
      ];

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockApiResponse,
      });

      const result = await getProperties(undefined, false);
      expect(result).toHaveLength(1);
      expect(result[0]).toEqual(
        expect.objectContaining({
          id: "1",
          idOwner: "10",
          name: "Propiedad 1",
          addressProperty: "Dirección 1",
          priceProperty: 100000,
          codeInternal: "INT-001",
          year: 2020,
          imageUrl: "https://example.com/image.jpg",
          owner: expect.objectContaining({
            idOwner: "10",
            name: "Propietario Demo",
          }),
        })
      );
      expect(result[0].images).toHaveLength(1);
      expect(result[0].traces).toHaveLength(1);
      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining("/api/properties"),
        expect.any(Object)
      );
    });

    it("debe construir correctamente los query params para los filtros", async () => {
      const mockProperties: never[] = [];

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockProperties,
      });

      await getProperties({
        name: "test",
        minPrice: 100000,
        maxPrice: 200000,
        addressProperty: "Bogotá",
      }, false);

      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining("name=test"),
        expect.any(Object)
      );
      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining("minPrice=100000"),
        expect.any(Object)
      );
      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining("maxPrice=200000"),
        expect.any(Object)
      );
      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining("addressProperty=bogota"),
        expect.any(Object)
      );
      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining("address=bogota"),
        expect.any(Object)
      );
    });

    it("debe lanzar ApiError cuando la respuesta no es ok", async () => {
      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 500,
        statusText: "Internal Server Error",
        json: async () => ({ error: "Error del servidor" }),
      });

      await expect(getProperties(undefined, false)).rejects.toThrow(ApiError);
    });
  });

  describe("getPropertyById", () => {
    it("debe obtener una propiedad por ID y normalizar sus datos", async () => {
      const mockPropertyApi = {
        idProperty: 2,
        idOwner: 15,
        name: "Penthouse",
        address: "Carrera 10 # 120",
        price: 250000,
        codeInternal: "PH-002",
        year: 2018,
        owner: {
          idOwner: 15,
          name: "Laura Dueña",
        },
        propertyImages: [],
        propertyTraces: [],
      };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockPropertyApi,
      });

      const result = await getPropertyById("2", false);
      expect(result).toEqual(
        expect.objectContaining({
          id: "2",
          idOwner: "15",
          name: "Penthouse",
          addressProperty: "Carrera 10 # 120",
          priceProperty: 250000,
          codeInternal: "PH-002",
          year: 2018,
        })
      );
      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining("/api/properties/2"),
        expect.any(Object)
      );
    });

    it("debe lanzar error si el ID está vacío", async () => {
      await expect(getPropertyById("")).rejects.toThrow(ApiError);
    });

    it("debe lanzar ApiError cuando la propiedad no se encuentra", async () => {
      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 404,
        statusText: "Not Found",
        json: async () => ({ error: "Propiedad no encontrada" }),
      });

      await expect(getPropertyById("999", false)).rejects.toThrow(ApiError);
    });
  });
});

