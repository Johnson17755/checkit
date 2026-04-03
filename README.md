A production-quality Next.js 16 application demonstrating modern web development best practices. This project showcases server-side rendering, advanced filtering, pagination, and a polished user experience.

Core Features
**Movie Listing Page** - Browse 20+ movies per page with responsive grid layout

- Adapts to mobile (1 col), tablet (2 col), and desktop (3-4 col)
- Static generation (ISR) for optimal performance
- Movie posters with graceful image fallbacks

- **Movie Details Page** - Full movie information with metadata
  - Server-rendered dynamic routes (`/movies/[id]`)
  - Pre-rendered for 20 popular movies (static params)
  - Complete movie details: budget, revenue, runtime, genres, IMDB link
  - Metadata export (title, description, og:image) for SEO

- **Search & Filtering** - URL-driven search with debouncing
  - Search movies by title (300ms debounce)
  - Filter by genre (18 different genres)
  - Filter by release year
  - Shareable URLs reflect current search/filter state
  - Client-side search with URL persistence

- **Pagination** - Navigate through movie results
  - Shows 5 visible pages at a time
  - Previous/Next navigation
  - Maintains search/filter state across pages
  - Maximum 500 pages (TMDB API limitation)

- **User Experience**
  - Skeleton loaders during data fetching (no bare spinners)
  - Friendly error boundaries with actionable messages
  - Empty state UI for no search results
  - Breadcrumb navigation on detail pages
  - Loading, error, and not-found pages

4. Performance Optimizations
   Next.js fetch caching (1 hour default)

- Static generation for popular movies
- Incremental Static Regeneration (ISR)
- Image optimization with Next.js Image component
- Skeleton loaders for perceived performance

how to install on system
git clone url
cd movie-app
npm install
npm run dev

Used Next.js App Router for modern routing and layouts
Leveraged Server Components for:
Fetching movie data at the server level
Reducing client-side JavaScript
Improving performance and SEO

Image Optimization
Used Next.js <Image />
Applied:
priority for LCP image
Lazy loading for others
Why:
Improves Largest Contentful Paint (LCP)

Summary (What This Project Demonstrates)
Strong use of Next.js App Router
Clean, scalable architecture
Real-world performance optimization
SEO-ready implementation
Production-level UX handling
