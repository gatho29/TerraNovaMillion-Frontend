import Image from "next/image";
import PropertyCard from "./PropertyCard";
import PropertySkeleton from "./PropertySkeleton";
import ErrorMessage from "@/components/ui/ErrorMessage";
import { FALLBACK_IMAGE } from "@/lib/utils/imageUtils";
import type { Property } from "@/types/property";

export interface PropertyListProps {
  properties: Property[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

export default function PropertyList({
  properties,
  loading = false,
  error = null,
  onRetry,
}: PropertyListProps) {
  const isInitialLoading = loading && properties.length === 0;

  if (isInitialLoading) {
    return (
      <div className="py-4">
        <PropertySkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <ErrorMessage message={error} onRetry={onRetry} className="my-8" />
    );
  }

  if (properties.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto w-32 h-32 md:w-40 md:h-40 relative mb-6">
          <Image
            src={FALLBACK_IMAGE}
            alt="No se encontraron propiedades"
            fill
            className="object-contain"
            sizes="(max-width: 768px) 128px, 160px"
            loading="lazy"
          />
        </div>
        <h3 className="mt-2 text-lg md:text-xl font-medium text-gray-900">
          Ups, No se encontraron propiedades
        </h3>
        <p className="mt-1 text-sm md:text-base text-gray-500">
          Intenta ajustar los filtros de búsqueda
        </p>
      </div>
    );
  }

  return (
    <div className="relative">
      {loading && (
        <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px] rounded-3xl flex items-center justify-center z-10 p-4 pointer-events-none">
          <PropertySkeleton count={Math.min(properties.length || 3, 6)} />
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
}

