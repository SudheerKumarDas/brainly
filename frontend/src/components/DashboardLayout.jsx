import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";
import FloatingActionButton from "../components/FloatingActionButton.jsx";

import { useState } from "react";

function DashboardLayout({ children, activeSource, onSourceChange, onAddMemory }) {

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
        onClick={() => onAddMemory()}
      />
    </div>
  );
}

export default DashboardLayout;
