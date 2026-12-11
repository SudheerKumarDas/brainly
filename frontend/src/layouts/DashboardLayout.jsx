
import Navbar from "../components/common/Navbar.jsx";
import Sidebar from "../components/common/Sidebar.jsx";
import FloatingActionButton from "../components/common/FloatingActionButton.jsx";

function DashboardLayout({ children, activeSource, onSourceChange }) {
  return (
    <div className="min-h-screen bg-[#111111] text-gray-200">

      <Navbar />

      <div className="grid grid-cols-[296px_1fr] min-h-[calc(100vh-5rem)]">

        <Sidebar activeSource={activeSource} onSourceChange={onSourceChange} />

        <main className="p-8">
          {children}
        </main>

      </div>

      <FloatingActionButton
        onClick={() => console.log("Add memory clicked")}
      />

    </div>
  );
}

export default DashboardLayout;
