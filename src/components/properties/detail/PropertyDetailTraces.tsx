
import { formatCurrency, formatSaleDate } from "@/lib/utils/formatters";
import type { PropertyTrace } from "@/types/property";

export interface PropertyDetailTracesProps {
  traces: PropertyTrace[];
}

export default function PropertyDetailTraces({ traces }: PropertyDetailTracesProps) {
  if (traces.length === 0) return null;

  return (
    <div className="mt-10">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Historial de transacciones
      </h3>
      <div className="space-y-4">
        {traces.map((trace) => (
          <div
            key={`${trace.id}-${trace.dateSale}`}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 border border-gray-100 rounded-2xl bg-white shadow-sm"
          >
            <div>
              <p className="text-base font-semibold text-gray-900">{trace.name}</p>
              <p className="text-sm text-gray-500">{formatSaleDate(trace.dateSale)}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-6">
              <div>
                <p className="text-xs uppercase text-gray-500 tracking-widest mb-1">
                  Valor
                </p>
                <p className="text-lg font-semibold text-gray-900">
                  {formatCurrency(trace.value)}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase text-gray-500 tracking-widest mb-1">
                  Impuesto
                </p>
                <p className="text-lg font-semibold text-gray-900">
                  {formatCurrency(trace.tax)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

