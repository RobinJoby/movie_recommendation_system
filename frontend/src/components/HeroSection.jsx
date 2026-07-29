import { useState } from "react";

export default function HeroSection({ onSearch, isLoading }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <section className="relative overflow-hidden">
      {/* Gradient backdrop */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent-500/8 via-surface-900 to-surface-900 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-accent-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 pt-20 pb-12 sm:pt-28 sm:pb-16 text-center">
        {/* Logo / title */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-500 to-accent-400 flex items-center justify-center shadow-lg shadow-accent-500/30">
            <svg
              className="w-5 h-5 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M18 3v2h-2V3H8v2H6V3H4v18h2v-2h2v2h8v-2h2v2h2V3h-2zM8 17H6v-2h2v2zm0-4H6v-2h2v2zm0-4H6V7h2v2zm10 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2z" />
            </svg>
          </div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-white">
            CineMatch
          </h1>
        </div>

        <p className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold leading-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/90 to-white/70">
            Discover Your Next
          </span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-gold-400">
            Favorite Movie
          </span>
        </p>

        <p className="mt-5 text-white/50 text-lg sm:text-xl max-w-2xl mx-auto font-body">
          Enter a movie you love and we&apos;ll find 5 similar films you&apos;ll
          enjoy just as much.
        </p>

        {/* Search bar */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 mx-auto max-w-xl flex items-center gap-0 rounded-2xl bg-surface-800/80 border border-white/10 backdrop-blur-md p-1.5 transition-all duration-300 focus-within:border-accent-500/50 focus-within:glow-ring"
        >
          <div className="flex-1 flex items-center gap-3 pl-4">
            <svg
              className="w-5 h-5 text-white/30 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              id="movie-search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. The Dark Knight, Avatar, Inception…"
              className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-white/25 text-base py-3 font-body"
            />
          </div>
          <button
            id="movie-search-button"
            type="submit"
            disabled={isLoading || !query.trim()}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-accent-500 to-accent-400 text-white font-semibold text-sm transition-all duration-200 hover:from-accent-400 hover:to-accent-300 hover:shadow-lg hover:shadow-accent-500/30 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none flex items-center gap-2 cursor-pointer"
          >
            {isLoading ? (
              <>
                <svg
                  className="animate-spin w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Searching
              </>
            ) : (
              "Recommend"
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
