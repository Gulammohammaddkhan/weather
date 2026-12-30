"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { TbArrowBigRightLinesFilled } from "react-icons/tb";

function Hero() {
  const [searchInput, setSearchInput] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchInput.trim();
    if (query) {
      router.push(`/search/${encodeURIComponent(query)}`);
    } else {
      router.push("/search");
    }
  };

  const quickTags = ["Gateway of India", "Marine Drive", "Juhu Beach", "Bandra"];

  return (
    <section
      className="relative min-h-[460px] sm:min-h-[520px] w-full bg-cover bg-center bg-no-repeat flex items-center justify-center py-12 px-4"
      style={{
        backgroundImage: "url('/Image/Background.png')",
      }}
    >
      {/* Dark gradient overlay for high contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/75"></div>

      <div className="relative z-10 max-w-3xl w-full flex flex-col items-center text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 bg-blue-500/25 border border-blue-400/40 backdrop-blur-md text-blue-200 text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full mb-4 shadow-sm">
          <span>✨</span> Discover the City of Dreams
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight drop-shadow-md">
          EXPLORE <span className="text-blue-400">MUMBAI</span>
        </h1>

        {/* Subtitle */}
        <p className="text-gray-200 text-sm sm:text-lg max-w-xl mt-3 leading-relaxed drop-shadow-sm">
          Explore iconic landmarks, vibrant beaches, and check real-time live weather anywhere in Mumbai.
        </p>

        {/* Hero Search Bar (Transparent) */}
        <form
          onSubmit={handleSearch}
          className="mt-6 sm:mt-8 w-full max-w-xl"
        >
          <div className="flex items-center bg-white/10 backdrop-blur-md rounded-2xl shadow-xl px-4 py-2.5 sm:py-3 border border-white/30 focus-within:border-white focus-within:bg-white/20 focus-within:ring-2 focus-within:ring-white/40 transition-all">
            <IoSearchOutline className="text-white/80 text-xl mr-3 shrink-0" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search places in Mumbai..."
              className="w-full text-white placeholder-gray-300 text-sm sm:text-base focus:outline-none bg-transparent"
            />
            <button
              type="submit"
              aria-label="Search places"
              className="text-blue-500 hover:text-blue-300 active:scale-95 transition-all text-2xl p-1 shrink-0 cursor-pointer"
            >
              <TbArrowBigRightLinesFilled />
            </button>
          </div>
        </form>

        {/* Quick Tags / Suggestions */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
          <span className="text-xs text-gray-300 font-medium">Trending:</span>
          {quickTags.map((tag) => (
            <Link
              key={tag}
              href={`/search/${encodeURIComponent(tag)}`}
              className="text-xs bg-white/15 hover:bg-white/30 backdrop-blur-md text-white px-3 py-1 rounded-full border border-white/20 transition-all shadow-xs"
            >
              {tag}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
