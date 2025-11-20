"use client";

import { useCallback, useMemo } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import type { PropertyFilters } from "@/types/property";

export interface SearchParamsState {
  filters: PropertyFilters;
  page: number;
}

const DEFAULT_PAGE = 1;

function parseSearchParamsFromString(searchString: string): SearchParamsState {
  const searchParams = new URLSearchParams(searchString);

  const name = searchParams.get("name") || undefined;
  const addressProperty =
    searchParams.get("address") || searchParams.get("addressProperty") || undefined;
  const minPriceParam = searchParams.get("minPrice");
  const maxPriceParam = searchParams.get("maxPrice");
  const pageParam = searchParams.get("page");

  const filters: PropertyFilters = {};

  if (name && name.length >= 4) {
    filters.name = name;
  }

  if (addressProperty && addressProperty.length >= 4) {
    filters.addressProperty = addressProperty;
  }

  if (minPriceParam) {
    const minPrice = parseFloat(minPriceParam);
    if (!Number.isNaN(minPrice) && minPrice > 0) {
      filters.minPrice = minPrice;
    }
  }

  if (maxPriceParam) {
    const maxPrice = parseFloat(maxPriceParam);
    if (!Number.isNaN(maxPrice) && maxPrice > 0) {
      filters.maxPrice = maxPrice;
    }
  }

  const parsed = pageParam ? parseInt(pageParam, 10) : DEFAULT_PAGE;
  const page = Number.isNaN(parsed) || parsed < 1 ? DEFAULT_PAGE : parsed;

  return { filters, page };
}

function buildSearchParams(filters: PropertyFilters, page: number): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.name && filters.name.length >= 4) {
    params.set("name", filters.name);
  }

  if (filters.addressProperty && filters.addressProperty.length >= 4) {
    params.set("address", filters.addressProperty);
  }

  if (filters.minPrice !== undefined && filters.minPrice > 0) {
    params.set("minPrice", String(filters.minPrice));
  }

  if (filters.maxPrice !== undefined && filters.maxPrice > 0) {
    params.set("maxPrice", String(filters.maxPrice));
  }

  if (page > 1) {
    params.set("page", String(page));
  }

  return params;
}

export function useSearchParamsSync() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchString = searchParams?.toString() ?? "";
  const urlState = useMemo(() => parseSearchParamsFromString(searchString), [searchString]);

  const updateFilters = useCallback(
    (filters: PropertyFilters) => {
      const params = buildSearchParams(filters, DEFAULT_PAGE);
      const search = params.toString();
      const newURL = search ? `${pathname}?${search}` : pathname;
      const current = `${pathname}${searchString ? `?${searchString}` : ""}`;
      if (newURL === current) return;

      router.replace(newURL, { scroll: false });
    },
    [pathname, router, searchString]
  );

  const updatePage = useCallback(
    (page: number) => {
      if (page < 1) {
        return;
      }

      const currentFilters = urlState.filters;
      
      const params = buildSearchParams(currentFilters, page);
      const search = params.toString();
      const newURL = search ? `${pathname}?${search}` : pathname;

      const currentURL = `${pathname}${searchString ? `?${searchString}` : ""}`;
      
      if (newURL === currentURL) {
        return;
      }

      router.replace(newURL, { scroll: false });
    },
    [pathname, router, searchString, urlState.filters]
  );

  const clearFilters = useCallback(() => {
    const current = `${pathname}${searchString ? `?${searchString}` : ""}`;
    if (current === pathname) return;
    router.replace(pathname, { scroll: false });
  }, [pathname, router, searchString]);

  return {
    filters: urlState.filters,
    page: urlState.page,
    updateFilters,
    updatePage,
    clearFilters,
  };
}
