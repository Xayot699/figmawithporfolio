import PropertyCard from "./PropertyCard";
import simcoe from "../assets/simcoe.jpg";
import wasaga from "../assets/wasaga.jpg";
import banff from "../assets/bannf.jpg";          
import creemore from "../assets/creemore.jpg";
import kawartha from "../assets/kawartha.jpg";
import revelstoke from "../assets/revelstoke.jpg";
import brightwoods1 from "../assets/brightwoods.jpg";
import brightwoods2 from "../assets/brightwoods2.jpg"; 

const properties = [
  { title: "Simcoe Lake Lodge", location: "Simcoe, Ontario, Canada", rating: 5.0, price: 395, image: simcoe },
  { title: "Wasaga Beach Home", location: "Georgina Bay, Ontario, Canada", rating: 5.0, price: 385, image: wasaga },
  { title: "Banff Hills", location: "Banff, Alberta, Canada", rating: 5.0, price: 385, image: banff },
  { title: "Creemore Canada", location: "Creemore, Alberta, Canada", rating: 5.0, price: 385, image: creemore },
  { title: "Kawartha Lakes", location: "Kawartha, Alberta, Canada", rating: 5.0, price: 385, image: kawartha },
  { title: "Revelstoke Cabin", location: "Revelstoke, Alberta, Canada", rating: 5.0, price: 385, image: revelstoke },
  { title: "Brightwoods Estate", location: "Brightwoods Estate", rating: 5.0, price: 385, image: brightwoods1 },
  { title: "Brightwoods Estate", location: "Brightwoods Estate", rating: 5.0, price: 385, image: brightwoods2 },
];

export default function PropertyGrid() {
  return (
    <div className="max-w-6xl mx-auto mt-12 px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {properties.map((p, i) => <PropertyCard key={i} {...p} />)}
      </div>

      <div className="flex justify-center mt-8">
        <button className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600">
          Show more
        </button>
      </div>
    </div>
  );
}
