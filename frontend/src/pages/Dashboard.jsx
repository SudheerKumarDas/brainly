import { useState, useEffect } from "react";

import DashboardLayout from "../components/DashboardLayout.jsx";

import SearchBar from "../features/search/SearchBar.jsx";
import FilterBar from "../features/memories/FilterBar.jsx";
import MemoryGrid from "../features/memories/MemoryGrid.jsx";

import {
  createMemory,
  getAllMemories,
  deleteMemory
} from "../features/memories/memoryService.js";

import AddMemoryModal from "../features/memories/AddMemoryModal.jsx";

function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSource, setActiveSource] = useState("All Sources");
  const [activeFilter, setActiveFilter] = useState("All");

  const [isMemoryModalOpen, setIsMemoryModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [memories, setMemories] = useState([]);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");

  const handleCreateMemory = async (memoryData) => {
    try {
      setLoading(true);
      setError("");

      const response = await createMemory(memoryData);

      console.log("Memory created successfully:", response);

      await fetchMemories();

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

  const fetchMemories = async () => {
    try {
      setFetchLoading(true);
      setFetchError("");

      const response = await getAllMemories();

      console.log("Memories API Response:", response);

      setMemories(response.data || []);

    } catch (error) {
      console.error("Failed to fetch memories:", error);

      setFetchError(
        error.response?.data?.message ||
        "Failed to load memories."
      );

    } finally {
      setFetchLoading(false);
    }
  };

  const handleDeleteMemory = async (id) => {
    try {
      await deleteMemory(id);

      // removing deleted memory from frontend state
      setMemories((prevMemories)=>
        prevMemories.filter((memory) => memory._id !== id)
      );
    } catch (error) {
      console.error("Failed to delete memory: ",error);

      setError(
        error.response?.data?.message || "Failed to delete memory."
      );
    }
  }

  useEffect(() => {
    fetchMemories();
  }, []);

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
        {fetchLoading ? (
          <div className="text-center py-16 text-gray-400">
            Loading your memories...
          </div>
        ) : fetchError ? (
          <div className="text-center py-16 text-red-400">
            {fetchError}
          </div>
        ) : filteredMemories.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            No memories found.
          </div>
        ) : (
          <MemoryGrid 
            memories={filteredMemories}
            onDelete={handleDeleteMemory} 
          />
        )}
      </div>

      <AddMemoryModal
        isOpen={isMemoryModalOpen}
        onClose={() => {
          setIsMemoryModalOpen(false);
          setError("");
        }}
        onSubmit={handleCreateMemory}
        loading={loading}
        error={error}
      />

    </DashboardLayout>
  );
}

export default Dashboard;

