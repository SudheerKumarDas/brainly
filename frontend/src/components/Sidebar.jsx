
import { useState } from "react";

const sources = [
    "All Sources",
    "Twitter",
    "Youtube",
    "Google",
    "Amazon",
  ];

function Sidebar({ activeSource, onSourceChange}) {
  return (
    <aside className="border-r border-gray-700 p-6 min-h-full">

      <nav className="flex flex-col gap-4">

        <h2 className="text-3xl mb-2">
          Sources
        </h2>

        {sources.map((source) => (
          <button
            key={source}
            onClick={() => onSourceChange(source)}
            className={`
              text-xl text-left px-5 py-3
              rounded-xl transition-colors
              ${
                activeSource === source
                  ? "border-2 border-gray-300"
                  : "border-2 border-transparent hover:border-gray-500"
              }
            `}
          >
            {source}
          </button>
        ))}

      </nav>

    </aside>
  );
}

export default Sidebar;
