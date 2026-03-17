import { AnimatePresence, motion } from "framer-motion";
import { LifeBuoy, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { closeSidebar } from "../store/uiSlice";

const variantClasses = {
  elder:
    "bg-gradient-to-b from-primary via-[#dd8a50] to-[#b85d26] text-white shadow-[0_30px_60px_-30px_rgba(224,123,57,0.7)]",
  youth:
    "bg-gradient-to-b from-secondary via-[#5c63e8] to-[#4548af] text-white shadow-[0_30px_60px_-30px_rgba(99,102,241,0.7)]",
  admin:
    "bg-gradient-to-b from-stone-900 via-stone-800 to-stone-700 text-white shadow-[0_30px_60px_-30px_rgba(28,25,23,0.8)]",
};

function Sidebar({ links, variant = "elder", roleLabel }) {
  const dispatch = useDispatch();
  const sidebarOpen = useSelector((state) => state.ui.sidebarOpen);

  const content = (
    <div
      className={`flex h-full w-[290px] flex-col rounded-r-[32px] p-6 lg:w-full lg:rounded-r-none lg:rounded-tr-[32px] ${variantClasses[variant]}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            {roleLabel}
          </p>
          <h1 className="mt-3 text-3xl font-bold text-white">ElderAssist</h1>
          <p className="mt-2 text-sm text-white/80">Care, Closer to Home</p>
        </div>
        <button
          type="button"
          onClick={() => dispatch(closeSidebar())}
          className="rounded-full bg-white/10 p-2 text-white lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="mt-8 flex flex-1 flex-col gap-3">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => dispatch(closeSidebar())}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? "bg-white text-stone-900 shadow-soft"
                    : "bg-white/8 text-white/85 hover:bg-white/16"
                }`
              }
            >
              <Icon className="h-5 w-5" />
              {link.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="rounded-3xl border border-white/15 bg-white/10 p-4">
        <div className="flex items-start gap-3">
          <div className="rounded-2xl bg-white/15 p-3">
            <LifeBuoy className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold">Need a hand?</p>
            <p className="mt-2 text-sm text-white/80">
              Gentle, guided support keeps every step simple for families and helpers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 p-4 lg:block">{content}</aside>

      <AnimatePresence>
        {sidebarOpen ? (
          <motion.div
            className="fixed inset-0 z-40 bg-stone-950/45 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(closeSidebar())}
          >
            <motion.aside
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              className="h-full w-[290px]"
              onClick={(event) => event.stopPropagation()}
            >
              {content}
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export default Sidebar;
