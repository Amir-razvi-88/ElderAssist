import { BriefcaseBusiness, ClipboardList, Home, UserRound } from "lucide-react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../Sidebar";
import TopBar from "../TopBar";

const links = [
  { label: "Dashboard", path: "/youth/dashboard", icon: Home },
  { label: "Available Requests", path: "/youth/requests", icon: ClipboardList },
  { label: "My Jobs", path: "/youth/jobs", icon: BriefcaseBusiness },
  { label: "Profile", path: "/youth/profile", icon: UserRound },
];

const titles = {
  "/youth/dashboard": "Youth Dashboard",
  "/youth/requests": "Available Requests",
  "/youth/jobs": "My Jobs",
  "/youth/profile": "My Profile",
};

function YouthLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen">
      <Sidebar links={links} roleLabel="Helper Portal" variant="youth" />
      <div className="lg:pl-72">
        <TopBar
          title={titles[location.pathname] ?? "ElderAssist"}
          subtitle="Stay responsive, local, and trusted"
          profilePath="/youth/profile"
        />
        <main className="section-shell pb-10 pt-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default YouthLayout;
