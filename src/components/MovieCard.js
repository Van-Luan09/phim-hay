import Link from "next/link";
import Image from "next/image";

export default function MovieCard({ movie }) {
  const rating = movie.tmdb?.vote_average || movie.imdb?.vote_average;

  return (
    <Link
      href={`/phim/${movie.slug}`}
      className="group bg-linear-to-br from-green-950/50 to-gray-900 rounded-xl overflow-hidden border border-green-500/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-green-500/30 hover:border-green-500 relative"
    >
      <div className="absolute inset-0 bg-linear-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10" />
      <div className="relative w-full aspect-2/3 overflow-hidden">
        <Image
          src={`https://img.ophim.live/uploads/movies/${movie.thumb_url}`}
          alt={movie.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {movie.episode_current && (
          <div className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded z-20">
            {movie.episode_current}
          </div>
        )}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
          <div className="relative">
            <div className="absolute inset-0 bg-green-500 rounded-full animate-ping" />
            <div className="relative bg-green-500 rounded-full p-4 shadow-2xl">
              <svg
                className="w-8 h-8 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="p-2.5 relative z-20">
        <div className="text-sm font-semibold text-gray-100 truncate mb-1">
          {movie.name}
        </div>
        <div className="flex items-center justify-between">
          <div className="text-xs text-green-500 font-medium">{movie.year}</div>
          <div className="flex items-center gap-1 text-xs text-yellow-400 font-semibold">
            ⭐{rating.toFixed(1)}
          </div>
        </div>
      </div>
    </Link>
  );
}
