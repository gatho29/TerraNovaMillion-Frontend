
export interface PropertyDetailFeaturesProps {
  codeInternal?: string | null;
  year?: number | null;
}

export default function PropertyDetailFeatures({
  codeInternal,
  year,
}: PropertyDetailFeaturesProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
      <div className="p-4 rounded-2xl border border-gray-100 bg-gray-50">
        <p className="text-xs uppercase text-gray-500 tracking-widest mb-1">
          Código interno
        </p>
        <p className="text-lg font-semibold text-gray-900">
          {codeInternal || "No disponible"}
        </p>
      </div>
      <div className="p-4 rounded-2xl border border-gray-100 bg-gray-50">
        <p className="text-xs uppercase text-gray-500 tracking-widest mb-1">Año</p>
        <p className="text-lg font-semibold text-gray-900">{year ?? "N/D"}</p>
      </div>
    </div>
  );
}

