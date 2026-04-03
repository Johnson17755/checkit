import { Suspense } from "react";
import { MovieGrid } from "@/components/MovieGrid";
import { MovieGridSkeleton } from "@/components/MovieGridSkeleton";
import { SearchFilterBar } from "@/components/SearchFilterBar";

export default function Home({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    genre?: string;
    year?: string;
    page?: string;
  }>;
}) {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Movie Database
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Discover and explore thousands of films
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Search & Filter Bar */}
        <Suspense
          fallback={
            <div className="mb-6 h-20 animate-pulse rounded-lg bg-muted" />
          }
        >
          <SearchFilterBar />
        </Suspense>

        {/* Movie Grid with Suspense */}
        <Suspense fallback={<MovieGridSkeleton />}>
          <MovieGrid searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
