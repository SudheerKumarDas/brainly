import { useState } from "react";

import DashboardLayout from "../components/DashboardLayout.jsx";

import SearchBar from "../features/search/SearchBar.jsx";
import FilterBar from "../features/memories/FilterBar.jsx";
import MemoryGrid from "../features/memories/MemoryGrid.jsx";

import { createMemory } from "../features/memories/memoryService.js";

import AddMemoryModal from "../features/memories/AddMemoryModal.jsx";

function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSource, setActiveSource] = useState("All Sources");
  const [activeFilter, setActiveFilter] = useState("All");

  const [isMemoryModalOpen, setIsMemoryModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCreateMemory = async (memoryData) => {
    try {
      setLoading(true);
      setError("");

      const response = await createMemory(memoryData);

      console.log("Memory created successfully:", response);

      setIsMemoryModalOpen(false);

    } catch (error) {
      console.error("Failed to create memory:", error);

      setError(
        error.response?.data?.message ||
        "Something went wrong while creating memory."
      );

    } finally {
      setLoading(false);
    }
  };
  // Temporary dummy data
  const [memories] = useState([
    {
      _id: "1",
      title: "React Documentation",
      description: "Official React documentation. Useful resource for learning React hooks, components, and state management.",
      memoryType: "social",
      source: "Twitter",
      tags: ["react", "javascript"],
      isFavorite: true,
      date: "Dec 11, 2026",
    },
    {
      _id: "2",
      title: "Next.js Complete Course",
      description: "A comprehensive video tutorial covering Next.js App Router, layouts, routing, and server components.",
      memoryType: "video",
      source: "Youtube",
      tags: ["nextjs", "webdev"],
      isFavorite: false,
      date: "Dec 10, 2026",
    },
    {
      _id: "3",
      title: "System Design Notes",
      description: "Important notes about scalability, load balancing, caching, databases, and distributed systems.",
      memoryType: "note",
      source: "Google",
      tags: ["system-design", "backend"],
      isFavorite: true,
      date: "Dec 09, 2026",
    },
    {
      _id: "4",
      title: "MongoDB Documentation",
      description: "Documentation for MongoDB queries, aggregation pipelines, indexing, and schema design.",
      memoryType: "social",
      source: "Twitter",
      tags: ["mongodb", "database"],
      isFavorite: false,
      date: "Dec 08, 2026",
    },
    {
      _id: "5",
      title: "JavaScript Mastery",
      description: "A useful collection of JavaScript concepts and examples for improving programming skills.",
      memoryType: "document",
      source: "Google",
      tags: ["javascript", "programming"],
      isFavorite: false,
      date: "Dec 07, 2026",
    },
    {
      _id: "6",
      title: "Laptop Accessories",
      description: "Useful accessories and products to check out later.",
      memoryType: "note",
      source: "Amazon",
      tags: ["gadgets", "shopping"],
      isFavorite: true,
      date: "Dec 06, 2026",
    },
  ]);

  const filteredMemories = memories.filter((memory) => {

    // search by title,description,tags
    const query = searchQuery.toLowerCase();

    const matchesSearch =
      memory.title.toLowerCase().includes(query) ||
      memory.description.toLowerCase().includes(query) ||
      memory.tags.some((tag) =>
        tag.toLowerCase().includes(query)
      )

    // filter by source
    const matchesSource =
      activeSource === "All Sources" ||
      memory.source.toLowerCase() === activeSource.toLowerCase();

    // filter by memory type
    const matchesType =
      activeFilter === "All" ||
      memory.memoryType === activeFilter.toLowerCase();

    return matchesSearch && matchesSource && matchesType;
  })

  return (
    <DashboardLayout
      activeSource={activeSource}
      onSourceChange={setActiveSource}
      onAddMemory={() => setIsMemoryModalOpen(true)}
    >
      <div className="flex flex-col gap-8">

        {/* Dashboard Header */}
        <div>
          <h2 className="text-4xl font-semibold">
            My Memories
          </h2>

          <p className="text-gray-400 text-lg mt-2">
            All your important memories in one place.
          </p>
        </div>

        {/* Search */}
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* Filters */}
        <FilterBar
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
        />

        {/* Memory Count */}
        <div>
          <p className="text-gray-400 text-lg">
            {filteredMemories.length} memories found
          </p>
        </div>

        {/* Memory Grid */}
        <MemoryGrid memories={filteredMemories} />
      </div>

      <AddMemoryModal
        isOpen={isMemoryModalOpen}
        onClose={() => {
          setIsMemoryModalOpen(false);
          setError("");
        }}
        onSubmit={handleCreateMemory}
        loading={false}
        error={error}
      />

    </DashboardLayout>
  );
}

export default Dashboard;

