import { Activity, Home, Users } from "lucide-react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../Sidebar";
import TopBar from "../TopBar";

const links = [
  { label: "Dashboard", path: "/admin/dashboard", icon: Home },
  { label: "Manage Users", path: "/admin/users", icon: Users },
];

const titles = {
  "/admin/dashboard": "Admin Dashboard",
  "/admin/users": "Manage Users",
};

function AdminLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen">
      <Sidebar links={links} roleLabel="Admin Panel" variant="admin" />
      <div className="lg:pl-72">
        <TopBar
          title={titles[location.pathname] ?? "ElderAssist"}
          subtitle="Monitor growth, trust, and service quality"
          profilePath="/admin/users"
          profileLabel="Manage Users"
        />
        <main className="section-shell pb-10 pt-6">
          <div className="mb-6 rounded-3xl border border-stone-200 bg-white/70 p-4 text-sm text-stone-600 shadow-soft">
            <div className="flex items-center gap-2 font-semibold text-stone-800">
              <Activity className="h-4 w-4" />
              Platform health is stable
            </div>
            <p className="mt-1">Flagged issues remain low and booking volume is holding steady.</p>
          </div>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
