/**
 * Configuración de la API
 * Centraliza la URL base del backend
 */

/**
 * URL base de la API backend
 * Por defecto usa localhost:5000 (HTTP) o localhost:5001 (HTTPS)
 * Puede ser sobrescrito con variables de entorno
 */
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

/**
 * Endpoints de la API
 */
export const API_ENDPOINTS = {
  properties: "/api/properties",
  propertyById: (id: string) => `/api/properties/${id}`,
} as const;

