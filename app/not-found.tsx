import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background">
      <div className="flex items-center justify-center py-16">
        <div className="rounded-lg border border-border bg-card p-8 text-center max-w-md">
          <div className="text-6xl mb-4">🎬</div>
          <h1 className="text-2xl font-bold text-foreground">
            Movie Not Found
          </h1>
          <p className="mt-2 text-muted-foreground">
            The movie you&apos;re looking for doesn&apos;t exist or has been
            removed.
          </p>
          <div className="mt-6">
            <Link href="/" className="btn-primary inline-block">
              Back to Movies
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
