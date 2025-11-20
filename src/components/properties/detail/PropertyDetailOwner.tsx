
import { useState } from "react";
import Image from "next/image";
import { formatSaleDate } from "@/lib/utils/formatters";
import { getImageUrl, FALLBACK_IMAGE, isExternalUrl } from "@/lib/utils/imageUtils";
import type { PropertyOwner } from "@/types/property";

export interface PropertyDetailOwnerProps {
  owner: PropertyOwner;
}

export default function PropertyDetailOwner({ owner }: PropertyDetailOwnerProps) {
  const [imageError, setImageError] = useState(false);
  const photoUrl = owner.photo && !imageError ? getImageUrl(owner.photo) : FALLBACK_IMAGE;

  return (
    <div className="mt-10">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Propietario</h3>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 border border-gray-100 rounded-2xl bg-white shadow-sm">
        <div className="relative w-20 h-20 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
          <Image
            src={photoUrl}
            alt={owner.name}
            fill
            className="object-cover"
            sizes="80px"
            quality={60}
            loading="lazy"
            fetchPriority="low"
            unoptimized={isExternalUrl(photoUrl) || photoUrl.startsWith("data:image")}
            onError={() => setImageError(true)}
          />
        </div>
        <div className="space-y-2">
          <p className="text-xl font-semibold text-gray-900">{owner.name}</p>
          {owner.address && (
            <p className="text-sm text-gray-600">{owner.address}</p>
          )}
          {owner.birthday && (
            <p className="text-sm text-gray-500">
              Cumpleaños: {formatSaleDate(owner.birthday)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

