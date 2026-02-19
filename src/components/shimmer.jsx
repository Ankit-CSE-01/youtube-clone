export default function Shimmer() {
  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden">
      {/* Skeleton Thumbnail */}
      <div className="relative aspect-video skeleton"></div>
      
      {/* Skeleton Info */}
      <div className="p-3 space-y-2">
        <div className="skeleton h-3 w-full rounded"></div>
        <div className="skeleton h-3 w-5/6 rounded"></div>
        <div className="skeleton h-2 w-1/2 rounded"></div>
      </div>
    </div>
  );
}