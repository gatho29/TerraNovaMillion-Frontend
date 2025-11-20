
"use client";

import { useMemo, useState, useCallback, lazy, Suspense, useEffect, useRef } from "react";
import HeroSection from "@/components/hero/HeroSection";
import HeroSearchCard from "@/components/hero/HeroSearchCard";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { useProperties } from "@/hooks/useProperties";
import { useSearchParamsSync } from "@/hooks/useSearchParamsSync";
import { ITEMS_PER_PAGE } from "@/lib/constants";
import { normalizeText } from "@/lib/utils/validation";
import type { PropertyFilters as PropertyFiltersType } from "@/types/property";

// Lazy loading de componentes pesados para reducir TBT
const PropertyList = lazy(() => import("@/components/properties/list/PropertyList"));
const SectionHeader = lazy(() => import("@/components/properties/shared/SectionHeader"));
const PropertyFilters = lazy(() => import("@/components/properties/filters/PropertyFilters"));
const Pagination = lazy(() => import("@/components/ui/Pagination"));

export default function PropertySearchContent() {
  const { filters, page, updateFilters, updatePage, clearFilters } = useSearchParamsSync();
  const [heroQuery, setHeroQuery] = useState(filters.addressProperty || "");
  const isUserTypingRef = useRef(false);
  const { properties, loading, error, refetch } = useProperties(filters, true);
  const hasClearedOnMountRef = useRef(false);
  
  useEffect(() => {
    if (hasClearedOnMountRef.current) return;
    hasClearedOnMountRef.current = true;
    
    try {
      const navigationType = window.performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      const isRefresh = navigationType?.type === 'reload';
      
      if (isRefresh) {
        const hasFilters = Object.keys(filters).length > 0;
        const hasPageParam = page > 1;
        
        if (hasFilters || hasPageParam) {
          clearFilters();
          setHeroQuery("");
        }
      }
    } catch {
      // Silenciar errores de detección de refresh
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const filtersKey = useMemo(() => JSON.stringify(filters), [filters]);

  const totalPages = Math.ceil(properties.length / ITEMS_PER_PAGE);
  const visibleProperties = useMemo(() => {
    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return properties.slice(startIndex, endIndex);
  }, [properties, page]);

  // Solo pasar las primeras 6 propiedades al Hero para optimizar LCP
  const heroProperties = useMemo(() => {
    return properties.slice(0, 6);
  }, [properties]);

  useEffect(() => {
    if (!isUserTypingRef.current) {
      const addressFromFilters = filters.addressProperty || "";
      if (heroQuery !== addressFromFilters) {
        setHeroQuery(addressFromFilters);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.addressProperty]);


  const lastFiltersKeyRef = useRef(filtersKey);
  
  useEffect(() => {
    if (filtersKey !== lastFiltersKeyRef.current) {
      lastFiltersKeyRef.current = filtersKey;
      if (totalPages > 0 && page > totalPages) {
        updatePage(1);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtersKey]);

  const applyFilters = useCallback(
    (
      nextFilters:
        | PropertyFiltersType
        | ((prev: PropertyFiltersType) => PropertyFiltersType)
    ) => {
      const computed =
        typeof nextFilters === "function"
          ? (nextFilters as (prev: PropertyFiltersType) => PropertyFiltersType)(filters)
          : nextFilters;

      updateFilters(computed);
    },
    [filters, updateFilters]
  );

  const handleHeroSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    isUserTypingRef.current = false;
    const trimmedQuery = heroQuery.trim();
    const nextFilters: PropertyFiltersType = { ...filters };
    
    if (trimmedQuery.length >= 4) {
      nextFilters.addressProperty = normalizeText(trimmedQuery);
    } else {
      delete nextFilters.addressProperty;
    }
    
    updateFilters(nextFilters);
  };

  const handlePageChange = useCallback(
    (newPage: number) => {
      if (newPage < 1 || (totalPages > 0 && newPage > totalPages)) {
        return;
      }
      
      if (newPage === page) {
        return;
      }
      
      updatePage(newPage);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [updatePage, totalPages, page]
  );

  return (
    <>
      <HeroSection
        properties={heroProperties}
        heroQuery={heroQuery}
        onQueryChange={(value) => {
          isUserTypingRef.current = true;
          setHeroQuery(value);
        }}
        onSearchSubmit={handleHeroSearch}
      />

      <section className="container mx-auto px-4 mt-6 mb-6 xl:hidden">
        <HeroSearchCard
          heroQuery={heroQuery}
          onQueryChange={(value) => {
            isUserTypingRef.current = true;
            setHeroQuery(value);
          }}
          onSubmit={handleHeroSearch}
        />
      </section>

      <section className="container mx-auto px-4 mt-8 relative z-10">
        <Suspense fallback={<LoadingSpinner size="md" />}>
          <PropertyFilters
            key={filtersKey}
            onFiltersChange={applyFilters}
            initialFilters={filters}
          />
        </Suspense>
      </section>

      <section className="container mx-auto px-4 pb-16 space-y-6">
        <Suspense fallback={null}>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <SectionHeader
              subtitle="Últimas publicaciones"
              title="Propiedades seleccionadas para ti"
            />
          </div>
        </Suspense>

        <Suspense fallback={<LoadingSpinner size="md" />}>
          <PropertyList
            properties={visibleProperties}
            loading={loading}
            error={error}
            onRetry={refetch}
          />
        </Suspense>

        {properties.length > ITEMS_PER_PAGE && (
          <div className="mt-8">
            <Suspense fallback={null}>
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </Suspense>
          </div>
        )}
      </section>
    </>
  );
}

