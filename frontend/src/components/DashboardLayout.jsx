
import Navbar from "../components/common/Navbar.jsx";
import Sidebar from "../components/common/Sidebar.jsx";
import FloatingActionButton from "../components/common/FloatingActionButton.jsx";

import { useState } from "react";
import AddMemoryModal from "../features/memories/components/AddMemoryModal.jsx";

function DashboardLayout({ children, activeSource, onSourceChange }) {
  const [isMemoryModalOpen, setIsMemoryModalOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#111111] text-gray-200">

      <Navbar />

      <div className="grid grid-cols-[296px_1fr] min-h-[calc(100vh-5rem)]">

        <Sidebar
          activeSource={activeSource}
          onSourceChange={onSourceChange}
        />

        <main className="p-8">
          {children}
        </main>

      </div>

      <FloatingActionButton
        onClick={() => setIsMemoryModalOpen(true)}
      />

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

    </div>
  );
}

export default DashboardLayout;
