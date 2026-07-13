import { useState } from "react";
import { movies } from "../data/movies";
import Link from "next/link";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-12 text-center">
          <h1 className="mb-4 text-5xl font-bold text-white">
            🎬 Kino Teatr
          </h1>
          <p className="mb-8 text-xl text-purple-200">
            Eng yaxshi kinolarni biz bilan tomosha qiling
          </p>
          <input
            type="text"
            placeholder="Kino qidiring..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-md rounded-full border-2 border-purple-500 bg-white/10 px-6 py-3 text-white placeholder-purple-300 backdrop-blur-sm focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </header>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filteredMovies.map((movie) => (
            <Link key={movie.id} href={`/movie/${movie.id}`}>
              <div className="group relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30">
                <div className="relative aspect-[2/3] overflow-hidden">
                  <img
                    src={movie.image}
                    alt={movie.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="mb-2 text-lg font-bold text-white line-clamp-2">
                      {movie.title}
                    </h3>
                    <p className="text-sm text-purple-200">{movie.genre}</p>
                  </div>
                </div>
                <div className="p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="flex items-center gap-1 text-yellow-400">
                      ⭐ {movie.rating}
                    </span>
                    <span className="text-sm text-purple-200">{movie.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-white">
                      {movie.price.toLocaleString()} so'm
                    </span>
                    <span className="rounded-full bg-purple-600 px-3 py-1 text-xs font-semibold text-white transition-colors group-hover:bg-purple-500">
                      Tanlash
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredMovies.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-2xl text-purple-200">
              Kino topilmadi. Boshqa so'z bilan qidiring.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
