"use client";

import Link from "next/link";
import Image from "next/image";
import { Movie } from "@/lib/types";
import { getMoviePosterUrl } from "@/lib/tmdb";

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const posterUrl = getMoviePosterUrl(movie.poster_path);
  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";

  return (
    <Link href={`/movies/${movie.id}`}>
      <article className="movie-card">
        <div className="movie-poster">
          <Image
            src={posterUrl}
            alt={`${movie.title} movie poster`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover"
            priority={false}
          />
        </div>
        <div className="movie-info">
          <h2 className="line-clamp-2 font-semibold text-foreground">
            {movie.title}
          </h2>

          <div className="flex flex-col gap-1 text-sm text-muted-foreground">
            <div className="flex items-center justify-between">
              <span>{releaseYear}</span>
              <span className="flex items-center gap-1">
                ⭐ {movie.vote_average.toFixed(1)}
              </span>
            </div>
            <p className="line-clamp-2 text-xs">
              {movie.overview || "No description available"}
            </p>
          </div>
        </div>
      </article>
    </Link>
  );
}
