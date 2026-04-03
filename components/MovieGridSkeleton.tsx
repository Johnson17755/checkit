export function MovieGridSkeleton() {
  return (
    <div className="space-y-8">
      <div>
        <div className="mb-6 h-8 w-48 animate-pulse rounded bg-muted"></div>
        <div className="movie-grid">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="skeleton-card overflow-hidden rounded-lg">
              <div className="skeleton-poster"></div>
              <div className="space-y-2 p-4">
                <div className="skeleton-text"></div>
                <div className="skeleton-text w-3/4"></div>
                <div className="pt-2 space-y-2">
                  <div className="skeleton-text h-3 w-2/3"></div>
                  <div className="skeleton-text h-3"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
