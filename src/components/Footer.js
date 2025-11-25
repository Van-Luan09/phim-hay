import Link from "next/link";

export default function Footer() {
  const categories = [
    { name: "Phim Bộ", href: "/phim-bo" },
    { name: "Phim Lẻ", href: "/phim-le" },
    { name: "Hoạt Hình", href: "/hoat-hinh" },
    { name: "TV Shows", href: "/tv-shows" },
  ];

  const types = [
    { name: "Phim Vietsub", href: "/phim-vietsub" },
    { name: "Phim Thuyết Minh", href: "/phim-thuyet-minh" },
    { name: "Phim Lồng Tiếng", href: "/phim-long-tieng" },
  ];

  return (
    <footer className="bg-gradient-to-b from-green-950 to-gray-900 border-t-2 border-green-500 mt-20">
      <div className="max-w-7xl mx-auto px-5 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-green-500 to-green-600 bg-clip-text text-transparent mb-4">
              🎬 Phim Online
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Xem phim online chất lượng cao, cập nhật phim mới liên tục. Phim bộ, phim lẻ, hoạt hình vietsub HD.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-green-500 mb-4">Thể Loại</h4>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.href}>
                  <Link href={cat.href} className="text-gray-400 hover:text-green-500 text-sm transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-green-500 mb-4">Định Dạng</h4>
            <ul className="space-y-2">
              {types.map((type) => (
                <li key={type.href}>
                  <Link href={type.href} className="text-gray-400 hover:text-green-500 text-sm transition-colors">
                    {type.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-green-500/20 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © 2024 Phim Online. Xem phim miễn phí chất lượng cao.
          </p>
        </div>
      </div>
    </footer>
  );
}
