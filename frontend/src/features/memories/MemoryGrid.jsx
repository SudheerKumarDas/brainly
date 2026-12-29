
import MemoryCard from "./MemoryCard.jsx";

function MemoryGrid({ memories, onDelete }) {

  if (memories.length === 0) {
    return (
      <div className="
        flex flex-col items-center justify-center
        py-20 text-center
      ">
        <h3 className="text-3xl text-gray-300">
          No memories found
        </h3>

        <p className="text-gray-500 text-lg mt-2">
          Try changing your search or filters.
        </p>
      </div>
    );
  }

  return (
    <div className="
      grid
      grid-cols-1
      md:grid-cols-2
      xl:grid-cols-3
      gap-5
    ">
      {memories.map((memory) => (
        <MemoryCard
          key={memory._id}
          memory={memory}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default MemoryGrid;
