import Header from "@/components/Header";
import MovieGridSkeleton from "@/components/MovieGridSkeleton";

export default function Loading() {
  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-5 py-8">
        <div className="h-10 bg-gray-800 rounded w-64 mb-6 animate-pulse" />
        <MovieGridSkeleton count={24} />
      </main>
    </>
  );
}
