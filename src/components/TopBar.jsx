import { Bell, ChevronDown, LogOut, Menu, UserRound } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToast, toggleSidebar } from "../store/uiSlice";
import { logout } from "../store/authSlice";

function TopBar({ title, subtitle, profilePath, profileLabel = "Profile" }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(
      addToast({
        type: "success",
        title: "Signed out",
        message: "You have been logged out of ElderAssist.",
      }),
    );
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-20 border-b border-white/60 bg-background/85 backdrop-blur-xl">
      <div className="section-shell flex items-center justify-between gap-4 py-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => dispatch(toggleSidebar())}
            className="touch-target rounded-2xl bg-white p-3 text-stone-700 shadow-soft lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <p className="text-sm font-medium text-stone-500">{subtitle}</p>
            <h2 className="text-2xl font-bold">{title}</h2>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="touch-target relative rounded-2xl bg-white p-3 text-stone-700 shadow-soft transition hover:-translate-y-0.5"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-primary" />
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((current) => !current)}
              className="flex items-center gap-3 rounded-2xl bg-white px-3 py-2 shadow-soft"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-2xl">
                {user?.avatar ?? "🙂"}
              </span>
              <div className="hidden text-left sm:block">
                <p className="text-sm font-semibold">{user?.name ?? "Guest"}</p>
                <p className="text-xs text-stone-500">{user?.email ?? "Not signed in"}</p>
              </div>
              <ChevronDown className="h-4 w-4 text-stone-500" />
            </button>

            {menuOpen ? (
              <div className="absolute right-0 mt-3 w-56 rounded-3xl border border-stone-200 bg-white p-2 shadow-soft">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    navigate(profilePath);
                  }}
                  className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold text-stone-700 transition hover:bg-stone-100"
                >
                  <UserRound className="h-4 w-4" />
                  {profileLabel}
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}

export default TopBar;
