import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  Cross,
  HeartHandshake,
  IndianRupee,
  Laptop,
  MapPin,
  Package,
  Pill,
  ShoppingCart,
  UserRound,
} from "lucide-react";
import { formatCurrency, getServiceByLabel } from "../data/mockData";
import StatusBadge from "./StatusBadge";

const iconMap = {
  Pill,
  Cross,
  ShoppingCart,
  Briefcase: Package,
  HeartHandshake,
  Laptop,
};

const actionStyles = {
  primary: "bg-primary text-white hover:bg-primary/90",
  secondary: "bg-secondary text-white hover:bg-secondary/90",
  danger: "bg-danger text-white hover:bg-danger/90",
  ghost: "bg-stone-100 text-stone-700 hover:bg-stone-200",
};

function BookingCard({ booking, audience = "elder", actions = [], index = 0 }) {
  const service = getServiceByLabel(booking.serviceType);
  const Icon = iconMap[service.icon] ?? Package;
  const counterpart =
    audience === "youth"
      ? `Elder: ${booking.elderName}`
      : `Helper: ${booking.helperName || "Awaiting match"}`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ delay: index * 0.06 }}
      className="panel p-5"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Icon className="h-6 w-6" />
          </div>
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-lg font-bold">{booking.title}</h3>
              <StatusBadge status={booking.status} />
            </div>
            <p className="text-sm font-medium text-stone-500">{booking.serviceType}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-stone-500">
              <span className="flex items-center gap-2">
                <UserRound className="h-4 w-4" />
                {counterpart}
              </span>
              <span className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4" />
                {booking.date}
              </span>
              <span className="flex items-center gap-2">
                <Clock3 className="h-4 w-4" />
                {booking.time}
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {booking.location}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start gap-2 rounded-2xl bg-stone-50 px-4 py-3 lg:items-end">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">
            Amount
          </span>
          <span className="flex items-center gap-1 text-2xl font-bold">
            <IndianRupee className="h-5 w-5" />
            {formatCurrency(booking.amount).replace("₹", "")}
          </span>
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-stone-600">{booking.notes}</p>

      {actions.length > 0 ? (
        <div className="mt-5 flex flex-wrap gap-3">
          {actions.map((action) => (
            <button
              key={action.label}
              type="button"
              onClick={action.onClick}
              className={`touch-target rounded-full px-5 py-3 text-sm font-semibold transition ${
                actionStyles[action.variant] ?? actionStyles.primary
              }`}
            >
              {action.label}
            </button>
          ))}
        </div>
      ) : null}
    </motion.article>
  );
}

export default BookingCard;
