import { IoLocation } from "react-icons/io5";
import { FaCloudSun } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { GiNewspaper } from "react-icons/gi";

export default function About() {
  return (
    <main className="w-full bg-gray-200">
      <div
        style={{ backgroundImage: "url('/Image/About.png')" }}
        className="relative h-[350px] m-7  flex flex-col shadow-2xl bg-cover bg-center bg-no-repeat rounded-2xl"
      >
        {/* <div className="absolute inset-0 bg-black/5 rounded-2xl"></div> */}

        <div className="text-3xl pl-7 flex gap-1 items-end font-semibold text-gray-800 absolute top-[22%] ">
          <h1 className="text-4xl text-blue-800">ABOUT</h1>
          <h1>MUMBAI-EXPLORER</h1>
        </div>
        <h2 className="text-xl pl-12 text-gray-750 absolute top-[34%]">
          Discover Mumbai with Mumbai Explorer
        </h2>
      </div>
      <div className="m-7 p-8 bg-gray-100 rounded-2xl shadow-lg">
        <h2 className="text-3xl flex justify-center font-semibold text-gray-800">
          🌍What can you explore?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto pt-6 px-2">
          <div className="flex items-center bg-white px-5 py-5 rounded-2xl shadow-md hover:shadow-xl transition-all duration-200">
            <div className="text-blue-700 text-4xl bg-gray-200 p-4 rounded-full mr-4 shrink-0">
              <IoLocation />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-700">Places</h3>
              <p className="text-sm text-gray-600">
                Explore places and landmarks in Mumbai.
              </p>
            </div>
          </div>
          <div className="flex items-center bg-white px-5 py-5 rounded-2xl shadow-md hover:shadow-xl transition-all duration-200">
            <div className="text-blue-700 text-4xl bg-gray-200 p-4 rounded-full mr-4 shrink-0">
              <FaCloudSun />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-700">Weather</h3>
              <p className="text-sm text-gray-600">
                Check current weather for a selected place.
              </p>
            </div>
          </div>
          <div className="flex items-center bg-white px-5 py-5 rounded-2xl shadow-md hover:shadow-xl transition-all duration-200">
            <div className="text-blue-700 text-4xl bg-gray-200 p-4 rounded-full mr-4 shrink-0">
              <FaSearch />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-700">Search</h3>
              <p className="text-sm text-gray-600">
                Search for Mumbai places using Nominatim.
              </p>
            </div>
          </div>
          <div className="flex items-center bg-white px-5 py-5 rounded-2xl shadow-md hover:shadow-xl transition-all duration-200">
            <div className="text-blue-700 text-4xl bg-gray-200 p-4 rounded-full mr-4 shrink-0">
              <GiNewspaper />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-700">Articles</h3>
              <p className="text-sm text-gray-600">
                Explore sample articles using DummyJSON.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="m-7 p-6 bg-white rounded-2xl shadow-md text-gray-700">
        <h2 className="text-2xl font-semibold text-blue-800 mb-2">
          Built with Next.js
        </h2>
        <p className="mb-2">
          Mumbai Explorer is a city-explorer application built with Next.js to
          explore places, weather, search locations and articles.
        </p>
        <p>
          This project demonstrates SSG, ISR, SSR and CSR using the Next.js App
          Router.
        </p>
      </div>
    </main>
  );
}
