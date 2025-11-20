"use client";

import { useRouter } from "next/navigation";
import Card from "@/components/ui/Card";
import ErrorMessage from "@/components/ui/ErrorMessage";
import Button from "@/components/ui/Button";
import PropertyDetailSkeleton from "./PropertyDetailSkeleton";
import PropertyDetailHeader from "./PropertyDetailHeader";
import PropertyDetailImages from "./PropertyDetailImages";
import PropertyDetailAddress from "./PropertyDetailAddress";
import PropertyDetailFeatures from "./PropertyDetailFeatures";
import PropertyDetailInfo from "./PropertyDetailInfo";
import PropertyDetailOwner from "./PropertyDetailOwner";
import PropertyDetailTraces from "./PropertyDetailTraces";
import { useProperty } from "@/hooks/useProperties";

export interface PropertyDetailContentProps {
  id: string;
}

export default function PropertyDetailContent({ id }: PropertyDetailContentProps) {
  const router = useRouter();
  const { property, loading, error, refetch } = useProperty(id, true);

  if (loading) {
    return <PropertyDetailSkeleton />;
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <ErrorMessage message={error} onRetry={refetch} className="my-8" />
        <div className="text-center">
          <Button variant="backPage" onClick={() => router.push("/")}>
            Volver a la lista
          </Button>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Propiedad no encontrada
          </h2>
          <p className="text-gray-600 mb-6">
            La propiedad que buscas no existe o ha sido eliminada.
          </p>
          <Button variant="backPage" onClick={() => router.push("/")}>
            Volver a la lista
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <PropertyDetailHeader property={property} />

      <Card padding="none" className="overflow-hidden">
        <PropertyDetailImages property={property} />

        <div className="p-6 md:p-8">
          <PropertyDetailAddress address={property.addressProperty} />

          <PropertyDetailFeatures
            codeInternal={property.codeInternal}
            year={property.year}
          />

          <PropertyDetailInfo propertyId={property.id} ownerId={property.idOwner} />

          {property.owner && <PropertyDetailOwner owner={property.owner} />}

          {property.traces && property.traces.length > 0 && (
            <PropertyDetailTraces traces={property.traces} />
          )}
        </div>
      </Card>
    </div>
  );
}

