import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Card from "@/components/ui/Card";
import { MapPin } from "lucide-react";
import { formatCurrency } from "@/lib/utils/formatters";
import { getImageUrl, FALLBACK_IMAGE, isExternalUrl } from "@/lib/utils/imageUtils";
import type { Property } from "@/types/property";

export interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const [imageError, setImageError] = useState(false);
  const fallbackImage =
    property.images?.find((image) => image.enabled && image.file)?.file || null;
  const originalImageUrl = property.imageUrl || fallbackImage;
  const imageUrl = imageError ? FALLBACK_IMAGE : getImageUrl(originalImageUrl);

  return (
    <Link href={`/properties/${property.id}`}>
      <Card hover className="h-full flex flex-col border border-white">
        <div className="relative w-full h-56 bg-gray-200 overflow-hidden rounded-md">
          <Image
            src={imageUrl}
            alt={property.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="lazy"
            quality={60}
            fetchPriority="low"
            unoptimized={isExternalUrl(imageUrl) && imageUrl !== FALLBACK_IMAGE}
            onError={() => setImageError(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent" />
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <span className="px-4 py-1 text-xs font-semibold uppercase tracking-widest bg-white/90 text-gray-900 rounded-full shadow">
              Destacado
            </span>
          </div>
        </div>

        <div className="flex-1 flex flex-col p-6 gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-pink-500 font-semibold mb-2">
              Nueva publicación
            </p>
            <h3 className="text-2xl font-semibold text-gray-900 mb-3 leading-tight line-clamp-2">
              {property.name}
            </h3>
          </div>

          <div className="flex items-start text-gray-600 text-sm gap-2">
            <MapPin className="h-5 w-5 flex-shrink-0 text-pink-500" />
            <span className="line-clamp-2">{property.addressProperty}</span>
          </div>

          <div className="mt-auto">
            <p className="text-sm text-gray-500 mb-1">Desde</p>
            <div className="text-3xl font-semibold text-slate-900">
              {formatCurrency(property.priceProperty)}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              * Precio sujeto a disponibilidad y negociación
            </p>
          </div>
        </div>
      </Card>
    </Link>
  );
}

