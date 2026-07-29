export default function SkeletonGrid() {
  return (
    <div className="mt-12">
      {/* Title skeleton */}
      <div className="flex justify-center mb-8">
        <div className="skeleton h-9 w-72 rounded-xl" />
      </div>

      {/* Card skeletons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="rounded-2xl overflow-hidden bg-surface-800 border border-white/5">
            {/* Poster skeleton */}
            <div className="aspect-[2/3] skeleton rounded-none" />

            {/* Text skeletons */}
            <div className="px-4 pb-5 pt-3 space-y-2.5">
              <div className="skeleton h-4 w-4/5 rounded-md" />
              <div className="skeleton h-3 w-1/2 rounded-md" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
