"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import SearchBar from "@/components/SearchBar";
import { config } from "@/lib/config";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [showDanhSach, setShowDanhSach] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const [showCountries, setShowCountries] = useState(false);
  const [showYears, setShowYears] = useState(false);
  const [categories, setCategories] = useState([]);
  const [countries, setCountries] = useState([]);
  const [years, setYears] = useState([]);
  const pathname = usePathname();

  useEffect(() => {
    fetch(config.api.categories())
      .then((res) => res.json())
      .then((data) => setCategories(data.data?.items || []))
      .catch(() => setCategories([]));

    fetch(config.api.countries())
      .then((res) => res.json())
      .then((data) => setCountries(data.data?.items || []))
      .catch(() => setCountries([]));

    fetch(config.api.years())
      .then((res) => res.json())
      .then((data) => setYears(data.data.items || []))
      .catch(() => setYears([]));
  }, []);

  const danhSachMenu = [
    { name: "Phim mới", href: "/danh-sach/phim-moi" },
    { name: "Phim chiếu rạp", href: "/danh-sach/phim-chieu-rap" },
    { name: "Phim sắp chiếu", href: "/danh-sach/phim-sap-chieu" },
    { name: "Phim vietsub", href: "/danh-sach/phim-vietsub" },
    { name: "Thuyết minh", href: "/danh-sach/phim-thuyet-minh" },
    { name: "Lồng tiếng", href: "/danh-sach/phim-long-tieng" },
  ];

  const menuLink = (href, name) => (
    <Link
      href={href}
      className={`px-3 py-2 rounded-lg text-sm transition font-medium whitespace-nowrap ${
        pathname === href
          ? "text-green-400"
          : "text-gray-200 hover:text-green-400 hover:bg-green-500/10"
      }`}
    >
      {name}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 bg-linear-to-r from-green-950 to-green-900 border-b border-green-600 shadow-md">
      <div className="max-w-7xl mx-auto px-3">
        <div className="flex items-center justify-between py-3">
          <Link href="/" className="text-xl font-bold text-green-400">
            🎬 Phim Online
          </Link>

          <button
            className="lg:hidden text-green-400 text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>

          <nav
            className={`${
              isOpen ? "flex" : "hidden"
            } lg:flex flex-col lg:flex-row items-start lg:items-center gap-2 lg:gap-3 bg-green-950 lg:bg-transparent p-3 lg:p-0 absolute lg:static left-0 right-0 top-full`}
          >
            {menuLink("/danh-sach/phim-bo", "Phim bộ")}
            {menuLink("/danh-sach/phim-le", "Phim lẻ")}
            {menuLink("/danh-sach/hoat-hinh", "Hoạt hình")}
            {menuLink("/danh-sach/tv-shows", "TV Shows")}

            {/* ===== DANH SÁCH ===== */}
            <div
              className="relative w-full lg:w-auto"
              onMouseEnter={() => setShowDanhSach(true)}
              onMouseLeave={() => setShowDanhSach(false)}
            >
              <button
                onClick={() => setShowDanhSach(!showDanhSach)}
                className="px-3 py-2 rounded-lg text-sm transition font-medium whitespace-nowrap text-gray-200 hover:text-green-400 hover:bg-green-500/10 w-full lg:w-auto text-left"
              >
                Danh sách ▾
              </button>
              {showDanhSach && (
                <>
                  <div className="hidden lg:block absolute left-0 top-full h-2 w-full" />
                  <div className="lg:absolute relative top-full left-0 lg:mt-2 bg-linear-to-b from-green-950 to-green-900 rounded-lg border border-green-500/40 shadow-xl p-2 min-w-[320px] grid grid-cols-2 gap-1.5 z-[100]">
                    {danhSachMenu.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setShowDanhSach(false)}
                        className={`block px-2.5 py-1.5 rounded-md text-sm transition font-medium ${
                          pathname === item.href
                            ? "text-green-400 font-semibold"
                            : "text-gray-200 hover:text-green-400 hover:bg-green-500/20"
                        }`}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* ===== THỂ LOẠI ===== */}
            <div
              className="relative w-full lg:w-auto"
              onMouseEnter={() => setShowCategories(true)}
              onMouseLeave={() => setShowCategories(false)}
            >
              <button
                onClick={() => setShowCategories(!showCategories)}
                className="px-3 py-2 rounded-lg text-sm transition font-medium whitespace-nowrap text-gray-200 hover:text-green-400 hover:bg-green-500/10 w-full lg:w-auto text-left"
              >
                Thể loại ▾
              </button>
              {showCategories && (
                <>
                  <div className="hidden lg:block absolute left-0 top-full h-2 w-full" />
                  <div className="lg:absolute relative top-full left-0 lg:mt-2 bg-linear-to-b from-green-950 to-green-900 rounded-lg border border-green-500/40 shadow-xl p-2 lg:min-w-[420px] grid grid-cols-2 lg:grid-cols-3 gap-1.5 max-h-80 overflow-y-auto z-[100]">
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/the-loai/${cat.slug}`}
                        onClick={() => setShowCategories(false)}
                        className={`block px-2.5 py-1.5 rounded-md text-sm transition font-medium ${
                          pathname === `/the-loai/${cat.slug}`
                            ? "text-green-400 font-semibold"
                            : "text-gray-200 hover:text-green-400 hover:bg-green-500/20"
                        }`}
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* ===== QUỐC GIA ===== */}
            <div
              className="relative w-full lg:w-auto"
              onMouseEnter={() => setShowCountries(true)}
              onMouseLeave={() => setShowCountries(false)}
            >
              <button
                onClick={() => setShowCountries(!showCountries)}
                className="px-3 py-2 rounded-lg text-sm transition font-medium whitespace-nowrap text-gray-200 hover:text-green-400 hover:bg-green-500/10 w-full lg:w-auto text-left"
              >
                Quốc gia ▾
              </button>
              {showCountries && (
                <>
                  <div className="hidden lg:block absolute left-0 top-full h-2 w-full" />
                  <div className="lg:absolute relative top-full lg:right-0 lg:left-auto lg:mt-2 bg-linear-to-b from-green-950 to-green-900 rounded-lg border border-green-500/40 shadow-xl p-2 lg:min-w-[420px] grid grid-cols-2 lg:grid-cols-3 gap-1.5 max-h-80 overflow-y-auto z-[100]">
                    {countries.map((country) => (
                      <Link
                        key={country.slug}
                        href={`/quoc-gia/${country.slug}`}
                        onClick={() => setShowCountries(false)}
                        className={`block px-2.5 py-1.5 rounded-md text-sm transition font-medium ${
                          pathname === `/quoc-gia/${country.slug}`
                            ? "text-green-400 font-semibold"
                            : "text-gray-200 hover:text-green-400 hover:bg-green-500/20"
                        }`}
                      >
                        {country.name}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* ===== NĂM PHÁT HÀNH ===== */}
            <div
              className="relative w-full lg:w-auto"
              onMouseEnter={() => setShowYears(true)}
              onMouseLeave={() => setShowYears(false)}
            >
              <button
                onClick={() => setShowYears(!showYears)}
                className="px-3 py-2 rounded-lg text-sm transition font-medium whitespace-nowrap text-gray-200 hover:text-green-400 hover:bg-green-500/10 w-full lg:w-auto text-left"
              >
                Năm ▾
              </button>
              {showYears && (
                <>
                  <div className="hidden lg:block absolute left-0 top-full h-2 w-full" />
                  <div className="lg:absolute relative top-full lg:right-0 lg:left-auto lg:mt-2 bg-linear-to-b from-green-950 to-green-900 rounded-lg border border-green-500/40 shadow-xl p-2 lg:min-w-[420px] grid grid-cols-3 lg:grid-cols-4 gap-1.5 max-h-80 overflow-y-auto z-[100]">
                    {years.map((year) => (
                      <Link
                        key={year.year}
                        href={`/nam-phat-hanh/${year.year}`}
                        onClick={() => setShowYears(false)}
                        className={`block px-2.5 py-1.5 rounded-md text-sm transition font-medium text-center ${
                          pathname === `/nam-phat-hanh/${year.year}`
                            ? "text-green-400 font-semibold"
                            : "text-gray-200 hover:text-green-400 hover:bg-green-500/20"
                        }`}
                      >
                        {year.year}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="w-full lg:w-64">
              <SearchBar />
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
