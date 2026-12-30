import { FaCloudSun, FaLocationDot, FaCompass, FaGlobe } from "react-icons/fa6";
import { GiDrop } from "react-icons/gi";

async function page() {
  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?q=Gateway+of+India,+Mumbai&format=jsonv2&countrycodes=in&limit=1`,
    {
      headers: {
        "user-agent": "MumbaiExplorer/1.0",
      },
      next: { revalidate: 60 },
    },
  );

  const placesApi = await response.json();

  const weatherResponse = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=18.9331&longitude=72.8286&current=temperature_2m,relative_humidity_2m,weather_code`,
    { next: { revalidate: 60 } },
  );

  const weather = await weatherResponse.json();

  return (
    <main className="min-h-[calc(100vh-80px)] bg-gray-200 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl p-8 border border-gray-100">
        {/* Top Place Name */}
        <div className="text-center pb-6 border-b border-gray-200">
          <div className="flex items-center justify-center gap-2 text-blue-700 mb-1">
            <FaLocationDot className="text-2xl" />
            <h1 className="text-3xl font-bold text-gray-700">
              {placesApi?.[0]?.name || "Mumbai"}
            </h1>
          </div>
          {placesApi?.[0]?.display_name && (
            <p className="text-gray-500 text-xs mt-1 max-w-sm mx-auto truncate">
              {placesApi[0].display_name}
            </p>
          )}
        </div>

        {/* 4 Boxes (2x2 Grid) */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          {/* Box 1: Temperature */}
          <div className="bg-gray-100 p-5 rounded-2xl shadow-sm flex flex-col items-center justify-center hover:shadow-md transition-all">
            <div className="text-blue-500 text-3xl bg-blue-50 p-3 rounded-full mb-2">
              <FaCloudSun />
            </div>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Temperature
            </span>
            <span className="text-2xl font-bold text-gray-700 mt-1">
              {weather?.current?.temperature_2m}
              {weather?.current_units?.temperature_2m}
            </span>
          </div>

          {/* Box 2: Humidity */}
          <div className="bg-gray-100 p-5 rounded-2xl shadow-sm flex flex-col items-center justify-center hover:shadow-md transition-all">
            <div className="text-blue-500 text-3xl bg-blue-50 p-3 rounded-full mb-2">
              <GiDrop />
            </div>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Humidity
            </span>
            <span className="text-2xl font-bold text-gray-700 mt-1">
              {weather?.current?.relative_humidity_2m}
              {weather?.current_units?.relative_humidity_2m}
            </span>
          </div>

          {/* Box 3: Longitude */}
          <div className="bg-gray-100 p-5 rounded-2xl shadow-sm flex flex-col items-center justify-center hover:shadow-md transition-all">
            <div className="text-blue-500 text-3xl bg-blue-50 p-3 rounded-full mb-2">
              <FaGlobe />
            </div>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Longitude
            </span>
            <span className="text-xl font-bold text-gray-700 mt-1">
              {weather?.longitude ?? placesApi?.[0]?.lon}°
            </span>
          </div>

          {/* Box 4: Latitude */}
          <div className="bg-gray-100 p-5 rounded-2xl shadow-sm flex flex-col items-center justify-center hover:shadow-md transition-all">
            <div className="text-blue-500 text-3xl bg-blue-50 p-3 rounded-full mb-2">
              <FaCompass />
            </div>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Latitude
            </span>
            <span className="text-xl font-bold text-gray-700 mt-1">
              {weather?.latitude ?? placesApi?.[0]?.lat}°
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}

export default page;

// async function page() {
//   const mumbaiPlaces = [
//     "Gateway of India, Mumbai",
//     "Marine Drive, Mumbai",
//     "Juhu Beach, Mumbai",
//     "Haji Ali, Mumbai",
//     "Siddhivinayak Temple, Mumbai",
//     "Bandra, Mumbai",
//     "Andheri, Mumbai",
//     "Powai, Mumbai",
//     "Colaba, Mumbai",
//     "Worli, Mumbai",
//   ];

//   for (const places of mumbaiPlaces) {
//     const response = await fetch(
//       `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(places)}&format=jsonv2&countrycodes=in&layer=poi&limit=20`,
//       {
//         headers: {
//           "User-Agent": "MumbaiExplorer/1.0",
//         },
//         next: {
//           revalidate: 60,
//         },
//       },
//     );

//     if (!response.ok) {
//       throw new Error(`Nominatim API error: ${response.status}`);
//     }
//   }
//   const placesApi = await response.json();

//   console.log("placesApi =", placesApi);

//   return (
//     <div>
//       {placesApi.map((item) => {
//         return (
//           <div key={item.place_id}>
//             <h2>{item.display_name}</h2>
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// export default page;

// async function page() {
//   const mumbaiPlaces = [
//     "Gateway of India, Mumbai",
//     "Marine Drive, Mumbai",
//     "Juhu Beach, Mumbai",
//     "Haji Ali, Mumbai",
//     "Siddhivinayak Temple, Mumbai",
//     "Bandra, Mumbai",
//     "Andheri, Mumbai",
//     "Powai, Mumbai",
//     "Colaba, Mumbai",
//     "Worli, Mumbai",
//   ];

//   const placesApi = [];

//   for (const places of mumbaiPlaces) {
//     const response = await fetch(
//       `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
//         places,
//       )}&format=jsonv2&countrycodes=in&limit=1`,
//       {
//         headers: {
//           "User-Agent": "MumbaiExplorer/1.0",
//         },
//         next: {
//           revalidate: 60,
//         },
//       },
//     );

//     if (!response.ok) {
//       throw new Error(`Nominatim API error: ${response.status}`);
//     }

//     const data = await response.json();

//     if (data.length > 0) {
//       placesApi.push(data[0]);
//     }
//   }

//   console.log("placesApi =", placesApi);

//   return (
//     <div>
//       {placesApi.map((item) => {
//         return (
//           <div key={item.place_id}>
//             <h2>{item.display_name}</h2>
//             <p>Latitude: {item.lat}</p>
//             <p>Longitude: {item.lon}</p>
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// export default page;
