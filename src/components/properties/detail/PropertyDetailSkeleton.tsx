/**
 * Skeleton loader para la página de detalles de propiedad
 */

export default function PropertyDetailSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl space-y-6">
      {/* Botón de volver skeleton */}
      <div className="h-9 w-32 bg-gray-200 rounded-lg animate-pulse" />

      {/* Card skeleton */}
      <div className="bg-white rounded-3xl overflow-hidden shadow-lg">
        {/* Imagen principal skeleton */}
        <div className="w-full h-64 md:h-96 bg-gray-200 animate-pulse" />

        {/* Contenido skeleton */}
        <div className="p-6 md:p-8 space-y-6">
          {/* Título y precio */}
          <div className="space-y-3">
            <div className="h-10 bg-gray-200 rounded-lg w-3/4 animate-pulse" />
            <div className="h-8 bg-gray-200 rounded-lg w-1/3 animate-pulse" />
          </div>

          {/* Dirección skeleton */}
          <div className="pb-8 border-b border-gray-200">
            <div className="h-6 bg-gray-200 rounded w-1/4 mb-2 animate-pulse" />
            <div className="h-5 bg-gray-200 rounded w-2/3 animate-pulse" />
          </div>

          {/* Características skeleton */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl border border-gray-100 bg-gray-50">
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-2 animate-pulse" />
              <div className="h-6 bg-gray-200 rounded w-3/4 animate-pulse" />
            </div>
            <div className="p-4 rounded-2xl border border-gray-100 bg-gray-50">
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-2 animate-pulse" />
              <div className="h-6 bg-gray-200 rounded w-3/4 animate-pulse" />
            </div>
          </div>

          {/* Información adicional skeleton */}
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="h-4 bg-gray-200 rounded w-1/3 animate-pulse" />
              <div className="h-4 bg-gray-200 rounded w-1/4 animate-pulse" />
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="h-4 bg-gray-200 rounded w-1/3 animate-pulse" />
              <div className="h-4 bg-gray-200 rounded w-1/4 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

