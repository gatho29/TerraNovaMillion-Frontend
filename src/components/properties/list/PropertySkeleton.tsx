interface PropertySkeletonProps {
  count?: number;
}

const skeletonItems = (count: number) =>
  Array.from({ length: count }, (_, index) => (
    <div
      key={index}
      className="animate-pulse rounded-3xl bg-white shadow-lg overflow-hidden"
    >
      <div className="h-48 w-full bg-gray-200" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-1/2" />
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gray-200" />
          <div className="flex-1 space-y-2">
            <div className="h-3 bg-gray-200 rounded w-1/2" />
            <div className="h-3 bg-gray-200 rounded w-2/3" />
          </div>
        </div>
        <div className="flex gap-2">
          <div className="h-8 flex-1 bg-gray-200 rounded-lg" />
          <div className="h-8 flex-1 bg-gray-200 rounded-lg" />
        </div>
      </div>
    </div>
  ));

export default function PropertySkeleton({ count = 6 }: PropertySkeletonProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {skeletonItems(count)}
    </div>
  );
}


