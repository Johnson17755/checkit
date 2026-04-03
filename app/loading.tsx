import { MovieGridSkeleton } from "@/components/MovieGridSkeleton";

export default function Loading() {
  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border bg-card py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-10 w-64 animate-pulse rounded bg-muted"></div>
          <div className="mt-2 h-6 w-96 animate-pulse rounded bg-muted"></div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 h-20 animate-pulse rounded-lg bg-muted" />
        <MovieGridSkeleton />
      </div>
    </main>
  );
}
