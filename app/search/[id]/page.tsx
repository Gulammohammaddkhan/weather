import Link from "next/link";
import {
  FaLocationDot,
  FaCloudSun,
  FaCompass,
  FaGlobe,
  FaArrowLeft,
  FaWind,
  FaTemperatureHalf,
} from "react-icons/fa6";
import { GiDrop } from "react-icons/gi";
import { IoOpenOutline } from "react-icons/io5";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

function getWeatherInfo(code?: number) {
  if (code === undefined || code === null) {
    return { label: "Fair Weather", icon: "🌤️" };
  }
  switch (code) {
    case 0:
      return { label: "Clear Sky", icon: "☀️" };
    case 1:
    case 2:
      return { label: "Partly Cloudy", icon: "⛅" };
    case 3:
      return { label: "Overcast", icon: "☁️" };
    case 45:
    case 48:
      return { label: "Foggy", icon: "🌫️" };
    case 51:
    case 53:
    case 55:
      return { label: "Drizzle", icon: "🌦️" };
    case 61:
    case 63:
    case 65:
      return { label: "Rainy", icon: "🌧️" };
    case 80:
    case 81:
    case 82:
      return { label: "Rain Showers", icon: "🌧️" };
    case 95:
    case 96:
    case 99:
      return { label: "Thunderstorm", icon: "⛈️" };
    default:
      return { label: "Partly Cloudy", icon: "🌤️" };
  }
}

