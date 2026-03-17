import { motion } from "framer-motion";
import {
  AlertTriangle,
  BookHeart,
  CalendarClock,
  CircleCheckBig,
  Clock3,
  MapPin,
  Search,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import SOSButton from "../../components/SOSButton";
import StatsCard from "../../components/StatsCard";
import { formatCurrency } from "../../data/mockData";
import { setSelected } from "../../store/helperSlice";
import { addToast, triggerSOS } from "../../store/uiSlice";

const quickActions = [
  { label: "Book Service", path: "/elder/book-service", icon: BookHeart, tone: "bg-primary/10 text-primary" },
  { label: "Find Helper", path: "/elder/find-helpers", icon: Search, tone: "bg-secondary/10 text-secondary" },
  { label: "My Bookings", path: "/elder/bookings", icon: CalendarClock, tone: "bg-amber-100 text-amber-700" },
  { label: "SOS", path: "/elder/sos", icon: AlertTriangle, tone: "bg-rose-100 text-rose-700" },
];

function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const bookings = useSelector((state) => state.bookings.list);
  const helpers = useSelector((state) => state.helpers.list);

  const elderBookings = bookings
    .filter((booking) => booking.elderName === user?.name)
    .sort((left, right) => new Date(right.date) - new Date(left.date));

  const nearbyHelpers = [...helpers].sort((left, right) => left.distance - right.distance).slice(0, 3);
  const totalBookings = elderBookings.length;
  const upcomingBookings = elderBookings.filter((booking) =>
    ["pending", "accepted"].includes(booking.status),
  ).length;
  const completedBookings = elderBookings.filter((booking) => booking.status === "completed").length;

  const handleSOS = () => {
    dispatch(triggerSOS());
    dispatch(
      addToast({
        type: "sos",
        title: "Emergency alert sent",
        message: "Nearby helpers and saved contacts have been notified.",
      }),
    );
    navigate("/elder/sos");
  };

  return (
    <div className="space-y-8">
      <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="panel overflow-hidden">
        <div className="grid gap-6 p-6 lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Welcome back</p>
            <h1 className="mt-3 text-4xl font-bold">{user?.name}, your support network is ready.</h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-stone-600">
              Book trusted help, check upcoming support, and reach emergency assistance quickly from
              one calm dashboard.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon;

                return (
                  <motion.button
                    key={action.label}
                    type="button"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06 }}
                    onClick={() => (action.label === "SOS" ? handleSOS() : navigate(action.path))}
                    className="panel-muted flex items-center gap-4 p-4 text-left transition hover:-translate-y-1"
                  >
                    <span className={`rounded-2xl p-3 ${action.tone}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-semibold">{action.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[32px] bg-rose-50 p-6 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-rose-600">Emergency</p>
            <div className="mt-6">
              <SOSButton onClick={handleSOS} />
            </div>
            <p className="mt-6 text-sm leading-7 text-stone-600">
              Tap once to notify your emergency contacts and the nearest available helper.
            </p>
          </div>
        </div>
      </motion.section>

      <section className="grid gap-5 md:grid-cols-3">
        <StatsCard icon={CalendarClock} label="Total bookings" value={totalBookings} accent="primary" />
        <StatsCard icon={Clock3} label="Upcoming" value={upcomingBookings} accent="secondary" />
        <StatsCard icon={CircleCheckBig} label="Completed" value={completedBookings} accent="success" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="panel p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Recent bookings</p>
              <h2 className="mt-2 text-2xl font-bold">Your latest support requests</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate("/elder/bookings")}
              className="rounded-full bg-stone-100 px-4 py-2 text-sm font-semibold text-stone-700"
            >
              View all
            </button>
          </div>
          <div className="mt-6 space-y-4">
            {elderBookings.slice(0, 3).map((booking) => (
              <div key={booking.id} className="rounded-3xl bg-stone-50 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold">{booking.title}</p>
                    <p className="mt-1 text-sm text-stone-500">
                      {booking.serviceType} • {booking.date} • {booking.time}
                    </p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-2 text-sm font-semibold text-primary">
                    {formatCurrency(booking.amount)}
                  </span>
                </div>
              </div>
            ))}
            {elderBookings.length === 0 ? (
              <div className="rounded-3xl bg-stone-50 p-6 text-sm text-stone-500">
                No bookings yet. Start with a simple service request.
              </div>
            ) : null}
          </div>
        </div>

        <div className="panel p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">Nearby helpers</p>
              <h2 className="mt-2 text-2xl font-bold">Trusted people close to home</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate("/elder/find-helpers")}
              className="rounded-full bg-stone-100 px-4 py-2 text-sm font-semibold text-stone-700"
            >
              Browse
            </button>
          </div>
          <div className="mt-6 space-y-4">
            {nearbyHelpers.map((helper, index) => (
              <motion.button
                key={helper.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
                onClick={() => {
                  dispatch(setSelected(helper.id));
                  navigate("/helper-profile");
                }}
                className="w-full rounded-3xl bg-stone-50 p-4 text-left transition hover:-translate-y-1"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-secondary/10 text-2xl">
                      {helper.avatar}
                    </div>
                    <div>
                      <p className="text-lg font-bold">{helper.name}</p>
                      <p className="text-sm text-stone-500">{helper.services.slice(0, 2).join(" • ")}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-primary/10 px-3 py-2 text-sm font-semibold text-primary">
                    {helper.distance} km
                  </span>
                </div>
                <p className="mt-3 inline-flex items-center gap-2 text-sm text-stone-500">
                  <MapPin className="h-4 w-4" />
                  {helper.location}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
