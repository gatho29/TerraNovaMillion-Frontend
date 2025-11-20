
"use client";

import Button from "@/components/ui/Button";

export interface HeroSearchCardProps {
  heroQuery: string;
  onQueryChange: (value: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  className?: string;
}

export default function HeroSearchCard({
  heroQuery,
  onQueryChange,
  onSubmit,
  className = "",
}: HeroSearchCardProps) {
  return (
    <div
      className={`bg-white/80 rounded-[32px] border border-white/50 p-6 sm:p-8 md:p-12 space-y-6 ${className}`}
    >
      <div className="space-y-3 text-center md:text-left">
        <span className="inline-flex items-center justify-center px-4 py-1 rounded-md bg-pink-600 text-white text-xs font-semibold uppercase tracking-[0.3em]">
          Déjate inspirar
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-900 leading-tight">
          Encuentra tu lugar ideal con TerraNovaMillion
        </h1>
        <p className="text-gray-600 text-base sm:text-lg">
          Viviendas únicas en ubicaciones extraordinarias. Explora nuestro
          portafolio curado de propiedades exclusivas.
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 flex flex-col md:flex-row gap-4 md:items-end shadow-lg border border-gray-200/50"
        aria-label="Formulario de búsqueda de propiedades"
      >
        <div className="flex-1">
          <label
            htmlFor="hero-search-input"
            className="text-xs uppercase tracking-wide text-gray-600 font-semibold block mb-1"
          >
            ¿Dónde buscas tu próximo hogar?
          </label>
          <input
            id="hero-search-input"
            type="text"
            value={heroQuery}
            onChange={(event) => {
              onQueryChange(event.target.value);
            }}
            placeholder="Ej. Chicó Norte, Bogotá"
            className="w-full bg-white text-gray-900 rounded-2xl px-4 py-3 text-base border border-gray-300 focus:outline-none focus:ring-4 focus:ring-pink-500/40 focus:border-transparent h-[48px]"
            aria-label="Buscar propiedades por ubicación"
            aria-describedby="hero-search-help"
            minLength={3}
          />
          <p id="hero-search-help" className="sr-only">
            Ingresa al menos 3 caracteres para buscar propiedades por ubicación
          </p>
        </div>

        <Button type="submit" className="h-[48px] w-full md:w-auto" aria-label="Buscar propiedades">
          Buscar
        </Button>
      </form>
    </div>
  );
}

