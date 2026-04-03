import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  getMovieDetail,
  getPopularMovies,
  getMoviePosterUrl,
  getMovieBackdropUrl,
} from "@/lib/tmdb";
import { Breadcrumb } from "@/components/Breadcrumb";
import Link from "next/link";

interface MovieDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  // Pre-render the first 20 most popular movies for better performance
  const data = await getPopularMovies(1);
  return data.results.slice(0, 20).map((movie) => ({
    id: movie.id.toString(),
  }));
}

export async function generateMetadata({
  params,
}: MovieDetailPageProps): Promise<Metadata> {
  const { id } = await params;

  try {
    const movie = await getMovieDetail(parseInt(id, 10));
    const posterUrl = getMoviePosterUrl(movie.poster_path, 500);

    return {
      title: `${movie.title} | Movie `,
      description: movie.overview || `Learn more about ${movie.title}`,
      keywords: [movie.title, ...movie.genres.map((g) => g.name)],
      openGraph: {
        title: movie.title,
        description: movie.overview || "",
        type: "video.movie",
        url: `/movies/${id}`,
        images: [
          {
            url: posterUrl,
            width: 500,
            height: 750,
            alt: `${movie.title} poster`,
          },
        ],
      },
    };
  } catch (error) {
    console.error("[Movie Detail] Error generating metadata:", error);
    return {
      title: "Movie Details",
    };
  }
}

export default async function MovieDetailPage({
  params,
}: MovieDetailPageProps) {
  const { id } = await params;

  let movie;
  try {
    movie = await getMovieDetail(parseInt(id, 10));
  } catch (error) {
    console.error("[Movie Detail] Error fetching movie:", error);
    notFound();
  }

  const posterUrl = getMoviePosterUrl(movie.poster_path);
  const backdropUrl = getMovieBackdropUrl(movie.backdrop_path);
  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";

  const formattedBudget = movie.budget
    ? `$${(movie.budget / 1000000).toFixed(1)}M`
    : "N/A";
  const formattedRevenue = movie.revenue
    ? `$${(movie.revenue / 1000000).toFixed(1)}M`
    : "N/A";

  return (
    <main className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="border-b border-border bg-card py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb movieTitle={movie.title} movieId={parseInt(id, 10)} />
        </div>
      </div>

      {/* Hero Section with Backdrop */}
      <div className="relative h-96 w-full overflow-hidden bg-muted">
        <Image
          src={backdropUrl}
          alt={`${movie.title} backdrop`}
          fill
          className="object-cover"
          loading="eager"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Poster */}
          <div className="lg:col-span-1">
            <div className="overflow-hidden rounded-lg shadow-lg">
              <Image
                src={posterUrl}
                alt={`${movie.title} poster`}
                width={300}
                height={450}
                className="w-full"
                loading="eager"
              />
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-2">
            <h1 className="text-balance text-4xl font-bold text-foreground sm:text-5xl">
              {movie.title}
            </h1>

            {movie.tagline && (
              <p className="mt-2 text-lg italic text-muted-foreground">
                {`"${movie.tagline}"`}
              </p>
            )}

            {/* Key Info Grid */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-border bg-card p-4">
                <h3 className="text-sm font-semibold text-muted-foreground">
                  Release Year
                </h3>
                <p className="text-2xl font-bold text-foreground">
                  {releaseYear}
                </p>
              </div>

              <div className="rounded-lg border border-border bg-card p-4">
                <h3 className="text-sm font-semibold text-muted-foreground">
                  Rating
                </h3>
                <p className="text-2xl font-bold text-foreground">
                  ⭐ {movie.vote_average.toFixed(1)}/10
                </p>
                <p className="text-xs text-muted-foreground">
                  ({movie.vote_count.toLocaleString()} votes)
                </p>
              </div>

              <div className="rounded-lg border border-border bg-card p-4">
                <h3 className="text-sm font-semibold text-muted-foreground">
                  Runtime
                </h3>
                <p className="text-2xl font-bold text-foreground">
                  {movie.runtime}m
                </p>
              </div>

              <div className="rounded-lg border border-border bg-card p-4">
                <h3 className="text-sm font-semibold text-muted-foreground">
                  Status
                </h3>
                <p className="text-xl font-bold text-foreground">
                  {movie.status}
                </p>
              </div>

              <div className="rounded-lg border border-border bg-card p-4">
                <h3 className="text-sm font-semibold text-muted-foreground">
                  Budget
                </h3>
                <p className="text-xl font-bold text-foreground">
                  {formattedBudget}
                </p>
              </div>

              <div className="rounded-lg border border-border bg-card p-4">
                <h3 className="text-sm font-semibold text-muted-foreground">
                  Revenue
                </h3>
                <p className="text-xl font-bold text-foreground">
                  {formattedRevenue}
                </p>
              </div>
            </div>

            {/* Genres */}
            {movie.genres.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold text-foreground">Genres</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {movie.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="rounded-full border border-border bg-muted px-3 py-1 text-sm text-foreground"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* IMDB Link */}
            {movie.imdb_id && (
              <div className="mt-6">
                <Link
                  href={`https://www.imdb.com/title/${movie.imdb_id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  View on IMDb
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Overview */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-foreground">Overview</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {movie.overview || "No overview available for this movie."}
          </p>
        </div>
      </div>
    </main>
  );
}
