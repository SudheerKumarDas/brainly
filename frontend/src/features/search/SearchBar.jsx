
function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="w-full max-w-xl">

      <input
        type="text"
        placeholder="Search your memories..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="
          w-full
          px-5 py-3
          rounded-xl
          bg-[#1c1c1c]
          border border-gray-700
          text-lg text-white
          placeholder:text-gray-500
          outline-none
          focus:border-gray-400
          transition
        "
      />

    </div>
  );
}

export default SearchBar;
