
"use client";

import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { formatCurrency } from "@/lib/utils/formatters";
import type { Property } from "@/types/property";

export interface PropertyDetailHeaderProps {
  property: Property;
}

export default function PropertyDetailHeader({ property }: PropertyDetailHeaderProps) {
  const router = useRouter();

  return (
    <div className="mb-6 space-y-6">

      <div>
        <Button variant="backPage" size="sm" onClick={() => router.push("/")}>
          ← Volver a la lista
        </Button>
      </div>

      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          {property.name}
        </h1>
        <div className="text-3xl font-bold text-blue-600">
          {formatCurrency(property.priceProperty)}
        </div>
      </div>
    </div>
  );
}

