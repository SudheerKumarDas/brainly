
const filters = [
  "All",
  "Note",
  "Social",
  "Video",
  "Audio",
  "Document",
];

function FilterBar({ activeFilter, setActiveFilter }) {
  return (
    <div className="flex flex-wrap gap-3">

      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => setActiveFilter(filter)}
          className={`
            px-5 py-2
            rounded-full
            border
            text-lg
            transition-colors
            ${
              activeFilter === filter
                ? "bg-gray-200 text-black border-gray-200"
                : "border-gray-700 text-gray-300 hover:border-gray-400"
            }
          `}
        >
          {filter}
        </button>
      ))}

    </div>
  );
}

export default FilterBar;
