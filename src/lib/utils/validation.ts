export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, "") 
    .replace(/javascript:/gi, "") 
    .replace(/on\w+=/gi, "") 
    .trim();
}

/**
 * Valida que un string tenga al menos una longitud mínima
 * @param value - Valor a validar
 * @param minLength - Longitud mínima
 * @returns true si es válido
 */
export function validateMinLength(value: string, minLength: number): boolean {
  return value.trim().length >= minLength;
}


export function validateRange(value: number, min: number, max: number): boolean {
  return value >= min && value <= max;
}


export function validatePrice(value: number): boolean {
  return !isNaN(value) && value >= 0 && isFinite(value);
}


export function validatePriceRange(minPrice: number, maxPrice: number): boolean {
  if (!minPrice || !maxPrice) return true; // Si uno está vacío, es válido
  return maxPrice >= minPrice;
}


export function normalizeText(text: string): string {
  return text
    .normalize("NFD") // Descompone los caracteres con acentos
    .replace(/[\u0300-\u036f]/g, "") // Elimina los diacríticos (acentos)
    .toLowerCase() // Convierte a minúsculas
    .trim();
}


export function removePriceFormatting(value: string): string {
  return value.replace(/\./g, "");
}


export function formatPrice(value: string): string {
  const digitsOnly = value.replace(/[^0-9]/g, "");
  
  return digitsOnly.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}


export function handlePriceInput(value: string): string {
  const digitsOnly = value.replace(/[^0-9]/g, "");

  return formatPrice(digitsOnly);
}

export function validateMinPriceDigits(value: string): boolean {
  const digitsOnly = removePriceFormatting(value);
  return digitsOnly.length > 7;
}

