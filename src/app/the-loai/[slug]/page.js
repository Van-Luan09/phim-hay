import Header from "@/components/Header";
import MovieCard from "@/components/MovieCard";
import Pagination from "@/components/Pagination";
import { config, getCategoryName } from "@/lib/config";

export const dynamic = 'force-dynamic';

async function getMoviesByCategory(slug, page = 1) {
  try {
    const res = await fetch(config.api.categoryMovies(slug, page), { next: { revalidate: 300 } });
    const data = await res.json();
    const paginationData = data.data?.params?.pagination;
    const totalPages = paginationData
      ? Math.ceil(paginationData.totalItems / paginationData.totalItemsPerPage)
      : 1;
    
    // Get category name from slug
    const categoryName = await getCategoryName(slug);
    
    return {
      items: data.data?.items || [],
      pagination: { currentPage: paginationData?.currentPage || 1, totalPages },
      breadCrumb: data.data?.breadCrumb || [],
      titlePage: categoryName,
    };
  } catch (error) {
    const categoryName = await getCategoryName(slug);
    return { items: [], pagination: { currentPage: 1, totalPages: 1 }, breadCrumb: [], titlePage: categoryName };
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { titlePage } = await getMoviesByCategory(slug, 1);
  return {
    title: `${titlePage} - Xem Phim Online`,
    description: `Xem phim ${titlePage} chất lượng cao, vietsub HD`,
  };
}

export default async function TheLoaiPage({ params, searchParams }) {
  const { slug } = await params;
  const sp = await searchParams;
  const page = Number(sp?.page) || 1;
  const { items: movies, pagination, titlePage } = await getMoviesByCategory(slug, page);

  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-5 py-8">
        <h1 className="text-3xl font-bold text-green-500 mb-6">{titlePage}</h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5 mb-10">
          {movies.map((movie) => (
            <MovieCard key={movie._id} movie={movie} />
          ))}
        </div>
        <Pagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          basePath={`/the-loai/${slug}`}
        />
      </main>
    </>
  );
}
