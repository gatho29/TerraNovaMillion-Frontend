/**
 * Servicio para interactuar con la API de propiedades
 * Implementa la capa de servicios siguiendo principios de arquitectura limpia
 */

import { API_BASE_URL, API_ENDPOINTS } from "./config";
import { normalizeText } from "@/lib/utils/validation";
import type {
  Property,
  PropertyFilters,
  PropertiesResponse,
  PropertyResponse,
  PropertyApiDTO,
  PropertyImage,
  PropertyImageDTO,
  PropertyOwner,
  PropertyOwnerDTO,
  PropertyTrace,
  PropertyTraceDTO,
} from "@/types/property";

/**
 * Clase de error personalizada para errores de API
 */
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public statusText: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * Construye query string a partir de los filtros
 * Normaliza los textos para búsqueda sin acentos
 */
function buildQueryString(filters: PropertyFilters): string {
  const params = new URLSearchParams();

  if (filters.name) {
    // Normalizar nombre para búsqueda sin acentos
    const normalizedName = normalizeText(filters.name);
    params.append("name", normalizedName);
  }
  if (filters.addressProperty) {
    // Normalizar dirección para búsqueda sin acentos
    const normalizedAddress = normalizeText(filters.addressProperty);
    params.append("addressProperty", normalizedAddress);
    params.append("address", normalizedAddress);
  }
  if (filters.minPrice !== undefined) params.append("minPrice", filters.minPrice.toString());
  if (filters.maxPrice !== undefined) params.append("maxPrice", filters.maxPrice.toString());

  return params.toString();
}

const createFallbackId = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const toStringId = (value: string | number | undefined | null, fallback = ""): string => {
  if (typeof value === "number") return value.toString();
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed.length > 0) return trimmed;
  }
  return fallback;
};

const toNumber = (value: unknown, fallback?: number | null): number | null => {
  if (value === null || value === undefined || value === "") return fallback ?? null;
  if (typeof value === "number" && Number.isFinite(value)) return value;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback ?? null;
};

const toBoolean = (value: unknown, fallback = true): boolean => {
  if (typeof value === "boolean") return value;
  if (value === 0 || value === 1) return Boolean(value);
  if (typeof value === "string") {
    const normalized = value.toLowerCase();
    if (normalized === "true") return true;
    if (normalized === "false") return false;
  }
  return fallback;
};

const pickValue = <T = unknown>(
  obj: Record<string, unknown> | null | undefined,
  keys: string[],
  fallback?: T
): T | undefined => {
  if (!obj) return fallback;
  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = obj[key];
      if (value !== undefined && value !== null && value !== "") {
        return value as T;
      }
    }
  }
  return fallback;
};

const normalizeOwner = (rawOwner?: PropertyOwnerDTO | null, fallbackId?: string): PropertyOwner | null => {
  if (!rawOwner && !fallbackId) {
    return null;
  }

  const ownerRecord = (rawOwner || {}) as Record<string, unknown>;
  const idOwner = toStringId(
    pickValue(ownerRecord, ["idOwner", "ownerId"]),
    fallbackId || createFallbackId("owner")
  );

  return {
    idOwner,
    name: (pickValue<string>(ownerRecord, ["name"]) as string | undefined) || "Propietario",
    address: (pickValue<string>(ownerRecord, ["address"]) as string | null | undefined) ?? null,
    photo: (pickValue<string>(ownerRecord, ["photo"]) as string | null | undefined) ?? null,
    birthday: (pickValue<string>(ownerRecord, ["birthday"]) as string | null | undefined) ?? null,
  };
};

const normalizeImages = (
  rawImages?: (PropertyImageDTO | null)[],
  fallbackPropertyId?: string
): PropertyImage[] => {
  if (!Array.isArray(rawImages)) return [];

  return rawImages
    .filter((image): image is PropertyImageDTO => Boolean(image))
    .map((image) => {
      const imageRecord = image as Record<string, unknown>;
      const id = toStringId(
        pickValue(imageRecord, ["idPropertyImage", "id"]),
        createFallbackId("image")
      );
      const idProperty = toStringId(
        pickValue(imageRecord, ["idProperty", "propertyId"]),
        fallbackPropertyId || createFallbackId("property")
      );

      return {
        id,
        idProperty,
        file:
          (pickValue(imageRecord, ["file", "url", "imageUrl"]) as string | null | undefined) ?? null,
        enabled: toBoolean(pickValue(imageRecord, ["enabled"]), true),
      };
    });
};

const normalizeTraces = (
  rawTraces?: (PropertyTraceDTO | null)[],
  fallbackPropertyId?: string
): PropertyTrace[] => {
  if (!Array.isArray(rawTraces)) return [];

  return rawTraces
    .filter((trace): trace is PropertyTraceDTO => Boolean(trace))
    .map((trace) => {
      const traceRecord = trace as Record<string, unknown>;
      const id = toStringId(
        pickValue(traceRecord, ["idPropertyTrace", "id"]),
        createFallbackId("trace")
      );
      const idProperty = toStringId(
        pickValue(traceRecord, ["idProperty", "propertyId"]),
        fallbackPropertyId || createFallbackId("property")
      );

      return {
        id,
        idProperty,
        dateSale: (pickValue<string>(traceRecord, ["dateSale", "date"]) as string | null | undefined) ?? null,
        name: (pickValue<string>(traceRecord, ["name"]) as string | undefined) || "Transacción",
        value: toNumber(pickValue<number | string>(traceRecord, ["value"]), 0) ?? 0,
        tax: toNumber(pickValue<number | string>(traceRecord, ["tax"]), 0) ?? 0,
      };
    });
};

