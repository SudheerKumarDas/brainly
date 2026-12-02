import { useState } from "react";
import Navbar from "../components/Navbar";

function Dashboard() {
  const [activeSource, setActiveSource] = useState("Sources");

  const sources = [
    "Twitter",
    "Youtube",
    "Google",
    "Amazon",
  ];

  return (
    <div className="min-h-screen bg-[#111111] text-gray-200">

      <Navbar />

      {/* Main Layout */}
      <div className="max-w-screen mx-auto grid 
        grid-cols-[296px_1fr] min-h-screen">

        {/* Sidebar */}
        <aside className="border-r-2 border-gray-300 p-6">

          <nav className="flex flex-col gap-4">

            <div className="text-3xl">Sources</div>

            {sources.map((source) => (
              <button
                key={source}
                onClick={() => setActiveSource(source)}
                className={`text-xl text-left px-5 py-3
                  rounded-xl transition-colors
                  ${
                    activeSource === source
                      ? "border-2 border-gray-300"
                      : "border-2 border-transparent hover:border-gray-500"
                  }`}
              >
                {source}
              </button>
            ))}

          </nav>

        </aside>

        {/* Main Content */}
        <main className="p-8">

          <h2 className="text-2xl">
            {activeSource}
          </h2>

        </main>

      </div>

    </div>
  );
}

export default Dashboard;
