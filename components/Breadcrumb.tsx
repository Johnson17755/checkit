import Link from "next/link";

interface BreadcrumbProps {
  movieTitle: string;
  movieId: number;
}

export function Breadcrumb({ movieTitle, movieId }: BreadcrumbProps) {
  return (
    <nav className="breadcrumb">
      <Link href="/" className="transition-colors hover:text-foreground">
        Movies
      </Link>
      <span>/</span>
      <span className="text-foreground">{movieTitle}</span>
    </nav>
  );
}
