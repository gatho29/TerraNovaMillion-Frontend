export interface PropertyDetailInfoProps {
  propertyId: string;
  ownerId: string;
}

export default function PropertyDetailInfo({
  propertyId,
  ownerId,
}: PropertyDetailInfoProps) {
  // Props reservadas para futuros desarrollos
  void propertyId;
  void ownerId;
  return (

    /* Para posibles desarrollos a futuro */

    <div className="space-y-4">
      {/* <div className="flex items-center justify-between py-3 border-b border-gray-100">
        <span className="text-sm font-medium text-gray-500">ID de Propiedad</span>
        <span className="text-sm text-gray-900 font-mono">{propertyId}</span>
      </div>
      <div className="flex items-center justify-between py-3 border-b border-gray-100">
        <span className="text-sm font-medium text-gray-500">ID del Propietario</span>
        <span className="text-sm text-gray-900 font-mono">{ownerId}</span>
      </div> */}
    </div>
  );
}

