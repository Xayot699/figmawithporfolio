export default function SearchBar() {
  return (
    <div className="flex justify-center mt-8 px-4">
      <div className="bg-white shadow-lg rounded-lg flex flex-col sm:flex-row items-center sm:space-x-4 p-4 w-full sm:w-3/4">
        <input type="text" placeholder="Accommodation" className="border p-2 rounded w-full sm:w-1/4 mb-2 sm:mb-0" />
        <input type="date" className="border p-2 rounded w-full sm:w-1/4 mb-2 sm:mb-0" />
        <input type="date" className="border p-2 rounded w-full sm:w-1/4 mb-2 sm:mb-0" />
        <input type="number" placeholder="Guest" className="border p-2 rounded w-full sm:w-1/4 mb-2 sm:mb-0" />
        <button className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 w-full sm:w-auto">
          Search
        </button>
      </div>
    </div>
  );
}
