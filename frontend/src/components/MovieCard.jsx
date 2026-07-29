import { useEffect, useState } from "react";

const TMDB_API_KEY = "f17006740764475c80707aa19d19f8ef";
const TMDB_IMG_BASE = "https://image.tmdb.org/t/p/w500";

const POSTER_COLORS = [
  "from-violet-600/40 to-indigo-900/60",
  "from-rose-600/40 to-purple-900/60",
  "from-amber-600/40 to-orange-900/60",
  "from-emerald-600/40 to-teal-900/60",
  "from-cyan-600/40 to-blue-900/60",
];

export default function MovieCard({ title, movieId, index }) {
  const [posterUrl, setPosterUrl] = useState(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const gradient = POSTER_COLORS[index % POSTER_COLORS.length];

  useEffect(() => {
    if (!movieId) return;
    let cancelled = false;

    fetch(
      `https://api.themoviedb.org/3/movie/${movieId}?api_key=${TMDB_API_KEY}`
    )
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled && data.poster_path) {
          setPosterUrl(`${TMDB_IMG_BASE}${data.poster_path}`);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [movieId]);

  return (
    <div
      className="animate-fade-up group"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative rounded-2xl overflow-hidden bg-surface-800 border border-white/5 transition-all duration-300 hover:border-accent-500/40 hover:shadow-xl hover:shadow-accent-500/10 hover:-translate-y-2">
        {/* Poster */}
        <div className="aspect-[2/3] relative overflow-hidden">
          {/* Gradient fallback (always rendered behind the image) */}
          <div
            className={`absolute inset-0 bg-gradient-to-br ${gradient} flex items-center justify-center`}
          >
            <svg
              className="w-14 h-14 text-white/20"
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
          </div>

          {/* Real poster image */}
          {posterUrl && (
            <img
              src={posterUrl}
              alt={title}
              onLoad={() => setImgLoaded(true)}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                imgLoaded ? "opacity-100" : "opacity-0"
              }`}
            />
          )}

          {/* Rank badge */}
          <div className="absolute top-3 left-3 w-8 h-8 rounded-lg bg-black/60 backdrop-blur-sm flex items-center justify-center border border-white/10 z-10">
            <span className="text-gold-400 font-display font-bold text-sm">
              {index + 1}
            </span>
          </div>

          {/* Bottom gradient overlay */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface-800 to-transparent z-10" />
        </div>

        {/* Card body */}
        <div className="px-4 pb-5 -mt-2 relative z-10">
          <h3 className="font-display font-semibold text-base text-white leading-snug line-clamp-2 group-hover:text-accent-300 transition-colors duration-200">
            {title}
          </h3>
          <div className="mt-2 flex items-center gap-1.5">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < 4 ? "text-gold-400" : "text-white/15"
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-white/30 text-xs font-body">Similar</span>
          </div>
        </div>
      </div>
    </div>
  );
}
