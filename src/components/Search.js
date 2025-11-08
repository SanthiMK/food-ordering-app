const Search = () => (
  <div className="flex justify-center my-5 items-center">
    <input
      type="text"
      className="w-96 py-2.5 px-4 rounded-lg border border-gray-300 transition-colors duration-300 focus:outline-none focus:border-green-300 m-0"
      placeholder="Search restaurants..."
    />
    <button className="py-2.5 px-5 bg-green-300 text-black rounded-lg border-none cursor-pointer ml-2.5 transition-colors duration-300 font-bold hover:bg-green-400">
      Search
    </button>
  </div>
);

export default Search;