const normalizeProperty = (rawProperty: PropertyApiDTO): Property => {
  const propertyRecord = rawProperty as Record<string, unknown>;
  const rawId = pickValue<string | number>(propertyRecord, ["id", "idProperty", "propertyId"]);
  const id = toStringId(rawId, createFallbackId("property"));

  const ownerId = toStringId(
    pickValue<string | number>(propertyRecord, ["idOwner", "ownerId"]),
    ""
  );

  const owner = normalizeOwner(rawProperty.owner ?? rawProperty.ownerNavigation, ownerId || undefined);
  const images = normalizeImages(
    rawProperty.propertyImages ?? rawProperty.images ?? undefined,
    id
  );
  const traces = normalizeTraces(
    rawProperty.propertyTraces ?? rawProperty.traces ?? undefined,
    id
  );

  const price =
    toNumber(pickValue<number | string>(propertyRecord, ["priceProperty", "price"]), 0) ?? 0;
  const year = toNumber(pickValue<number | string>(propertyRecord, ["year"]), null);

  const resolvedImage =
    (pickValue<string>(propertyRecord, ["imageUrl"]) as string | null | undefined) ??
    images.find((image) => image.enabled && image.file)?.file ??
    owner?.photo ??
    null;

  return {
    id,
    idOwner: ownerId || owner?.idOwner || "",
    name: (pickValue<string>(propertyRecord, ["name"]) as string | undefined) || "Propiedad sin nombre",
    addressProperty:
      (pickValue<string>(propertyRecord, ["addressProperty", "address"]) as string | undefined) ||
      "Dirección no disponible",
    priceProperty: price,
    codeInternal: (pickValue<string>(propertyRecord, ["codeInternal"]) as string | undefined) ?? null,
    year,
    imageUrl: resolvedImage,
    owner: owner ?? null,
    images,
    traces,
  };
};

/**
 * Realiza una petición HTTP con manejo de errores
 */
async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({
        error: response.statusText,
      }));

      throw new ApiError(
        errorData.error || `Error ${response.status}`,
        response.status,
        response.statusText
      );
    }

    return await response.json();
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    // Error de red u otro error desconocido
    throw new ApiError(
      error instanceof Error ? error.message : "Error desconocido",
      0,
      "Network Error"
    );
  }
}

/**
 * Servicio para obtener todas las propiedades con filtros opcionales
 * @param filters - Filtros opcionales para la búsqueda
 * @param useCache - Si debe usar cache (default: true)
 * @returns Lista de propiedades que coinciden con los filtros
 * @throws {ApiError} Si ocurre un error en la petición
 */
export async function getProperties(
  filters?: PropertyFilters,
  useCache: boolean = true
): Promise<PropertiesResponse> {
  // Generar clave de cache basada en los filtros
  const cacheKey = `properties:${filters ? JSON.stringify(filters) : "all"}`;

  // Intentar obtener del cache si está habilitado
  if (useCache && typeof window !== "undefined") {
    const { cache } = await import("@/lib/utils/cache");
    const cached = cache.get<PropertiesResponse>(cacheKey);
    if (cached) {
      return cached;
    }
  }

  const queryString = filters ? buildQueryString(filters) : "";
  const endpoint = queryString
    ? `${API_ENDPOINTS.properties}?${queryString}`
    : API_ENDPOINTS.properties;

  const rawData = await fetchApi<PropertyApiDTO[]>(endpoint);
  const normalized = rawData.map(normalizeProperty);

  // Almacenar en cache si está habilitado
  if (useCache && typeof window !== "undefined") {
    const { cache } = await import("@/lib/utils/cache");
    // Cache más corto para búsquedas con filtros (2 min), más largo para todas (5 min)
    const ttl = filters ? 2 * 60 * 1000 : 5 * 60 * 1000;
    cache.set(cacheKey, normalized, ttl);
  }

  return normalized;
}

/**
 * Servicio para obtener una propiedad por su ID
 * @param id - ID de la propiedad
 * @param useCache - Si debe usar cache (default: true)
 * @returns Propiedad encontrada
 * @throws {ApiError} Si la propiedad no se encuentra (404) o ocurre otro error
 */
export async function getPropertyById(
  id: string,
  useCache: boolean = true
): Promise<PropertyResponse> {
  if (!id || id.trim() === "") {
    throw new ApiError("El ID no puede estar vacío", 400, "Bad Request");
  }

  const cacheKey = `property:${id}`;

  // Intentar obtener del cache si está habilitado
  if (useCache && typeof window !== "undefined") {
    const { cache } = await import("@/lib/utils/cache");
    const cached = cache.get<PropertyResponse>(cacheKey);
    if (cached) {
      return cached;
    }
  }

  const rawData = await fetchApi<PropertyApiDTO>(API_ENDPOINTS.propertyById(id));
  const normalized = normalizeProperty(rawData);

  // Almacenar en cache si está habilitado (10 minutos para detalles)
  if (useCache && typeof window !== "undefined") {
    const { cache } = await import("@/lib/utils/cache");
    cache.set(cacheKey, normalized, 10 * 60 * 1000);
  }

  return normalized;
}