async function Page({ params, searchParams }: Props) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;

  const rawId = resolvedParams?.id || "";
  const decodedId = decodeURIComponent(rawId);

  // Extract query parameters if passed from dropdown
  let lat =
    typeof resolvedSearchParams?.lat === "string"
      ? resolvedSearchParams.lat
      : null;
  let lon =
    typeof resolvedSearchParams?.lon === "string"
      ? resolvedSearchParams.lon
      : null;
  let displayName =
    typeof resolvedSearchParams?.displayName === "string"
      ? decodeURIComponent(resolvedSearchParams.displayName)
      : null;
  let placeName = decodedId;

  // Fallback: If coordinates weren't provided in searchParams, lookup via Nominatim
  if (!lat || !lon) {
    try {
      const detailResponse = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
          decodedId + ", Mumbai",
        )}&format=jsonv2&countrycodes=in&limit=1`,
        {
          headers: {
            "User-Agent": "MumbaiExplorer/1.0",
          },
          next: { revalidate: 3600 },
        },
      );

      if (detailResponse.ok) {
        const detail = await detailResponse.json();
        if (detail && detail.length > 0) {
          lat = detail[0].lat;
          lon = detail[0].lon;
          displayName = detail[0].display_name;
          placeName = detail[0].name || decodedId;
        }
      }
    } catch (error) {
      console.error("Nominatim lookup error:", error);
    }
  }

  // Second fallback without Mumbai suffix if still not found
  if (!lat || !lon) {
    try {
      const fallbackResponse = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
          decodedId,
        )}&format=jsonv2&limit=1`,
        {
          headers: {
            "User-Agent": "MumbaiExplorer/1.0",
          },
          next: { revalidate: 3600 },
        },
      );

      if (fallbackResponse.ok) {
        const fallbackDetail = await fallbackResponse.json();
        if (fallbackDetail && fallbackDetail.length > 0) {
          lat = fallbackDetail[0].lat;
          lon = fallbackDetail[0].lon;
          displayName = fallbackDetail[0].display_name;
          placeName = fallbackDetail[0].name || decodedId;
        }
      }
    } catch (error) {
      console.error("Fallback lookup error:", error);
    }
  }

  // Fetch live weather data if coordinates are available
  let weather: any = null;
  if (lat && lon) {
    try {
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`,
        { next: { revalidate: 60 } },
      );

      if (weatherResponse.ok) {
        weather = await weatherResponse.json();
      }
    } catch (error) {
      console.error("Weather API error:", error);
    }
  }

  // If place could not be resolved at all
  if (!lat || !lon) {
    return (
      <main className="min-h-[calc(100vh-80px)] bg-gradient-to-b from-slate-50 to-blue-50/50 flex flex-col items-center justify-center p-6">
        <div className="bg-white max-w-md w-full rounded-2xl shadow-xl border border-gray-100 p-8 text-center">
          <div className="w-14 h-14 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
            <FaLocationDot />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Place Not Found</h2>
          <p className="text-gray-500 text-sm mt-2">
            We couldn&apos;t find details for &ldquo;{decodedId}&rdquo;. Please
            check the spelling or search again.
          </p>
          <Link
            href="/search"
            className="mt-6 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-xl transition-colors shadow-sm"
          >
            <FaArrowLeft /> Back to Search
          </Link>
        </div>
      </main>
    );
  }

  const weatherInfo = getWeatherInfo(weather?.current?.weather_code);

  return (
    <main className="min-h-[calc(100vh-80px)] bg-gradient-to-b from-slate-50 to-blue-50/50 flex flex-col items-center py-8 px-4 sm:px-6">
      <div className="w-full max-w-2xl">
        {/* Navigation back */}
        <Link
          href="/search"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900 bg-white hover:bg-blue-50/60 border border-gray-200 px-4 py-2 rounded-xl shadow-sm transition-all mb-6 cursor-pointer"
        >
          <FaArrowLeft /> Back to Search
        </Link>

        {/* Place Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Header section */}
          <div className="bg-gradient-to-r from-blue-700 to-indigo-800 p-6 sm:p-8 text-white">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full uppercase tracking-wider mb-2.5 text-blue-100">
                  <FaLocationDot /> Mumbai Explorer
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {placeName}
                </h1>
                {displayName && (
                  <p className="text-blue-100 text-xs sm:text-sm mt-1.5 line-clamp-2 max-w-lg leading-relaxed">
                    {displayName}
                  </p>
                )}
              </div>

              {/* Weather snapshot in header */}
              {weather?.current && (
                <div className="text-right shrink-0 bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/15">
                  <div className="text-3xl sm:text-4xl">{weatherInfo.icon}</div>
                  <div className="text-2xl font-bold mt-1">
                    {Math.round(weather.current.temperature_2m)}°C
                  </div>
                  <div className="text-xs text-blue-100">
                    {weatherInfo.label}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Details & Weather Grid */}
          <div className="p-6 sm:p-8">
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
              Current Weather & Coordinates
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {/* Temperature */}
              <div className="bg-slate-50 hover:bg-blue-50/50 p-4 rounded-2xl border border-gray-100 transition-colors flex flex-col justify-between">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Temp
                  </span>
                  <div className="text-blue-600 text-xl bg-blue-100/70 p-2 rounded-xl">
                    <FaCloudSun />
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-800">
                  {weather?.current?.temperature_2m !== undefined
                    ? `${weather.current.temperature_2m}${weather.current_units?.temperature_2m || "°C"}`
                    : "N/A"}
                </div>
              </div>

              {/* Feels Like */}
              <div className="bg-slate-50 hover:bg-blue-50/50 p-4 rounded-2xl border border-gray-100 transition-colors flex flex-col justify-between">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Feels Like
                  </span>
                  <div className="text-amber-600 text-xl bg-amber-100/70 p-2 rounded-xl">
                    <FaTemperatureHalf />
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-800">
                  {weather?.current?.apparent_temperature !== undefined
                    ? `${weather.current.apparent_temperature}°C`
                    : "N/A"}
                </div>
              </div>

              {/* Humidity */}
              <div className="bg-slate-50 hover:bg-blue-50/50 p-4 rounded-2xl border border-gray-100 transition-colors flex flex-col justify-between">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Humidity
                  </span>
                  <div className="text-cyan-600 text-xl bg-cyan-100/70 p-2 rounded-xl">
                    <GiDrop />
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-800">
                  {weather?.current?.relative_humidity_2m !== undefined
                    ? `${weather.current.relative_humidity_2m}${weather.current_units?.relative_humidity_2m || "%"}`
                    : "N/A"}
                </div>
              </div>

              {/* Wind Speed */}
              <div className="bg-slate-50 hover:bg-blue-50/50 p-4 rounded-2xl border border-gray-100 transition-colors flex flex-col justify-between">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Wind
                  </span>
                  <div className="text-teal-600 text-xl bg-teal-100/70 p-2 rounded-xl">
                    <FaWind />
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-800">
                  {weather?.current?.wind_speed_10m !== undefined
                    ? `${weather.current.wind_speed_10m} ${weather.current_units?.wind_speed_10m || "km/h"}`
                    : "N/A"}
                </div>
              </div>

              {/* Latitude */}
              <div className="bg-slate-50 hover:bg-blue-50/50 p-4 rounded-2xl border border-gray-100 transition-colors flex flex-col justify-between">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Latitude
                  </span>
                  <div className="text-indigo-600 text-xl bg-indigo-100/70 p-2 rounded-xl">
                    <FaCompass />
                  </div>
                </div>
                <div
                  className="text-lg font-bold text-gray-800 truncate"
                  title={`${lat}°`}
                >
                  {lat}°
                </div>
              </div>

              {/* Longitude */}
              <div className="bg-slate-50 hover:bg-blue-50/50 p-4 rounded-2xl border border-gray-100 transition-colors flex flex-col justify-between">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Longitude
                  </span>
                  <div className="text-purple-600 text-xl bg-purple-100/70 p-2 rounded-xl">
                    <FaGlobe />
                  </div>
                </div>
                <div
                  className="text-lg font-bold text-gray-800 truncate"
                  title={`${lon}°`}
                >
                  {lon}°
                </div>
              </div>
            </div>

            {/* External Google Maps Button */}
            <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-gray-500 text-center sm:text-left">
                Location data provided by OpenStreetMap &amp; Weather by
                Open-Meteo.
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${lat},${lon}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 px-5 py-2.5 rounded-xl transition-colors shadow-sm cursor-pointer"
              >
                View on Google Maps <IoOpenOutline className="text-base" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Page;
