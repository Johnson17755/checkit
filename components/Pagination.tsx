"use client";

import Link from "next/link";
import { useCallback } from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  query?: string;
  genreId?: number;
  year?: number;
}

export function Pagination({
  currentPage,
  totalPages,
  query,
  genreId,
  year,
}: PaginationProps) {
  const buildPageUrl = useCallback(
    (pageNum: number): string => {
      const params = new URLSearchParams();

      if (query) params.set("q", query);
      if (genreId) params.set("genre", genreId.toString());
      if (year) params.set("year", year.toString());
      params.set("page", pageNum.toString());

      return `?${params.toString()}`;
    },
    [query, genreId, year],
  );

  // Calculate visible page numbers (show 5 pages at most)
  const maxVisiblePages = 5;
  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

  if (endPage - startPage < maxVisiblePages - 1) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  const pageNumbers = Array.from(
    { length: endPage - startPage + 1 },
    (_, i) => startPage + i,
  );

  return (
    <nav className="flex items-center justify-center gap-2 py-8">
      {/* Previous Button */}
      {currentPage > 1 && (
        <Link href={buildPageUrl(currentPage - 1)} className="btn-secondary">
          ← Previous
        </Link>
      )}

      {/* First Page (if not visible) */}
      {startPage > 1 && (
        <>
          <Link href={buildPageUrl(1)} className="btn-secondary">
            1
          </Link>
          {startPage > 2 && <span className="text-muted-foreground">...</span>}
        </>
      )}

      {/* Page Numbers */}
      {pageNumbers.map((pageNum) => (
        <Link
          key={pageNum}
          href={buildPageUrl(pageNum)}
          className={`rounded-md border border-input px-3 py-2 transition-colors ${
            pageNum === currentPage
              ? "border-primary bg-primary text-primary-foreground"
              : "hover:bg-muted"
          }`}
        >
          {pageNum}
        </Link>
      ))}

      {/* Last Page (if not visible) */}
      {endPage < totalPages && (
        <>
          {endPage < totalPages - 1 && (
            <span className="text-muted-foreground">...</span>
          )}
          <Link href={buildPageUrl(totalPages)} className="btn-secondary">
            {totalPages}
          </Link>
        </>
      )}

      {/* Next Button */}
      {currentPage < totalPages && (
        <Link href={buildPageUrl(currentPage + 1)} className="btn-secondary">
          Next →
        </Link>
      )}
    </nav>
  );
}
