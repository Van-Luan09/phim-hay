import Link from "next/link";

export default function Pagination({ currentPage, totalPages, basePath }) {
  const pages = [];
  const maxVisible = 5;
  
  let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
  let endPage = Math.min(totalPages, startPage + maxVisible - 1);
  
  if (endPage - startPage < maxVisible - 1) {
    startPage = Math.max(1, endPage - maxVisible + 1);
  }
  
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex justify-center items-center gap-2 my-10">
      {currentPage > 1 && (
        <Link
          href={`${basePath}?page=${currentPage - 1}`}
          className="px-4 py-2 rounded-lg bg-linear-to-r from-green-500 to-green-600 text-white font-semibold hover:from-green-600 hover:to-green-700 transition-all"
        >
          ← Trước
        </Link>
      )}
      
      {startPage > 1 && (
        <>
          <Link
            href={`${basePath}?page=1`}
            className="px-4 py-2 rounded-lg bg-linear-to-br from-green-900/50 to-gray-800 text-gray-200 font-semibold hover:bg-linear-to-r hover:from-green-500 hover:to-green-600 hover:text-white transition-all"
          >
            1
          </Link>
          {startPage > 2 && <span className="text-gray-500">...</span>}
        </>
      )}
      
      {pages.map((page) => (
        <Link
          key={page}
          href={`${basePath}?page=${page}`}
          className={
            page === currentPage
              ? "px-4 py-2 rounded-lg bg-linear-to-r from-green-500 to-green-600 text-white font-semibold shadow-lg"
              : "px-4 py-2 rounded-lg bg-linear-to-br from-green-900/50 to-gray-800 text-gray-200 font-semibold hover:bg-linear-to-r hover:from-green-500 hover:to-green-600 hover:text-white transition-all"
          }
        >
          {page}
        </Link>
      ))}
      
      {endPage < totalPages && (
        <>
          {endPage < totalPages - 1 && <span className="text-gray-500">...</span>}
          <Link
            href={`${basePath}?page=${totalPages}`}
            className="px-4 py-2 rounded-lg bg-linear-to-br from-green-900/50 to-gray-800 text-gray-200 font-semibold hover:bg-linear-to-r hover:from-green-500 hover:to-green-600 hover:text-white transition-all"
          >
            {totalPages}
          </Link>
        </>
      )}
      
      {currentPage < totalPages && (
        <Link
          href={`${basePath}?page=${currentPage + 1}`}
          className="px-4 py-2 rounded-lg bg-linear-to-r from-green-500 to-green-600 text-white font-semibold hover:from-green-600 hover:to-green-700 transition-all"
        >
          Sau →
        </Link>
      )}
    </div>
  );
}
