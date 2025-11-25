import Header from "@/components/Header";
import MovieCard from "@/components/MovieCard";
import Link from "next/link";
import { config } from "@/lib/config";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

async function getMoviesByType(type, limit = 12) {
  try {
    const res = await fetch(config.api.movies(type), {
      next: { revalidate: 300 },
    });
    
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    
    const data = await res.json();
    return data.data?.items?.slice(0, limit) || [];
  } catch (error) {
    console.error(`Error fetching ${type}:`, error);
    return [];
  }
}

export default async function Home() {
  const [phimMoi, phimBo, phimLe, hoatHinh] = await Promise.all([
    getMoviesByType("phim-moi-cap-nhat"),
    getMoviesByType("phim-bo"),
    getMoviesByType("phim-le"),
    getMoviesByType("hoat-hinh"),
  ]);

  const sections = [
    { title: "Phim Mới Cập Nhật", movies: phimMoi, link: "/danh-sach/phim-moi-cap-nhat" },
    { title: "Phim Bộ Mới", movies: phimBo, link: "/danh-sach/phim-bo" },
    { title: "Phim Lẻ Mới", movies: phimLe, link: "/danh-sach/phim-le" },
    { title: "Hoạt Hình Mới", movies: hoatHinh, link: "/danh-sach/hoat-hinh" },
  ];

  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-5 py-8">
        {sections.map((section, idx) => (
          <div key={idx} className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-green-500">
                {section.title}
              </h2>
              <Link
                href={section.link}
                className="text-sm text-green-500 hover:text-green-400 font-semibold"
              >
                Xem tất cả →
              </Link>
            </div>
            {section.movies.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5">
                {section.movies.map((movie) => (
                  <MovieCard key={movie._id} movie={movie} />
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-400">
                <p>Không có dữ liệu phim. Vui lòng thử lại sau.</p>
              </div>
            )}
          </div>
        ))}
      </main>
    </>
  );
}
