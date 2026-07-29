import { Outlet } from "@tanstack/react-router";
import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="h-screen bg-background overscroll-none transition-colors duration-300 flex flex-col">
      <Header
        onMenuClick={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
      />
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      {/* Main Content */}
      <main className="md:ml-64 transition-all duration-300 flex-1 overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
}
