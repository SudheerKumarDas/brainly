
function MemoryCard({ memory, onDelete }) {
  return (
    <div
      className="
        group
        bg-[#1c1c1c]
        border border-gray-800
        rounded-2xl
        p-5
        hover:border-gray-500
        transition
        flex flex-col
        gap-4
      "
    >

      {/* Card Header */}
      <div className="flex items-center justify-between">

        <span className="text-gray-400 text-base uppercase">
          {memory.memoryType}
        </span>

        <button className="text-xl text-gray-400 hover:text-red-400">
          {memory.isFavorite ? "♥" : "♡"}
        </button>

      </div>

      {/* Memory Content */}
      <div className="flex-1">

        <h3 className="text-2xl font-semibold mb-2">
          {memory.title}
        </h3>

        <p className="text-gray-400 text-lg line-clamp-3">
          {memory.description}
        </p>

      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">

        {memory.tags?.map((tag) => (
          <span
            key={tag}
            className="
              text-sm
              px-3 py-1
              rounded-full
              bg-gray-800
              text-gray-300
            "
          >
            #{tag}
          </span>
        ))}

      </div>

      {/* Card Footer */}
      <div className="
        flex items-center justify-between
        border-t border-gray-800
        pt-3
      ">

        <span className="text-gray-500 text-base">
          {memory.source}
        </span>

        <button
          onClick={()=> onDelete(memory._id)}
          className="
            text-gray-400
            hover:text-red-400
            transition-colors
            cursor-pointer 
          "
          title="Delete memory"
        >
          Delete
        </button>
        
        <span className="text-gray-500 text-base">
          {memory.date}
        </span>

      </div>

    </div>
  );
}

export default MemoryCard;
