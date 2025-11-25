import Header from "@/components/Header";
import MovieCard from "@/components/MovieCard";
import { config } from "@/lib/config";

export const dynamic = 'force-dynamic';

async function getMovies() {
  const res = await fetch(config.api.movies('phim-long-tieng', 1), {
    next: { revalidate: 300 },
  });
  const data = await res.json();
  return data.data?.items || [];
}

export const metadata = {
  title: "Phim Lồng Tiếng - Xem Phim Lồng Tiếng HD",
  description:
    "Xem phim lồng tiếng chất lượng cao, phim mới lồng tiếng cập nhật liên tục",
};

export default async function PhimLongTieng() {
  const movies = await getMovies();

  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-5">
        <h1 className="text-3xl font-bold text-green-500 my-8">
          Phim Lồng Tiếng
        </h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5 mb-10">
          {movies.map((movie) => (
            <MovieCard key={movie._id} movie={movie} />
          ))}
        </div>
      </main>
    </>
  );
}
