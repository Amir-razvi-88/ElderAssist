import { motion } from "framer-motion";
import { ShieldAlert } from "lucide-react";

function SOSButton({ onClick, compact = false, className = "" }) {
  const sizeClasses = compact ? "h-16 w-16 text-base" : "h-40 w-40 text-3xl";
  const iconSize = compact ? "h-6 w-6" : "h-12 w-12";

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <span className="ripple-ring" />
      <span className="ripple-ring" />
      <span className="ripple-ring" />
      <motion.button
        type="button"
        onClick={onClick}
        whileTap={{ scale: 0.96 }}
        className={`relative z-10 flex ${sizeClasses} items-center justify-center rounded-full bg-danger font-display font-bold tracking-wide text-white shadow-[0_22px_50px_-22px_rgba(220,38,38,0.8)]`}
      >
        <span className="flex flex-col items-center gap-2">
          <ShieldAlert className={iconSize} />
          <span>SOS</span>
        </span>
      </motion.button>
    </div>
  );
}

export default SOSButton;
