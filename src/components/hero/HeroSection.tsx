"use client";

import { useState } from "react";
import Image from "next/image";
import { useHeroCarousel } from "@/hooks/useHeroCarousel";
import HeroSearchCard from "./HeroSearchCard";
import HeroHighlight from "./HeroHighlight";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getImageUrl, FALLBACK_IMAGE, isExternalUrl } from "@/lib/utils/imageUtils";
import type { Property } from "@/types/property";

export interface HeroSectionProps {
  properties: Property[];
  heroQuery: string;
  onQueryChange: (value: string) => void;
  onSearchSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

export default function HeroSection({
  properties,
  heroQuery,
  onQueryChange,
  onSearchSubmit,
}: HeroSectionProps) {
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  
  const {
    heroProperties,
    heroIndex,
    prevHeroIndex,
    isTransitioning,
    handleHeroIndexChange,
  } = useHeroCarousel({ properties });

  const currentProperty = heroProperties[heroIndex];
  
  const handleImageError = (propertyId: string) => {
    setImageErrors((prev) => ({ ...prev, [propertyId]: true }));
  };
  
  const getImageSrc = (property: Property | undefined) => {
    if (!property) return FALLBACK_IMAGE;
    const hasError = imageErrors[property.id];
    return hasError ? FALLBACK_IMAGE : getImageUrl(property.imageUrl);
  };
  
  const shouldUnoptimize = (src: string) => {
    return isExternalUrl(src) && src !== FALLBACK_IMAGE;
  };

  return (
    <section className="relative h-[520px] overflow-hidden">
      <div className="absolute inset-0">
        {isTransitioning && heroProperties[prevHeroIndex] && (
          <div
            key={`prev-wrapper-${heroProperties[prevHeroIndex]?.id || "fallback"}`}
            className="absolute inset-0"
            style={{ animation: "fadeOut 0.7s ease-in-out forwards" }}
          >
            <Image
              src={getImageSrc(heroProperties[prevHeroIndex])}
              alt={heroProperties[prevHeroIndex]?.name || "Hero TerraNova"}
              fill
              className="object-cover object-center"
              sizes="100vw"
              quality={50}
              loading="lazy"
              fetchPriority="low"
              unoptimized={shouldUnoptimize(getImageSrc(heroProperties[prevHeroIndex]))}
              onError={() => {
                if (heroProperties[prevHeroIndex]?.id) {
                  handleImageError(heroProperties[prevHeroIndex].id);
                }
              }}
            />
          </div>
        )}

        <div
          key={`current-wrapper-${currentProperty?.id || "fallback"}`}
          className="absolute inset-0"
          style={
            isTransitioning ? { animation: "fadeIn 0.7s ease-in-out forwards" } : { opacity: 1 }
          }
        >
          <Image
            src={getImageSrc(currentProperty)}
            alt={currentProperty?.name || "Hero TerraNova"}
            fill
            priority={heroIndex === 0}
            loading={heroIndex === 0 ? "eager" : "lazy"}
            className="object-cover object-center"
            sizes="100vw"
            quality={heroIndex === 0 ? 85 : 50}
            fetchPriority={heroIndex === 0 ? "high" : "low"}
            unoptimized={shouldUnoptimize(getImageSrc(currentProperty))}
            onError={() => {
              if (currentProperty?.id) {
                handleImageError(currentProperty.id);
              }
            }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/25 to-transparent z-10" />
      </div>

      {heroProperties.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Ver propiedad anterior"
            onClick={() => {
              const newIndex =
                (heroIndex - 1 + heroProperties.length) % heroProperties.length;
              handleHeroIndexChange(newIndex);
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white w-11 h-11 rounded-full flex items-center justify-center transition-colors z-30 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Ver propiedad siguiente"
            onClick={() => {
              const newIndex = (heroIndex + 1) % heroProperties.length;
              handleHeroIndexChange(newIndex);
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white w-11 h-11 rounded-full flex items-center justify-center transition-colors z-30 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      <div className="absolute inset-0 flex items-center z-20">
        <div className="container mx-auto px-4 flex flex-col gap-6">
          <HeroSearchCard
            heroQuery={heroQuery}
            onQueryChange={onQueryChange}
            onSubmit={onSearchSubmit}
            className="hidden xl:block max-w-3xl"
          />
        </div>
      </div>

      <div className="absolute bottom-6 right-6 max-w-[85%] z-25">
        <HeroHighlight
          className="w-full sm:w-auto"
          href={currentProperty?.id ? `/properties/${currentProperty.id}` : undefined}
          description={currentProperty?.addressProperty || "Colección TerraNova"}
          price={currentProperty?.priceProperty ?? null}
        />
      </div>
    </section>
  );
}

