/**
 * Hook personalizado para manejar la lógica del carrusel del hero banner
 * Gestiona el cambio automático de imágenes y las transiciones
 */

import { useState, useEffect, useCallback } from "react";
import type { Property } from "@/types/property";

interface UseHeroCarouselProps {
  properties: Property[];
  autoRotateInterval?: number;
  transitionDuration?: number;
}

export function useHeroCarousel({
  properties,
  autoRotateInterval = 6000,
  transitionDuration = 800,
}: UseHeroCarouselProps) {
  const [heroIndex, setHeroIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [prevHeroIndex, setPrevHeroIndex] = useState(0);

  const heroProperties = properties.filter((property) => property.imageUrl).slice(0, 6);

  useEffect(() => {
    if (heroProperties.length <= 1) {
      return;
    }

    const interval = setInterval(() => {
      setHeroIndex((prev) => {
        const next = (prev + 1) % heroProperties.length;
        setPrevHeroIndex(prev);
        setIsTransitioning(true);
        // Usar requestAnimationFrame para mejor performance
        requestAnimationFrame(() => {
          setTimeout(() => setIsTransitioning(false), transitionDuration);
        });
        return next;
      });
    }, autoRotateInterval);

    return () => clearInterval(interval);
  }, [heroProperties.length, autoRotateInterval, transitionDuration]);

  const activeHeroIndex =
    heroProperties.length > 0 ? heroIndex % heroProperties.length : 0;
  const activePrevHeroIndex =
    heroProperties.length > 0 ? prevHeroIndex % heroProperties.length : 0;

  const handleHeroIndexChange = useCallback(
    (newIndex: number) => {
      if (
        newIndex === activeHeroIndex ||
        newIndex < 0 ||
        newIndex >= heroProperties.length
      ) {
        return;
      }
      setPrevHeroIndex(activeHeroIndex);
      setIsTransitioning(true);
      setTimeout(() => {
        setHeroIndex(newIndex);
        setTimeout(() => setIsTransitioning(false), transitionDuration);
      }, 10);
    },
    [activeHeroIndex, heroProperties.length, transitionDuration]
  );

  return {
    heroProperties,
    heroIndex: activeHeroIndex,
    prevHeroIndex: activePrevHeroIndex,
    isTransitioning,
    handleHeroIndexChange,
  };
}

