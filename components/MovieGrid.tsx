import { MovieCard } from "@/components/MoviesCard";
import { Pagination } from "@/components/Pagination";
import { EmptyState } from "@/components/EmptySate";
import {
  getPopularMovies,
  searchMovies,
  getMoviesByGenre,
  getMoviesByYear,
} from "@/lib/tmdb";

interface MovieGridProps {
  searchParams: Promise<{
    q?: string;
    genre?: string;
    year?: string;
    page?: string;
  }>;
}

export async function MovieGrid({ searchParams }: MovieGridProps) {
  const params = await searchParams;

  const page = parseInt(params.page || "1", 10);
  const query = params.q?.trim();
  const genreId = params.genre ? parseInt(params.genre, 10) : undefined;
  const year = params.year ? parseInt(params.year, 10) : undefined;

  let data = null;
  let error: unknown = null;
  let searchTitle = "Popular Movies";

  try {
    if (query) {
      data = await searchMovies(query, page);
      searchTitle = `Search results for "${query}"`;
    } else if (genreId) {
      data = await getMoviesByGenre(genreId, page);
      searchTitle = `Movies by Genre`;
    } else if (year) {
      data = await getMoviesByYear(year, page);
      searchTitle = `Movies from ${year}`;
    } else {
      data = await getPopularMovies(page);
    }
  } catch (err) {
    console.error("[MovieGrid] Error fetching movies:", err);
    error = err;
  }

  if (error) {
    throw new Error(
      `Failed to load movies. ${
        error instanceof Error ? error.message : "Please try again later."
      }`,
    );
  }

  if (!data?.results || data.results.length === 0) {
    return <EmptyState query={query} />;
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="mb-6 text-2xl font-bold text-foreground">
          {searchTitle}
        </h2>

        <div className="movie-grid">
          {data.results.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>

      {/* Pagination */}
      {data.total_pages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={Math.min(data.total_pages, 500)}
          query={query}
          genreId={genreId}
          year={year}
        />
      )}
    </div>
  );
}
