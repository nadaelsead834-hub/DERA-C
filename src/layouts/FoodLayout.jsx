import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import FoodSidebar from "../components/FoodSidebar";

export default function FoodLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 flex flex-col md:flex-row gap-6">
        <FoodSidebar />
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}