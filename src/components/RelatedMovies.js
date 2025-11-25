"use client";
import { useState, useEffect } from "react";
import MovieCard from "./MovieCard";

export default function RelatedMovies({ categories }) {
  const [activeTab, setActiveTab] = useState(0);
  const [movies, setMovies] = useState({});
  const [loading, setLoading] = useState({});

  useEffect(() => {
    if (categories.length > 0) {
      fetchMovies(categories[0].slug);
    }
  }, []);

  const fetchMovies = async (categorySlug) => {
    if (movies[categorySlug]) return;

    setLoading({ ...loading, [categorySlug]: true });
    try {
      const res = await fetch(
        `https://ophim1.com/v1/api/the-loai/${categorySlug}?page=1`
      );
      const data = await res.json();
      setMovies((prev) => ({
        ...prev,
        [categorySlug]: data.data?.items || [],
      }));
    } catch (error) {
      setMovies((prev) => ({ ...prev, [categorySlug]: [] }));
    }
    setLoading((prev) => ({ ...prev, [categorySlug]: false }));
  };

  const handleTabClick = (index, categorySlug) => {
    setActiveTab(index);
    fetchMovies(categorySlug);
  };

  if (!categories || categories.length === 0) return null;

  return (
    <div className="mt-8">
      <h3 className="text-2xl font-bold text-green-500 mb-4">Phim Liên Quan</h3>

      <div className="flex gap-2 flex-wrap mb-6">
        {categories.map((cat, idx) => (
          <button
            key={cat.id}
            onClick={() => handleTabClick(idx, cat.slug)}
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all cursor-pointer ${
              activeTab === idx
                ? "bg-linear-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-500/40"
                : "bg-linear-to-br from-green-900/50 to-gray-800 text-gray-300 hover:text-white hover:border-green-500"
            } border-2 ${
              activeTab === idx ? "border-green-500" : "border-green-500/20"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5">
        {loading[categories[activeTab]?.slug] ? (
          <div className="col-span-full text-center text-gray-400 py-10">
            Đang tải...
          </div>
        ) : movies[categories[activeTab]?.slug]?.length > 0 ? (
          movies[categories[activeTab].slug]
            .slice(0, 12)
            .map((movie) => <MovieCard key={movie._id} movie={movie} />)
        ) : (
          <div className="col-span-full text-center text-gray-400 py-10">
            Chưa có phim
          </div>
        )}
      </div>
    </div>
  );
}
