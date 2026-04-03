export default function MovieDetailLoading() {
  return (
    <main className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="border-b border-border bg-card py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-4 w-48 animate-pulse rounded bg-muted"></div>
        </div>
      </div>

      {/* Hero Backdrop */}
      <div className="h-96 w-full animate-pulse bg-muted"></div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Poster Skeleton */}
          <div className="lg:col-span-1">
            <div className="aspect-[2/3] w-full animate-pulse rounded-lg bg-muted"></div>
          </div>

          {/* Details Skeleton */}
          <div className="lg:col-span-2">
            <div className="h-10 w-2/3 animate-pulse rounded bg-muted"></div>
            <div className="mt-2 h-6 w-1/2 animate-pulse rounded bg-muted"></div>

            {/* Info Grid */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-20 animate-pulse rounded-lg bg-muted"
                ></div>
              ))}
            </div>

            {/* Genres Skeleton */}
            <div className="mt-6">
              <div className="h-5 w-24 animate-pulse rounded bg-muted"></div>
              <div className="mt-2 flex gap-2">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-8 w-24 animate-pulse rounded-full bg-muted"
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Overview Skeleton */}
        <div className="mt-12">
          <div className="h-8 w-32 animate-pulse rounded bg-muted"></div>
          <div className="mt-4 space-y-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-4 animate-pulse rounded bg-muted"></div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
