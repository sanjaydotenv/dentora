import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-surface font-body text-primary">
      <Navbar />

      <main>
        <Outlet />
      </main>

      {/* Footer baad mein add karenge */}
    </div>
  );
};

export default MainLayout;
