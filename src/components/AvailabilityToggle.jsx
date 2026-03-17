import { motion } from "framer-motion";

function AvailabilityToggle({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`flex w-full items-center justify-between rounded-full px-4 py-3 text-sm font-semibold transition sm:w-[220px] ${
        checked ? "bg-emerald-100 text-emerald-800" : "bg-stone-200 text-stone-700"
      }`}
    >
      <span className="flex items-center gap-2">
        <span
          className={`h-2.5 w-2.5 rounded-full ${checked ? "bg-emerald-500" : "bg-stone-400"}`}
        />
        {checked ? "Online and available" : "Offline for requests"}
      </span>
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={`relative flex h-8 w-14 items-center rounded-full px-1 ${
          checked ? "bg-emerald-500" : "bg-stone-400"
        }`}
      >
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className={`h-6 w-6 rounded-full bg-white shadow ${checked ? "ml-auto" : "ml-0"}`}
        />
      </motion.span>
    </button>
  );
}

export default AvailabilityToggle;
