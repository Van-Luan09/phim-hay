import Header from "@/components/Header";
import MovieCard from "@/components/MovieCard";
import Pagination from "@/components/Pagination";
import { config } from "@/lib/config";

export const dynamic = 'force-dynamic';

async function getMoviesByYear(slug, page = 1) {
  try {
    const res = await fetch(`${config.baseUrl}/v1/api/nam-phat-hanh/${slug}?page=${page}`, { next: { revalidate: 300 } });
    const data = await res.json();
    const paginationData = data.data?.params?.pagination;
    const totalPages = paginationData
      ? Math.ceil(paginationData.totalItems / paginationData.totalItemsPerPage)
      : 1;
    return {
      items: data.data?.items || [],
      pagination: { currentPage: paginationData?.currentPage || 1, totalPages },
      titlePage: `năm ${slug}`,
    };
  } catch (error) {
    return {
      items: [],
      pagination: { currentPage: 1, totalPages: 1 },
      titlePage: `năm ${slug}`,
    };
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { titlePage } = await getMoviesByYear(slug, 1);
  return {
    title: `${titlePage} - Xem Phim Online`,
    description: `Xem phim ${titlePage} chất lượng cao, vietsub HD`,
  };
}

export default async function NamPhatHanhPage({ params, searchParams }) {
  const { slug } = await params;
  const sp = await searchParams;
  const page = Number(sp?.page) || 1;
  const {
    items: movies,
    pagination,
    titlePage,
  } = await getMoviesByYear(slug, page);

  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-5 py-8">
        <h1 className="text-3xl font-bold text-green-500 mb-6">
          Phim phát hành {titlePage}
        </h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5 mb-10">
          {movies.map((movie) => (
            <MovieCard key={movie._id} movie={movie} />
          ))}
        </div>
        <Pagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          basePath={`/nam-phat-hanh/${slug}`}
        />
      </main>
    </>
  );
}
