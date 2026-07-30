export default function PropertyCard({ image, title, location, rating, price }) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-3">
      <img src={image} alt={title} className="rounded-md h-48 w-full object-cover" />
      <div className="mt-3">
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-gray-500 text-sm">{location}</p>
        <div className="flex justify-between items-center mt-2">
          <span className="text-yellow-500 font-medium">{rating} ★</span>
          <span className="text-gray-800 font-bold">${price}/night</span>
        </div>
      </div>
    </div>
  );
}
