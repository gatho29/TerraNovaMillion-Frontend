import { useState } from "react";
import Image from "next/image";
import { getImageUrl, FALLBACK_IMAGE, isExternalUrl } from "@/lib/utils/imageUtils";
import type { Property } from "@/types/property";

export interface PropertyDetailImagesProps {
  property: Property;
}

export default function PropertyDetailImages({ property }: PropertyDetailImagesProps) {
  const [mainImageError, setMainImageError] = useState(false);
  const [galleryErrors, setGalleryErrors] = useState<Record<string, boolean>>({});
  
  const originalImageUrl = property.imageUrl;
  const imageUrl = mainImageError ? FALLBACK_IMAGE : getImageUrl(originalImageUrl);
  const galleryImages =
    property.images?.filter((image) => image.file && image.file !== property.imageUrl) ?? [];

  const handleGalleryError = (imageId: string) => {
    setGalleryErrors((prev) => ({ ...prev, [imageId]: true }));
  };

  return (
    <>
      <div className="relative w-full h-64 md:h-96 bg-gray-200">
        <Image
          src={imageUrl}
          alt={property.name}
          fill
          className="object-cover"
          priority
          loading="eager"
          sizes="100vw"
          quality={80}
          fetchPriority="high"
          unoptimized={isExternalUrl(imageUrl) && imageUrl !== FALLBACK_IMAGE}
          onError={() => setMainImageError(true)}
        />
      </div>

      {galleryImages.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 p-4 border-b border-gray-100 bg-gray-50">
          {galleryImages.slice(0, 6).map((image) => {
            const imageKey = `${image.id}-${image.file}`;
            const hasError = galleryErrors[imageKey];
            const imageSrc = hasError ? FALLBACK_IMAGE : getImageUrl(image.file);
            
            return (
              <div
                key={imageKey}
                className="relative h-32 rounded-2xl overflow-hidden bg-gray-100"
              >
                <Image
                  src={imageSrc}
                  alt={`Vista adicional de ${property.name}`}
                  fill
                  className="object-cover"
                  loading="lazy"
                  quality={50}
                  fetchPriority="low"
                  sizes="(max-width: 768px) 50vw, 33vw"
                  unoptimized={isExternalUrl(imageSrc) && imageSrc !== FALLBACK_IMAGE}
                  onError={() => handleGalleryError(imageKey)}
                />
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

