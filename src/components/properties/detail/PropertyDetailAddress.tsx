import { formatAddress } from "@/lib/utils/formatters";

export interface PropertyDetailAddressProps {
  address: string;
}

export default function PropertyDetailAddress({ address }: PropertyDetailAddressProps) {
  return (
    <div className="mb-8 pb-8 border-b border-gray-200">
      <div className="flex items-start">
        <svg
          className="h-6 w-6 text-gray-500 mr-3 mt-1 flex-shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
        <div>
          <h3 className="text-sm font-medium text-gray-500 mb-1">Dirección</h3>
          <p className="text-lg text-gray-900">{formatAddress(address)}</p>
        </div>
      </div>
    </div>
  );
}

