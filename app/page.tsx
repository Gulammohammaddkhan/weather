import mumbai from "../public/Image/Mumbai.png";
import { FaCloudSun, FaLocationDot, FaArrowRight } from "react-icons/fa6";
import { GiDrop } from "react-icons/gi";
import Card from "@/Components/Card";
import Link from "next/link";
import { cardDetail, featuresData } from "@/Components/Data";
import Hero from "@/Components/Hero";

function getQuickWeatherLabel(code?: number) {
  if (code === 0) return "Clear Sky";
  if (code && code <= 3) return "Partly Cloudy";
  if (code && code >= 51 && code <= 67) return "Rainy / Drizzle";
  if (code && code >= 95) return "Thunderstorm";
  return "Pleasant Weather";
}

export default async function Home() {
  let weather: any = null;

  try {
    const response = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=19.0760&longitude=72.8777&current=temperature_2m,relative_humidity_2m,weather_code",
      { next: { revalidate: 60 } },
    );

    if (response.ok) {
      weather = await response.json();
    }
  } catch (error) {
    console.error("Weather fetch error on home page:", error);
  }

  const weatherStatus = getQuickWeatherLabel(weather?.current?.weather_code);

  return (
    <main className="min-h-full bg-slate-50/70 pb-16">
      {/* Hero Section */}
      <Hero />

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12 sm:space-y-16">
        {/* Weather Card & Featured Places */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Mumbai Live Weather Card (4 cols on lg) */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 shadow-sm hover:shadow-md border border-gray-100 flex flex-col justify-between transition-all">
            <div>
              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <div className="flex items-center gap-2 text-blue-700">
                  <FaLocationDot className="text-xl" />
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">
                      Mumbai Live
                    </h2>
                    <span className="text-xs text-gray-500 font-medium">
                      Maharashtra, India
                    </span>
                  </div>
                </div>
                <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                  {weatherStatus}
                </span>
              </div>

              {/* City Photo */}
              <div className="relative h-44 w-full rounded-2xl overflow-hidden mt-4 shadow-inner">
                <img
                  src={mumbai.src}
                  alt="Mumbai Cityscape"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-3 text-white">
                  <p className="text-xs font-medium text-blue-200 uppercase tracking-wider">
                    Current Conditions
                  </p>
                  <p className="text-sm font-semibold">City Center / Airport</p>
                </div>
              </div>

              {/* Weather Stats Grid */}
              <div className="grid grid-cols-2 gap-3 mt-4">
                {/* Temperature */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-gray-100 flex flex-col items-center justify-center">
                  <FaCloudSun className="text-blue-500 text-3xl mb-1.5" />
                  <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
                    Temp
                  </span>
                  <span className="text-2xl font-extrabold text-gray-800 mt-0.5">
                    {weather?.current?.temperature_2m !== undefined
                      ? `${weather.current.temperature_2m}${weather.current_units?.temperature_2m || "°C"}`
                      : "30°C"}
                  </span>
                </div>

                {/* Humidity */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-gray-100 flex flex-col items-center justify-center">
                  <GiDrop className="text-cyan-500 text-3xl mb-1.5" />
                  <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
                    Humidity
                  </span>
                  <span className="text-2xl font-extrabold text-gray-800 mt-0.5">
                    {weather?.current?.relative_humidity_2m !== undefined
                      ? `${weather.current.relative_humidity_2m}${weather.current_units?.relative_humidity_2m || "%"}`
                      : "68%"}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Link to Detailed Search */}
            <Link
              href="/search"
              className="mt-6 flex items-center justify-center gap-2 w-full bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white font-semibold py-3 rounded-2xl text-sm transition-all shadow-xs group"
            >
              <span>Search Any Area Weather</span>
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Featured Places (8 cols on lg) */}
          <div className="lg:col-span-8 flex flex-col">
            {/* Header row */}
            <div className="mb-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 tracking-tight">
                Featured Places
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Iconic landmarks and scenic spots in Mumbai
              </p>
            </div>

            {/* Featured Places Cards */}
            <Card cardDetail={cardDetail} />
          </div>
        </section>

        {/* Explore Features Section */}
        <section className="pt-4 border-t border-gray-200/80">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">
              Explore Mumbai
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mt-2">
              Everything You Need to Tour the City
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Browse top destinations, read curated articles, and get live
              weather forecasts.
            </p>
          </div>

          <Card featuresData={featuresData} />
        </section>

        {/* Bottom Explorer CTA Banner */}
        <section className="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="text-center md:text-left max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-extrabold">
              Looking for a Specific Place in Mumbai?
            </h3>
            <p className="text-blue-100 text-sm mt-2">
              Search any neighborhood, beach, monument, or cafe to view exact
              coordinates and live weather forecast.
            </p>
          </div>

          <Link
            href="/search"
            className="bg-white hover:bg-blue-50 text-blue-700 font-bold px-6 py-3.5 rounded-2xl transition-all shadow-md active:scale-95 shrink-0"
          >
            Launch Search Explorer
          </Link>
        </section>
      </div>
    </main>
  );
}
