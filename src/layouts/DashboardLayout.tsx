import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-dark text-gray-200">
      <Navbar />
      <main className="pt-16">
        <Outlet />
      </main>
    </div>
  );
}
