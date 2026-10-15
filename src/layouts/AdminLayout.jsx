import React from "react";
import "../App.css"
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

function AdminLayout() {
  return (
    <div className="min-h-screen bg-gray-200">
      <Sidebar className="hidden lg:block" />
      <div className="w-full min-h-screen lg:ml-62.5 lg:w-[calc(100%-250px)]">
        <Navbar />
        <main className="w-full p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;