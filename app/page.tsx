"use client";

import { useState } from "react";

interface Photo {
  id: number;
  src: {
    medium: string;
  };
  alt: string;
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [images, setImages] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(false);

  const searchImages = async () => {
    if (!query) return;

    setLoading(true);

    const res = await fetch(`/api/search?query=${query}`);
    const data = await res.json();

    setImages(data.photos || []);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-black-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-8">
         Images Gallery.... search what you want
      </h1>

      {/* Search Section */}
      <div className="flex justify-center gap-4 mb-10">
        <input
          type="text"
          placeholder="Search for images..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
         className="w-80 px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-800 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"

        />

        <button
          onClick={searchImages}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Search
        </button>
      </div>

      {loading && (
        <p className="text-center font-semibold">Loading...</p>
      )}

      {/* Gallery */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((photo) => (
          <div
            key={photo.id}
            className="rounded-xl overflow-hidden shadow-lg hover:scale-105 transition"
          >
            <img
              src={photo.src.medium}
              alt={photo.alt}
              className="w-full h-64 object-cover"
            />
          </div>
        ))}
      </div>
    </main>
  );
}
