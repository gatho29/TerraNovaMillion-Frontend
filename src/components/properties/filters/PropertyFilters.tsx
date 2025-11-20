"use client";

import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { 
  validatePrice, 
  validatePriceRange, 
  normalizeText,
  handlePriceInput,
  removePriceFormatting,
  validateMinPriceDigits
} from "@/lib/utils/validation";
import type { PropertyFilters as PropertyFiltersType } from "@/types/property";

export interface PropertyFiltersProps {
  onFiltersChange: (filters: PropertyFiltersType) => void;
  initialFilters?: PropertyFiltersType;
}

export default function PropertyFilters({
  onFiltersChange,
  initialFilters,
}: PropertyFiltersProps) {
  const [name, setName] = useState(initialFilters?.name || "");
  const [addressProperty, setAddressProperty] = useState(
    initialFilters?.addressProperty || ""
  );
  const [minPrice, setMinPrice] = useState(
    initialFilters?.minPrice?.toString() || ""
  );
  const [maxPrice, setMaxPrice] = useState(
    initialFilters?.maxPrice?.toString() || ""
  );

  const isSyncingFromInitialRef = useRef(false);
  const prevInitialFiltersRef = useRef<string>("");

  useEffect(() => {
    const currentKey = JSON.stringify(initialFilters || {});
    
    if (currentKey !== prevInitialFiltersRef.current) {
      isSyncingFromInitialRef.current = true;
      prevInitialFiltersRef.current = currentKey;

      // Sincronizar estado desde initialFilters (necesario para mantener UI sincronizada con URL)
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setName(initialFilters?.name || "");
      setAddressProperty(initialFilters?.addressProperty || "");
      
      const minPriceValue = initialFilters?.minPrice?.toString() || "";
      const maxPriceValue = initialFilters?.maxPrice?.toString() || "";
      setMinPrice(minPriceValue ? handlePriceInput(minPriceValue) : "");
      setMaxPrice(maxPriceValue ? handlePriceInput(maxPriceValue) : "");

      isSyncingFromInitialRef.current = false;
    }
  }, [initialFilters]);


  const buildFiltersFromState = useCallback((): PropertyFiltersType => {
    const trimmedName = name.trim();
    const trimmedAddress = addressProperty.trim();
    
    const minPriceWithoutFormat = minPrice ? removePriceFormatting(minPrice) : "";
    const maxPriceWithoutFormat = maxPrice ? removePriceFormatting(maxPrice) : "";
    
    const parsedMinPrice = minPriceWithoutFormat ? parseFloat(minPriceWithoutFormat) : undefined;
    const parsedMaxPrice = maxPriceWithoutFormat ? parseFloat(maxPriceWithoutFormat) : undefined;

    const minPriceDigits = minPriceWithoutFormat.length;
    const maxPriceDigits = maxPriceWithoutFormat.length;
    
    const validMinPrice =
      parsedMinPrice !== undefined && 
      validatePrice(parsedMinPrice) && 
      minPriceDigits > 7
        ? parsedMinPrice
        : undefined;
    const validMaxPrice =
      parsedMaxPrice !== undefined && 
      validatePrice(parsedMaxPrice) && 
      maxPriceDigits > 7
        ? parsedMaxPrice
        : undefined;

    const isValidRange =
      !validMinPrice || !validMaxPrice || validatePriceRange(validMinPrice, validMaxPrice);

    const filters: PropertyFiltersType = {};
    
    if (trimmedName.length >= 4) {
      filters.name = normalizeText(trimmedName);
    }
    
    if (trimmedAddress.length >= 4) {
      filters.addressProperty = normalizeText(trimmedAddress);
    }
    
    if (validMinPrice && isValidRange) {
      filters.minPrice = validMinPrice;
    }
    
    if (validMaxPrice && isValidRange) {
      filters.maxPrice = validMaxPrice;
    }

    return filters;
  }, [name, addressProperty, minPrice, maxPrice]);

  const handleSearch = useCallback(() => {
    if (isSyncingFromInitialRef.current) return;
    
    const filters = buildFiltersFromState();
    onFiltersChange(filters);
  }, [buildFiltersFromState, onFiltersChange]);

  const handleClear = () => {
    setName("");
    setAddressProperty("");
    setMinPrice("");
    setMaxPrice("");
    onFiltersChange({});
  };

  const hasFilters = Boolean(name || addressProperty || minPrice || maxPrice);
  const hasValidFilters = useMemo(() => {
    const trimmedName = name.trim();
    const trimmedAddress = addressProperty.trim();
    const hasValidText = trimmedName.length >= 4 || trimmedAddress.length >= 4;
    
    const minPriceWithoutFormat = minPrice ? removePriceFormatting(minPrice) : "";
    const maxPriceWithoutFormat = maxPrice ? removePriceFormatting(maxPrice) : "";
    
    const parsedMinPrice = minPriceWithoutFormat ? parseFloat(minPriceWithoutFormat) : undefined;
    const parsedMaxPrice = maxPriceWithoutFormat ? parseFloat(maxPriceWithoutFormat) : undefined;
    
    const hasValidMinPrice = parsedMinPrice !== undefined && 
                             validatePrice(parsedMinPrice) && 
                             minPriceWithoutFormat.length > 7;
    const hasValidMaxPrice = parsedMaxPrice !== undefined && 
                             validatePrice(parsedMaxPrice) && 
                             maxPriceWithoutFormat.length > 7;
    
    let hasValidPrice = false;
    if (hasValidMinPrice && hasValidMaxPrice) {
      hasValidPrice = validatePriceRange(parsedMinPrice!, parsedMaxPrice!);
    } else {
      hasValidPrice = hasValidMinPrice || hasValidMaxPrice;
    }
    
    return hasValidText || hasValidPrice;
  }, [name, addressProperty, minPrice, maxPrice]);

  return (
    <Card className="mb-12 relative overflow-visible" padding="lg">
      <div className="absolute inset-x-6 -top-3 h-6 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-full blur-2xl opacity-20 pointer-events-none" />
      <div className="space-y-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-pink-600 font-semibold">
              Filtros avanzados
            </p>
            <h2 className="text-3xl font-semibold text-gray-900">
              Personaliza tu búsqueda
            </h2>
            <p className="text-gray-500">
              Ajusta los parámetros y encuentra el espacio perfecto para ti.
            </p>
          </div>
          <div className="flex gap-2">
            {hasFilters && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleClear}
                aria-label="Limpiar todos los filtros de búsqueda"
              >
                Limpiar filtros
              </Button>
            )}
            <Button
              size="sm"
              onClick={handleSearch}
              disabled={!hasValidFilters}
              aria-label="Buscar propiedades con los filtros ingresados"
            >
              Buscar
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          <Input
            label="Nombre"
            placeholder="Ej. Casa con jardín"
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            aria-label="Filtro por nombre de propiedad"
            aria-describedby="name-filter-help"
          />
          <p id="name-filter-help" className="sr-only">
            Ingresa al menos 3 caracteres para buscar por nombre
          </p>

          <Input
            label="Ubicación"
            placeholder="Ej. Chicó Norte, Bogotá"
            value={addressProperty}
            onChange={(e) => setAddressProperty(e.target.value)}
            type="text"
            aria-label="Filtro por ubicación de propiedad"
            aria-describedby="address-filter-help"
          />
          <p id="address-filter-help" className="sr-only">
            Ingresa al menos 3 caracteres para buscar por dirección
          </p>

          <Input
            label="Precio mínimo"
            placeholder="COP 500.000.000"
            value={minPrice}
            onChange={(e) => {
              const formatted = handlePriceInput(e.target.value);
              setMinPrice(formatted);
            }}
            type="text"
            inputMode="numeric"
            aria-label="Precio mínimo en pesos colombianos"
            aria-describedby="min-price-filter-help"
            error={
              minPrice && !validateMinPriceDigits(minPrice)
                ? "Debe digitar más de 7 dígitos"
                : undefined
            }
          />
          <p id="min-price-filter-help" className="sr-only">
            Ingresa el precio mínimo en números (más de 7 dígitos). Se formateará automáticamente con puntos cada 3 dígitos.
          </p>

          <Input
            label="Precio máximo"
            placeholder="COP 2.000.000.000"
            value={maxPrice}
            onChange={(e) => {
              const formatted = handlePriceInput(e.target.value);
              setMaxPrice(formatted);
            }}
            type="text"
            inputMode="numeric"
            aria-label="Precio máximo en pesos colombianos"
            aria-describedby="max-price-filter-help"
            error={
              maxPrice && !validateMinPriceDigits(maxPrice)
                ? "Debe digitar más de 7 dígitos"
                : undefined
            }
          />
          <p id="max-price-filter-help" className="sr-only">
            Ingresa el precio máximo en números (más de 7 dígitos). Se formateará automáticamente con puntos cada 3 dígitos. Debe ser mayor o igual al precio mínimo.
          </p>
        </div>
      </div>
    </Card>
  );
}
