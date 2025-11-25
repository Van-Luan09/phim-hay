import Header from "@/components/Header";
import MovieCard from "@/components/MovieCard";
import Pagination from "@/components/Pagination";
import { config, getCountryName } from "@/lib/config";

export const dynamic = 'force-dynamic';

async function getMoviesByCountry(slug, page = 1) {
  try {
    const res = await fetch(config.api.countryMovies(slug, page), { next: { revalidate: 300 } });
    const data = await res.json();
    const paginationData = data.data?.params?.pagination;
    const totalPages = paginationData
      ? Math.ceil(paginationData.totalItems / paginationData.totalItemsPerPage)
      : 1;
    
    // Get country name from slug
    const countryName = await getCountryName(slug);
    
    return {
      items: data.data?.items || [],
      pagination: { currentPage: paginationData?.currentPage || 1, totalPages },
      titlePage: countryName,
    };
  } catch (error) {
    const countryName = await getCountryName(slug);
    return { items: [], pagination: { currentPage: 1, totalPages: 1 }, titlePage: countryName };
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { titlePage } = await getMoviesByCountry(slug, 1);
  return {
    title: `${titlePage} - Xem Phim Online`,
    description: `Xem phim ${titlePage} chất lượng cao, vietsub HD`,
  };
}

export default async function QuocGiaPage({ params, searchParams }) {
  const { slug } = await params;
  const sp = await searchParams;
  const page = Number(sp?.page) || 1;
  const { items: movies, pagination, titlePage } = await getMoviesByCountry(slug, page);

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
          basePath={`/quoc-gia/${slug}`}
        />
      </main>
    </>
  );
}
