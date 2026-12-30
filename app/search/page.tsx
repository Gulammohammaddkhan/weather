"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { IoSearchOutline, IoCloseOutline } from "react-icons/io5";
import { FaLocationDot } from "react-icons/fa6";
import { TbArrowBigRightLinesFilled, TbLoader2 } from "react-icons/tb";

interface NominatimPlace {
  place_id: number;
  name?: string;
  display_name: string;
  lat: string;
  lon: string;
}

function Page() {
  const [input, setInput] = useState("");
  const [places, setPlaces] = useState<NominatimPlace[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Fetch places from Nominatim API
  const fetchPlaces = async (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) {
      setPlaces([]);
      setIsOpen(false);
      return;
    }

    setIsLoading(true);
    setHasSearched(true);

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
          trimmed,
        )}&format=jsonv2&countrycodes=in&limit=8`,
        {
          headers: {
            "User-Agent": "MumbaiExplorer/1.0",
          },
        },
      );

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data: NominatimPlace[] = await response.json();
      setPlaces(data);
      setIsOpen(true);
    } catch (error) {
      console.error("Search error:", error);
      setPlaces([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Debounced search when user types
  useEffect(() => {
    if (!input.trim() || input.trim().length < 2) {
      setPlaces([]);
      setIsOpen(false);
      setHasSearched(false);
      return;
    }

    const timer = setTimeout(() => {
      fetchPlaces(input);
    }, 350);

    return () => clearTimeout(timer);
  }, [input]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      fetchPlaces(input);
    }
  };

  const clearInput = () => {
    setInput("");
    setPlaces([]);
    setIsOpen(false);
    setHasSearched(false);
  };

  const getPrimaryName = (item: NominatimPlace) => {
    if (item.name && item.name.trim().length > 0) {
      return item.name;
    }
    return item.display_name.split(",")[0].trim();
  };

  const popularPlaces = [
    "Gateway of India",
    "Marine Drive",
    "Juhu Beach",
    "Bandra Bandstand",
    "Colaba Causeway",
    "Chhatrapati Shivaji Maharaj Terminus",
  ];

  return (
    <div className="min-h-[calc(100vh-80px)] w-full bg-gradient-to-b from-slate-50 to-blue-50/40 flex flex-col items-center py-10 px-4">
      {/* Title & Description */}
      <div className="text-center max-w-xl mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 tracking-tight">
          Explore <span className="text-blue-700">Mumbai</span>
        </h1>
        <p className="text-gray-600 mt-2 text-sm sm:text-base">
          Search for any location, landmark, or area to view live weather and place details.
        </p>
      </div>

      {/* Search Bar & Dropdown Container */}
      <div ref={dropdownRef} className="relative w-full max-w-xl">
        <form
          onSubmit={handleSubmit}
          className="flex items-center bg-white border border-gray-300 hover:border-blue-400 focus-within:border-blue-600 focus-within:ring-4 focus-within:ring-blue-100 rounded-2xl shadow-lg px-4 py-3 transition-all"
        >
          <IoSearchOutline className="text-gray-400 text-xl shrink-0 mr-3" />

          <input
            type="text"
            value={input}
            placeholder="Search places (e.g. Gateway of India, Marine Drive)..."
            className="w-full text-gray-800 text-base placeholder-gray-400 focus:outline-none bg-transparent"
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => {
              if (places.length > 0 || (input.trim().length >= 2 && hasSearched)) {
                setIsOpen(true);
              }
            }}
          />

          {/* Loading Spinner or Clear Button */}
          {isLoading ? (
            <TbLoader2 className="animate-spin text-blue-600 text-xl shrink-0 mr-2" />
          ) : input ? (
            <button
              type="button"
              onClick={clearInput}
              aria-label="Clear input"
              className="text-gray-400 hover:text-gray-600 mr-2 text-xl focus:outline-none transition-colors"
            >
              <IoCloseOutline />
            </button>
          ) : null}

          {/* Submit Search Button */}
          <button
            type="submit"
            aria-label="Submit search"
            className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white p-2 rounded-xl text-lg flex items-center justify-center transition-colors shadow-sm cursor-pointer"
          >
            <TbArrowBigRightLinesFilled />
          </button>
        </form>

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50 max-h-80 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-150">
            {isLoading ? (
              <div className="p-5 text-center text-gray-500 flex items-center justify-center gap-2">
                <TbLoader2 className="animate-spin text-blue-600 text-xl" />
                <span className="text-sm">Searching places in Mumbai...</span>
              </div>
            ) : places.length > 0 ? (
              <ul className="divide-y divide-gray-100">
                {places.map((item) => {
                  const primaryName = getPrimaryName(item);
                  return (
                    <li key={item.place_id}>
                      <Link
                        href={`/search/${encodeURIComponent(primaryName)}?lat=${item.lat}&lon=${item.lon}&displayName=${encodeURIComponent(item.display_name)}`}
                        onClick={() => setIsOpen(false)}
                        className="flex items-start gap-3.5 px-4 py-3.5 hover:bg-blue-50/80 active:bg-blue-100 transition-colors group"
                      >
                        <div className="mt-0.5 p-2 bg-blue-100 text-blue-700 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
                          <FaLocationDot className="text-base" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-semibold text-gray-800 group-hover:text-blue-700 transition-colors truncate">
                            {primaryName}
                          </div>
                          <div className="text-xs text-gray-500 truncate mt-0.5">
                            {item.display_name}
                          </div>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : hasSearched && input.trim().length >= 2 ? (
              <div className="p-6 text-center text-gray-500">
                <p className="text-sm font-medium">No places found for &ldquo;{input}&rdquo;</p>
                <p className="text-xs text-gray-400 mt-1">
                  Try typing a different place or area name in Mumbai
                </p>
              </div>
            ) : null}
          </div>
        )}
      </div>

      {/* Quick Suggestions / Popular Tags */}
      <div className="mt-6 max-w-xl w-full">
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2.5">
          Popular Suggestions:
        </div>
        <div className="flex flex-wrap gap-2">
          {popularPlaces.map((place) => (
            <button
              key={place}
              type="button"
              onClick={() => {
                setInput(place);
                fetchPlaces(place);
              }}
              className="text-xs bg-white hover:bg-blue-50 text-gray-700 hover:text-blue-700 border border-gray-200 hover:border-blue-300 px-3 py-1.5 rounded-full transition-all shadow-sm cursor-pointer"
            >
              {place}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Page;
