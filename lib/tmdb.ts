import {
  Movie,
  MovieDetail,
  MovieResponse,
  GenreResponse,
  Genre,
} from "./types";

const API_TOKEN = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL =
  process.env.NEXT_PUBLIC_TMDB_BASE_URL ?? "https://api.themoviedb.org/3";

if (!API_TOKEN) {
  throw new Error("Missing TMDB API configuration: NEXT_PUBLIC_TMDB_API_TOKEN");
}

interface FetchOptions {
  cache?: "force-cache" | "no-store" | "reload";
  next?: {
    revalidate?: number | false;
    tags?: string[];
  };
}

async function fetchTMDB<T>(
  endpoint: string,
  options: FetchOptions = {},
): Promise<T> {
  const url = `${BASE_URL}${endpoint}`;

  const defaultOptions: FetchOptions = {
    cache: "force-cache",
    next: {
      revalidate: 3600,
      tags: ["tmdb"],
    },
  };

  const mergedOptions = {
    ...defaultOptions,
    ...options,
    next: {
      ...defaultOptions.next,
      ...options.next,
    },
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${"eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiMzQ5NDdlMzkzNGU1OWRlNWFlNTZlY2Y1ZmMyZTc0NyIsIm5iZiI6MTc3NTEyODI3Mi42ODcsInN1YiI6IjY5Y2U0ZWQwZGZlYmJkZWJmYmE2M2FkOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.6d2JT497waY3iu7rFddNZ78fJrN2SmRsXgwODw8cr6g"}`,
    },
  };

  try {
    const response = await fetch(url, mergedOptions as RequestInit);

    if (!response.ok) {
      throw new Error(
        `TMDB API error: ${response.status} ${response.statusText}`,
      );
    }

    return response.json();
  } catch (error) {
    console.error(`[TMDB API] Error fetching ${endpoint}:`, error);
    throw error;
  }
}

export async function getPopularMovies(
  page: number = 1,
): Promise<MovieResponse> {
  return fetchTMDB<MovieResponse>(`/movie/popular?page=${page}`);
}

export async function getMoviesByGenre(
  genreId: number,
  page: number = 1,
): Promise<MovieResponse> {
  return fetchTMDB<MovieResponse>(
    `/discover/movie?with_genres=${genreId}&page=${page}`,
  );
}

export async function searchMovies(
  query: string,
  page: number = 1,
): Promise<MovieResponse> {
  const encodedQuery = encodeURIComponent(query);
  return fetchTMDB<MovieResponse>(
    `/search/movie?query=${encodedQuery}&page=${page}`,
  );
}

export async function getMoviesByYear(
  year: number,
  page: number = 1,
): Promise<MovieResponse> {
  return fetchTMDB<MovieResponse>(
    `/discover/movie?primary_release_year=${year}&page=${page}`,
  );
}

export async function getMovieDetail(movieId: number): Promise<MovieDetail> {
  return fetchTMDB<MovieDetail>(`/movie/${movieId}`);
}

export async function getGenres(): Promise<Genre[]> {
  const response = await fetchTMDB<GenreResponse>("/genre/movie/list");
  return response.genres;
}

export function getMoviePosterUrl(
  posterPath: string | null,
  width: number = 500,
): string {
  if (!posterPath) return "/images/movie-placeholder.jpg";
  return `https://image.tmdb.org/t/p/w${width}${posterPath}`;
}

export function getMovieBackdropUrl(backdropPath: string | null): string {
  if (!backdropPath) return "/images/backdrop-placeholder.jpg";
  return `https://image.tmdb.org/t/p/w1280${backdropPath}`;
}
