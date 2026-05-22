import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const Dashboard = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="p-6 ml-64 flex-1">
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;
