import { animate, motion } from "framer-motion";
import { useEffect, useState } from "react";

const accentClasses = {
  primary: "bg-primary/10 text-primary",
  secondary: "bg-secondary/10 text-secondary",
  admin: "bg-admin/10 text-admin",
  success: "bg-emerald-100 text-emerald-700",
};

function StatsCard({ icon: Icon, label, value, accent = "primary", formatter }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, Number(value), {
      duration: 1.1,
      onUpdate(latest) {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="panel p-5"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-stone-500">{label}</p>
          <h3 className="mt-3 text-3xl font-bold">
            {formatter ? formatter(displayValue) : displayValue.toLocaleString("en-IN")}
          </h3>
        </div>
        <div className={`rounded-2xl p-3 ${accentClasses[accent] ?? accentClasses.primary}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </motion.div>
  );
}

export default StatsCard;
