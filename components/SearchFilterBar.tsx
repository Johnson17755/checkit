"use client";

import { useCallback, useEffect, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const RELEASE_YEARS = Array.from(
  { length: 50 },
  (_, i) => new Date().getFullYear() - i,
);

const GENRES = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 99, name: "Documentary" },
  { id: 18, name: "Drama" },
  { id: 10751, name: "Family" },
  { id: 14, name: "Fantasy" },
  { id: 36, name: "History" },
  { id: 27, name: "Horror" },
  { id: 10402, name: "Music" },
  { id: 9648, name: "Mystery" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Science Fiction" },
  { id: 10770, name: "TV Movie" },
  { id: 53, name: "Thriller" },
  { id: 10752, name: "War" },
  { id: 37, name: "Western" },
];

export function SearchFilterBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [selectedGenre, setSelectedGenre] = useState(
    searchParams.get("genre") || "",
  );
  const [selectedYear, setSelectedYear] = useState(
    searchParams.get("year") || "",
  );

  const updateFilters = useCallback(
    (query: string, genre: string, year: string) => {
      const params = new URLSearchParams();

      if (query) params.set("q", query);
      if (genre) params.set("genre", genre);
      if (year) params.set("year", year);

      // Reset to page 1 when filters change
      params.set("page", "1");

      startTransition(() => {
        router.push(`?${params.toString()}`);
      });
    },
    [router],
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      updateFilters(searchQuery, selectedGenre, selectedYear);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, selectedGenre, selectedYear, updateFilters]);

  const handleGenreChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const genre = e.target.value;
    setSelectedGenre(genre);
    updateFilters(searchQuery, genre, selectedYear);
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const year = e.target.value;
    setSelectedYear(year);
    updateFilters(searchQuery, selectedGenre, year);
  };

  const handleReset = () => {
    setSearchQuery("");
    setSelectedGenre("");
    setSelectedYear("");
    startTransition(() => {
      router.push("/");
    });
  };

  return (
    <div className="mb-8 space-y-4 rounded-lg border border-border bg-card p-4">
      {/* Search Input */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label
            htmlFor="search"
            className="block text-sm font-medium text-foreground"
          >
            Search Movies
          </label>
          <input
            id="search"
            type="text"
            placeholder="Search by title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="filter-input mt-2 w-full"
            disabled={isPending}
          />
        </div>

        {/* Genre Filter */}
        <div className="flex-1">
          <label
            htmlFor="genre"
            className="block text-sm font-medium text-foreground"
          >
            Genre
          </label>
          <select
            id="genre"
            value={selectedGenre}
            onChange={handleGenreChange}
            className="filter-input mt-2 w-full"
            disabled={isPending}
          >
            <option value="">All Genres</option>
            {GENRES.map((genre) => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>
        </div>

        {/* Year Filter */}
        <div className="flex-1">
          <label
            htmlFor="year"
            className="block text-sm font-medium text-foreground"
          >
            Year
          </label>
          <select
            id="year"
            value={selectedYear}
            onChange={handleYearChange}
            className="filter-input mt-2 w-full"
            disabled={isPending}
          >
            <option value="">All Years</option>
            {RELEASE_YEARS.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        {/* Reset Button */}
        <button
          onClick={handleReset}
          className="btn-secondary"
          disabled={isPending}
        >
          Reset
        </button>
      </div>

      {isPending && (
        <div className="text-sm text-muted-foreground">Loading results...</div>
      )}
    </div>
  );
}
