import Header from "@/components/Header";
import MovieCard from "@/components/MovieCard";
import Pagination from "@/components/Pagination";
import { config } from "@/lib/config";

export const dynamic = 'force-dynamic';

async function getMovies(page = 1) {
  const res = await fetch(config.api.movies('phim-thuyet-minh', page), {
    next: { revalidate: 300 },
  });
  const data = await res.json();
  const paginationData = data.data?.params?.pagination;
  const totalPages = paginationData
    ? Math.ceil(paginationData.totalItems / paginationData.totalItemsPerPage)
    : 1;
  return {
    items: data.data?.items || [],
    pagination: { currentPage: paginationData?.currentPage || 1, totalPages },
  };
}

export const metadata = {
  title: "Phim Thuyết Minh - Xem Phim Thuyết Minh HD",
  description:
    "Xem phim thuyết minh chất lượng cao, phim mới thuyết minh cập nhật liên tục",
};

export default async function PhimThuyetMinh({ searchParams }) {
  const params = await searchParams;
  const page = Number(params?.page) || 1;
  const { items: movies, pagination } = await getMovies(page);

  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-5 py-8">
        <h1 className="text-3xl font-bold text-green-500 mb-6">
          Phim Thuyết Minh
        </h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5 mb-10">
          {movies.map((movie) => (
            <MovieCard key={movie._id} movie={movie} />
          ))}
        </div>
        <Pagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          basePath="/phim-thuyet-minh"
        />
      </main>
    </>
  );
}
