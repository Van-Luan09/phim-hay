import Header from "@/components/Header";
import MovieCard from "@/components/MovieCard";
import Pagination from "@/components/Pagination";

const categoryMap = {
  "phim-moi": { title: "Phim Mới", api: "phim-moi" },
  "phim-bo": { title: "Phim Bộ", api: "phim-bo" },
  "phim-le": { title: "Phim Lẻ", api: "phim-le" },
  "tv-shows": { title: "TV Shows", api: "tv-shows" },
  "hoat-hinh": { title: "Hoạt Hình", api: "hoat-hinh" },
  "phim-vietsub": { title: "Phim Vietsub", api: "phim-vietsub" },
  "phim-thuyet-minh": { title: "Phim Thuyết Minh", api: "phim-thuyet-minh" },
  "phim-long-tieng": { title: "Phim Lồng Tiếng", api: "phim-long-tieng" },
  "phim-bo-dang-chieu": { title: "Phim Bộ Đang Chiếu", api: "phim-bo-dang-chieu" },
  "phim-bo-hoan-thanh": { title: "Phim Bộ Đã Hoàn Thành", api: "phim-bo-hoan-thanh" },
  "phim-sap-chieu": { title: "Phim Sắp Chiếu", api: "phim-sap-chieu" },
  "subteam": { title: "Subteam", api: "subteam" },
  "phim-chieu-rap": { title: "Phim Chiếu Rạp", api: "phim-chieu-rap" },
};

async function getMovies(slug, page = 1) {
  const category = categoryMap[slug];
  if (!category) return { items: [], pagination: { currentPage: 1, totalPages: 1 } };

  const res = await fetch(
    `${process.env.BASE_URL}/v1/api/danh-sach/${category.api}?page=${page}`,
    { cache: "no-store" }
  );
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

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = categoryMap[slug];
  return {
    title: `${category?.title || "Danh Sách"} - Xem Phim Online`,
    description: `Xem ${category?.title || "phim"} chất lượng cao, vietsub HD`,
  };
}

export default async function DanhSachPage({ params, searchParams }) {
  const { slug } = await params;
  const sp = await searchParams;
  const page = Number(sp?.page) || 1;
  const category = categoryMap[slug];
  
  if (!category) {
    return (
      <>
        <Header />
        <main className="max-w-7xl mx-auto px-5 py-8">
          <h1 className="text-3xl font-bold text-red-500">Danh sách không tồn tại</h1>
        </main>
      </>
    );
  }

  const { items: movies, pagination } = await getMovies(slug, page);

  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-5 py-8">
        <h1 className="text-3xl font-bold text-green-500 mb-6">{category.title}</h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5 mb-10">
          {movies.map((movie) => (
            <MovieCard key={movie._id} movie={movie} />
          ))}
        </div>
        <Pagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          basePath={`/danh-sach/${slug}`}
        />
      </main>
    </>
  );
}
