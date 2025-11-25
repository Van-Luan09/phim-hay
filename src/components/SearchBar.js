"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

export default function SearchBar() {
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (keyword.trim().length < 2) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://ophim1.com/v1/api/tim-kiem?keyword=${encodeURIComponent(
            keyword
          )}`
        );
        const data = await res.json();
        setResults(data.data?.items || []);
        setIsOpen(true);
      } catch (error) {
        setResults([]);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [keyword]);

  return (
    <div ref={searchRef} className="relative w-full max-w-md">
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Tìm kiếm phim..."
        className="w-full px-4 py-2 bg-transparent text-white rounded-lg border-2 border-green-500/30 focus:border-green-500 outline-none transition-all"
      />

      {isOpen && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-linear-to-b from-gray-900 to-gray-800 rounded-lg border-2 border-green-500/30 shadow-2xl max-h-96 overflow-y-auto z-50">
          {results.map((movie) => (
            <Link
              key={movie._id}
              href={`/phim/${movie.slug}`}
              onClick={() => {
                setIsOpen(false);
                setKeyword("");
              }}
              className="flex gap-3 p-3 hover:bg-green-500/20 transition-all border-b border-green-500/10 last:border-0"
            >
              <div className="relative w-16 h-24 shrink-0">
                <Image
                  src={`https://img.ophim.live/uploads/movies/${movie.thumb_url}`}
                  alt={movie.name}
                  fill
                  sizes="64px"
                  className="object-cover rounded"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-white font-semibold text-sm truncate">
                  {movie.name}
                </h4>
                <p className="text-gray-400 text-xs truncate">
                  {movie.origin_name}
                </p>
                <p className="text-green-500 text-xs mt-1">{movie.year}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
