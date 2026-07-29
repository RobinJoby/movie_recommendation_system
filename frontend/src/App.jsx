import { useState } from "react";
import HeroSection from "./components/HeroSection";
import MovieGrid from "./components/MovieGrid";
import SkeletonGrid from "./components/SkeletonGrid";

export default function App() {
  const [recommendations, setRecommendations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchedTitle, setSearchedTitle] = useState("");

  const handleSearch = async (title) => {
    if (!title.trim()) return;

    setIsLoading(true);
    setError(null);
    setRecommendations([]);
    setSearchedTitle(title.trim());

    try {
      const res = await fetch(
        `/api/recommend?title=${encodeURIComponent(title.trim())}`
      );
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setRecommendations(data.recommendations);
      setSearchedTitle(data.title);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <HeroSection onSearch={handleSearch} isLoading={isLoading} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-20">
        {/* Loading skeleton */}
        {isLoading && <SkeletonGrid />}

        {/* Error state */}
        {error && !isLoading && (
          <div className="mt-12 flex justify-center">
            <div className="bg-red-500/10 border border-red-500/30 text-red-300 rounded-2xl px-8 py-6 max-w-lg text-center backdrop-blur-sm">
              <svg
                className="w-10 h-10 mx-auto mb-3 text-red-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                />
              </svg>
              <p className="font-semibold text-lg">No results found</p>
              <p className="text-red-400/80 mt-1 text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Results */}
        {!isLoading && !error && recommendations.length > 0 && (
          <>
            <h2 className="mt-12 mb-8 text-center font-display text-2xl sm:text-3xl font-bold tracking-tight">
              <span className="text-white/60">Movies similar to</span>{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-300">
                {searchedTitle}
              </span>
            </h2>
            <MovieGrid movies={recommendations} />
          </>
        )}

        {/* Empty state */}
        {!isLoading && !error && recommendations.length === 0 && !searchedTitle && (
          <div className="mt-24 text-center text-white/30">
            <svg
              className="w-16 h-16 mx-auto mb-4 opacity-40"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
              />
            </svg>
            <p className="text-lg font-display">Search for a movie to get started</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-white/20 text-xs font-body border-t border-white/5">
        Movie Recommender &middot; Powered by Content-Based Filtering
      </footer>
    </div>
  );
}
