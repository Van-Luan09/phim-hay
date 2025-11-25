export default function MovieCardSkeleton() {
  return (
    <div className="relative group cursor-pointer animate-pulse">
      <div className="relative aspect-2/3 bg-gray-800 rounded-xl overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-t from-gray-900 to-transparent" />
      </div>
      <div className="mt-2 space-y-2">
        <div className="h-4 bg-gray-800 rounded w-3/4" />
        <div className="h-3 bg-gray-800 rounded w-1/2" />
      </div>
    </div>
  );
}
