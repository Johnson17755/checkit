"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <main className="min-h-screen bg-background">
      <div className="flex items-center justify-center py-16">
        <div className="rounded-lg border border-border bg-card p-8 text-center max-w-md">
          <div className="text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-foreground">
            Something went wrong
          </h1>
          <p className="mt-2 text-muted-foreground">
            {error.message ||
              "An unexpected error occurred while loading the page."}
          </p>
          <div className="mt-6 flex gap-4">
            <button onClick={reset} className="btn-primary flex-1">
              Try Again
            </button>
            <Link href="/" className="btn-secondary flex-1">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
