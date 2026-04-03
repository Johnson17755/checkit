import Link from "next/link";

interface EmptyStateProps {
  query?: string;
}

export function EmptyState({ query }: EmptyStateProps) {
  return (
    <div className="rounded-lg border border-dashed border-border bg-card py-16 text-center">
      <div className="mx-auto flex flex-col items-center justify-center gap-4">
        <div className="text-5xl">🎬</div>
        <div>
          <h3 className="text-2xl font-semibold text-foreground">
            {query ? "No movies found" : "No results available"}
          </h3>
          <p className="mt-2 text-muted-foreground">
            {query
              ? `We couldn't find any movies matching "${query}". Try a different search term or adjust your filters.`
              : "Try adjusting your search criteria or filters to find movies."}
          </p>
        </div>

        <Link href="/" className="btn-primary mt-4">
          Back to Movies
        </Link>
      </div>
    </div>
  );
}
