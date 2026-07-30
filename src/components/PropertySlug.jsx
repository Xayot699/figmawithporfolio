import brightwoods from "../assets/brightwoods.jpg";
import host from "../assets/host.jpg";
import map from "../assets/map.png";
import messigue from "../assets/messigue.jpg";
import loft from "../assets/urban.jpg";
import forestville from "../assets/forestville.jpg";

import PropertyCard from "./PropertyCard";

export default function PropertySlug() {
  const similar = [
    { title: "Mississauga Airstream", location: "Mississauga, Ontario, Canada", rating: 4.8, price: 502, image: airstream },
    { title: "Urban Loft", location: "Mississauga, Ontario, Canada", rating: 4.5, price: 499, image: loft },
    { title: "Forestville Cottages", location: "Simcoe, Ontario, Canada", rating: 5.0, price: 600, image: forestville },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <img src={brightwoods} alt="Brightwoods Cabin" className="rounded-lg w-full object-cover" />
        <div>
          <h2 className="text-3xl font-bold mb-2">Brightwoods Cabin</h2>
          <p className="text-gray-600 mb-2">Bridlepath, Ontario, Canada</p>
          <p className="text-yellow-500 font-semibold mb-2">5.0 ★ 200 Reviews</p>
          <p className="text-gray-700 mb-4">
            Welcome to our cozy cabin retreat nestled in the heart of Bridlepath, Ontario! Surrounded by lush landscapes and tranquil trails, this charming getaway offers the perfect blend of rustic elegance and modern comfort.
          </p>
          <p className="text-2xl font-bold mb-2">$658 <span className="text-gray-500 text-base">/night</span></p>
          <button className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600">Book this home</button>

          <div className="flex items-center mt-6 space-x-3">
            <img src={host} alt="Host" className="h-12 w-12 rounded-full" />
            <div>
              <p className="font-semibold">Michelle Ward</p>
              <p className="text-sm text-gray-500">Joined in May 2021</p>
              <span className="text-green-600 text-xs font-semibold">Superhost</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h3 className="text-xl font-semibold mb-3">About this home</h3>
        <p className="text-gray-700 mb-2">
          Welcome to Brightwoods Cabin, your idyllic retreat nestled in the heart of Bridlepath, Ontario! Our cozy cabin, surrounded by the tranquility of nature’s embrace, is designed to provide the ultimate relaxing getaway.
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Living Space:</strong> This charming cabin boasts a spacious living area adorned with rustic décor and modern amenities. Enjoy the warmth of the wood-burning fireplace, relax on the plush sofas, and make yourself at home with our entertainment center featuring a flat-screen TV, WiFi, and more.
        </p>
        <p className="text-gray-700">
          <strong>Bedrooms:</strong> With 3 beautifully appointed bedrooms, our cabin comfortably accommodates up to 7 guests.
        </p>
      </div>

      <div className="mt-10">
        <h3 className="text-xl font-semibold mb-3">Amenities</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-gray-700">
          <span>🏞 Lakeside</span>
          <span>📶 WiFi</span>
          <span>🔥 Hot water</span>
          <span>🚗 Free parking</span>
          <span>☕ Coffee Maker</span>
          <span>🧴 Shampoo</span>
          <span>🧯 Fire Extinguisher</span>
          <span>🔒 Security cameras</span>
        </div>
      </div>

      <div className="mt-10">
        <h3 className="text-xl font-semibold mb-3">Where you'll be</h3>
        <img src={map} alt="Map" className="rounded-lg w-full" />
        <p className="text-gray-600 mt-2">🌤 20°C • Broken clouds</p>
      </div>

      <div className="mt-12">
        <h3 className="text-xl font-semibold mb-4">Similar stays</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {similar.map((p, i) => <PropertyCard key={i} {...p} />)}
        </div>
      </div>
    </div>
  );
}
