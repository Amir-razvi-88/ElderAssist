import { motion } from "framer-motion";
import {
  Cross,
  HeartHandshake,
  Laptop,
  Package,
  Pill,
  ShoppingCart,
} from "lucide-react";
import { SERVICE_TYPES } from "../data/mockData";

const iconMap = {
  Pill,
  Cross,
  ShoppingCart,
  Briefcase: Package,
  HeartHandshake,
  Laptop,
};

function ServiceTypeGrid({ value, onSelect }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {SERVICE_TYPES.map((service, index) => {
        const Icon = iconMap[service.icon] ?? Package;
        const selected = value === service.label;

        return (
          <motion.button
            key={service.key}
            type="button"
            onClick={() => onSelect(service)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
            className={`panel p-5 text-left transition ${
              selected
                ? "border-primary bg-primary/8 shadow-lift"
                : "border-white/70 hover:-translate-y-1 hover:border-primary/30"
            }`}
          >
            <div className="mb-4 inline-flex rounded-2xl bg-primary/10 p-3 text-primary">
              <Icon className="h-6 w-6" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">{service.emoji}</span>
                <h3 className="text-lg font-semibold">{service.label}</h3>
              </div>
              <p className="text-sm leading-6 text-stone-600">{service.description}</p>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}

export default ServiceTypeGrid;
