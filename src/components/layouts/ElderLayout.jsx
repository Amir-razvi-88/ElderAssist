import {
  AlertTriangle,
  BookHeart,
  CalendarClock,
  Home,
  Search,
  UserRound,
} from "lucide-react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../Sidebar";
import TopBar from "../TopBar";

const links = [
  { label: "Dashboard", path: "/elder/dashboard", icon: Home },
  { label: "Book Service", path: "/elder/book-service", icon: BookHeart },
  { label: "Find Helpers", path: "/elder/find-helpers", icon: Search },
  { label: "My Bookings", path: "/elder/bookings", icon: CalendarClock },
  { label: "SOS", path: "/elder/sos", icon: AlertTriangle },
  { label: "Profile", path: "/elder/profile", icon: UserRound },
];

const titles = {
  "/elder/dashboard": "Elder Dashboard",
  "/elder/book-service": "Book a Service",
  "/elder/find-helpers": "Find Helpers",
  "/elder/bookings": "My Bookings",
  "/elder/sos": "SOS & Emergency",
  "/elder/profile": "My Profile",
};

function ElderLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen">
      <Sidebar links={links} roleLabel="Elder Portal" variant="elder" />
      <div className="lg:pl-72">
        <TopBar
          title={titles[location.pathname] ?? "ElderAssist"}
          subtitle="Support designed for comfort and clarity"
          profilePath="/elder/profile"
        />
        <main className="section-shell pb-10 pt-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default ElderLayout;
