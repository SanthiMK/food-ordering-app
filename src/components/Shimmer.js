const Shimmer = () => {
  return (
    <div className="flex flex-wrap gap-4 justify-start p-4">
      {Array.from({ length: 12 }).map((_, index) => (
        <div
          key={index}
          className="w-52 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
        >
          {/* Image placeholder */}
          <div className="w-full h-36 bg-gray-200 animate-pulse"></div>

          {/* Content area */}
          <div className="p-5 space-y-3">
            {/* Title placeholder */}
            <div className="h-5 bg-gray-200 animate-pulse rounded-md w-3/4"></div>

            {/* Cuisine placeholder */}
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 animate-pulse rounded-md w-full"></div>
              <div className="h-4 bg-gray-200 animate-pulse rounded-md w-2/3"></div>
            </div>

            {/* Info placeholders */}
            <div className="flex justify-between items-center pt-2">
              <div className="h-4 bg-gray-200 animate-pulse rounded-md w-16"></div>
              <div className="h-4 bg-gray-200 animate-pulse rounded-md w-20"></div>
            </div>
            <div className="h-4 bg-gray-200 animate-pulse rounded-md w-24"></div>
          </div>
        </div>
      ))}
    </div>
  );
};
export default Shimmer;
