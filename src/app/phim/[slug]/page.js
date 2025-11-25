import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import RelatedMovies from "@/components/RelatedMovies";
import VideoPlayer from "@/components/VideoPlayer";

async function getMovie(slug) {
  try {
    const res = await fetch(`${process.env.BASE_URL}/v1/api/phim/${slug}`, {
      cache: "no-store",
    });
    const data = await res.json();
    return data.data?.item;
  } catch (error) {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const movie = await getMovie(slug);
  if (!movie) return { title: "Phim không tồn tại" };
  return {
    title: `${movie.name} - ${movie.origin_name} | Xem Phim Online`,
    description: movie.content?.replace(/<[^>]*>/g, "").slice(0, 160) || "",
    keywords: `${movie.name}, ${movie.origin_name}, xem phim ${movie.name}`,
    openGraph: {
      title: movie.name,
      description: movie.content?.replace(/<[^>]*>/g, "").slice(0, 160) || "",
      images: [`https://img.ophim.cc/uploads/movies/${movie.thumb_url}`],
    },
  };
}

export default async function MovieDetail({ params }) {
  const { slug } = await params;
  const movie = await getMovie(slug);
  if (!movie)
    return (
      <div className="text-white text-center py-2.5">Phim không tồn tại</div>
    );

  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-2.5 py-2.5">
        <VideoPlayer movie={movie} />

        <div className="flex flex-col md:flex-row gap-2.5 bg-linear-to-br from-green-950/50 to-gray-900 p-2.5 rounded-2xl border border-green-500/20 shadow-2xl mt-2.5">
          <Image
            src={`https://img.ophim.live/uploads/movies/${movie.poster_url}`}
            alt={movie.name}
            width={300}
            height={450}
            sizes="(max-width: 768px) 100vw, 320px"
            className="w-full md:w-80 h-auto rounded-xl shadow-xl shadow-green-500/30 border-2 border-green-500/30"
            priority
          />
          <div className="flex-1">
            <h1 className="text-2xl lg:text-4xl font-bold text-white mb-2.5 leading-tight">
              {movie.name}
            </h1>
            <h2 className="text-xl text-gray-400 mb-2.5">
              {movie.origin_name}
            </h2>
            <div className="flex flex-wrap gap-2.5 my-2.5">
              <span className="bg-linear-to-r from-green-500 to-green-600 px-2.5 py-2.5 rounded-lg text-sm font-semibold shadow-lg shadow-green-500/30 border border-white/10">
                ⭐ {movie.tmdb?.vote_average || "N/A"}
              </span>
              <span className="bg-linear-to-r from-green-500 to-green-600 px-2.5 py-2.5 rounded-lg text-sm font-semibold shadow-lg shadow-green-500/30 border border-white/10">
                📅 {movie.year}
              </span>
              <span className="bg-linear-to-r from-green-500 to-green-600 px-2.5 py-2.5 rounded-lg text-sm font-semibold shadow-lg shadow-green-500/30 border border-white/10">
                ⏱️ {movie.time}
              </span>
              <span className="bg-linear-to-r from-green-500 to-green-600 px-2.5 py-2.5 rounded-lg text-sm font-semibold shadow-lg shadow-green-500/30 border border-white/10">
                🎭 {movie.type === "series" ? "Phim Bộ" : "Phim Lẻ"}
              </span>
            </div>
            <p className="leading-relaxed mt-2.5">
              <strong className="text-green-500">Thể loại:</strong>{" "}
              <span className="text-gray-300">
                {movie.category?.map((c) => c.name).join(", ")}
              </span>
            </p>
            <p className="leading-relaxed mt-2.5">
              <strong className="text-green-500">Quốc gia:</strong>{" "}
              <span className="text-gray-300">
                {movie.country?.map((c) => c.name).join(", ")}
              </span>
            </p>
          </div>
        </div>

        <div className="mt-2.5">
          <h3 className="text-2xl font-bold text-green-500 mb-2.5">
            Nội dung phim
          </h3>
          <div
            className="leading-relaxed text-gray-300"
            dangerouslySetInnerHTML={{ __html: movie.content }}
          />
        </div>

        <RelatedMovies categories={movie.category} />
      </main>
    </>
  );
}
