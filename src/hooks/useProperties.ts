/**
 * Custom hook para manejar el estado y la lógica de las propiedades
 * Implementa el patrón de arquitectura limpia separando la lógica de negocio
 */

import { useState, useEffect, useCallback, useMemo } from "react";
import { getProperties, getPropertyById, ApiError } from "@/lib/api/propertyService";
import type { Property, PropertyFilters } from "@/types/property";

/**
 * Estado de carga y errores
 */
interface UsePropertiesState {
  properties: Property[];
  loading: boolean;
  error: string | null;
}

/**
 * Hook para obtener todas las propiedades con filtros
 * @param filters - Filtros opcionales para la búsqueda
 * @param autoFetch - Si debe obtener las propiedades automáticamente al montar (default: true)
 * @returns Objeto con propiedades, estado de carga, error y función para refrescar
 */
export function useProperties(filters?: PropertyFilters, autoFetch: boolean = true) {
  const [state, setState] = useState<UsePropertiesState>({
    properties: [],
    loading: false,
    error: null,
  });

  const filtersKey = useMemo(() => {
    if (!filters) return "";
    return JSON.stringify(filters);
  }, [filters]);

  const fetchProperties = useCallback(async (currentFilters?: PropertyFilters) => {
    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      const data = await getProperties(currentFilters || filters);
      setState({
        properties: data,
        loading: false,
        error: null,
      });
    } catch (error) {
      const errorMessage =
        error instanceof ApiError
          ? error.message
          : "Error al cargar las propiedades. Por favor, inténtalo de nuevo.";

      setState({
        properties: [],
        loading: false,
        error: errorMessage,
      });
    }
  }, [filters]);

  useEffect(() => {
    if (autoFetch) {
      fetchProperties(filters);
    }

  }, [filtersKey, autoFetch]);

  return {
    ...state,
    refetch: () => fetchProperties(filters),
  };
}

/**
 * Hook para obtener una propiedad por ID
 * @param id - ID de la propiedad
 * @param autoFetch - Si debe obtener la propiedad automáticamente al montar (default: true)
 * @returns Objeto con propiedad, estado de carga, error y función para refrescar
 */
export function useProperty(id: string | null, autoFetch: boolean = true) {
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProperty = useCallback(async () => {
    if (!id) {
      setError("ID no proporcionado");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await getPropertyById(id);
      setProperty(data);
      setError(null);
    } catch (err) {
      const errorMessage =
        err instanceof ApiError
          ? err.message
          : "Error al cargar la propiedad. Por favor, inténtalo de nuevo.";

      setError(errorMessage);
      setProperty(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (autoFetch) {
      fetchProperty();
    }
  }, [fetchProperty, autoFetch]);

  return {
    property,
    loading,
    error,
    refetch: fetchProperty,
  };
}

