import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  CalendarCheck2,
  Clock3,
  HandCoins,
  IndianRupee,
  Star,
} from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import AvailabilityToggle from "../../components/AvailabilityToggle";
import StatsCard from "../../components/StatsCard";
import { formatCurrency } from "../../data/mockData";
import { toggleAvailability } from "../../store/helperSlice";
import { updateBookingStatus } from "../../store/bookingSlice";
import { addToast } from "../../store/uiSlice";

function Dashboard() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const bookings = useSelector((state) => state.bookings.list);
  const currentHelper = useSelector((state) => state.helpers.selected);
  const isAvailable = useSelector((state) => state.helpers.isAvailable);
  const [actionId, setActionId] = useState(null);

  const pendingRequests = bookings.filter((booking) => booking.status === "pending");
  const ownJobs = bookings.filter((booking) => booking.helperName === user?.name);
  const activeBooking = ownJobs.find((booking) => booking.status === "accepted");
  const completedJobs = ownJobs.filter((booking) => booking.status === "completed");
  const averageRating =
    completedJobs.reduce((sum, booking) => sum + (booking.rating || 0), 0) /
      (completedJobs.filter((booking) => booking.rating).length || 1) || 0;
  const thisMonthEarnings = completedJobs
    .filter((booking) => booking.date.startsWith("2026-03"))
    .reduce((sum, booking) => sum + booking.amount, 0);

  const recentActivity = [...ownJobs]
    .sort((left, right) => new Date(right.date) - new Date(left.date))
    .slice(0, 4)
    .map((booking) => ({
      id: booking.id,
      title: `${booking.serviceType} for ${booking.elderName}`,
      meta: `${booking.status} • ${booking.date} • ${booking.time}`,
    }));

  const handleDecision = (bookingId, status) => {
    setActionId(bookingId);
    dispatch(
      updateBookingStatus({
        id: bookingId,
        updates: {
          status,
          helperName: user?.name,
        },
      }),
    );
    dispatch(
      addToast({
        type: "success",
        title: status === "accepted" ? "Request accepted" : "Request declined",
        message:
          status === "accepted"
            ? "The elder will now see you as the assigned helper."
            : "The request has been moved out of your queue.",
      }),
    );
    window.setTimeout(() => setActionId(null), 400);
  };

  return (
    <div className="space-y-6">
      <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="panel p-6">
        <div className="grid gap-6 xl:grid-cols-[1fr_0.85fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">Helper hub</p>
            <h1 className="mt-3 text-4xl font-bold">Welcome back, {user?.name}</h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-stone-600">
              Keep your availability updated, respond quickly to nearby requests, and track your
              earnings and ratings in one place.
            </p>
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              <StatsCard
                icon={HandCoins}
                label="Total earned"
                value={currentHelper?.earnings ?? 0}
                accent="secondary"
                formatter={formatCurrency}
              />
              <StatsCard
                icon={IndianRupee}
                label="This month"
                value={thisMonthEarnings}
                accent="success"
                formatter={formatCurrency}
              />
              <StatsCard
                icon={CalendarCheck2}
                label="Completed jobs"
                value={completedJobs.length}
                accent="primary"
              />
              <StatsCard
                icon={Star}
                label="Average rating"
                value={Number(averageRating.toFixed(1))}
                accent="secondary"
                formatter={(value) => value.toFixed(1)}
              />
            </div>
          </div>

          <div className="rounded-[32px] bg-secondary text-white p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/75">Availability</p>
            <h2 className="mt-3 text-3xl font-bold">Stay visible to nearby elders</h2>
            <p className="mt-3 text-sm leading-7 text-white/80">
              Switch to online whenever you are ready to accept local requests.
            </p>
            <div className="mt-6">
              <AvailabilityToggle
                checked={isAvailable}
                onChange={(value) => dispatch(toggleAvailability(value))}
              />
            </div>
          </div>
        </div>
      </motion.section>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="panel p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Pending requests</p>
              <h2 className="mt-2 text-2xl font-bold">Nearby elders waiting for support</h2>
            </div>
            <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              {pendingRequests.length} open
            </span>
          </div>

          <div className="mt-6 space-y-4">
            {pendingRequests.slice(0, 3).map((booking) => (
              <div key={booking.id} className="rounded-3xl bg-stone-50 p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-lg font-bold">{booking.serviceType}</p>
                    <p className="mt-1 text-sm text-stone-500">
                      {booking.elderName} • {booking.location}
                    </p>
                    <p className="mt-2 text-sm text-stone-500">
                      {booking.date} • {booking.time}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white px-4 py-3 text-right shadow-soft">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">Pay</p>
                    <p className="mt-1 text-xl font-bold">{formatCurrency(booking.amount)}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handleDecision(booking.id, "accepted")}
                    className="rounded-full bg-secondary px-5 py-3 text-sm font-semibold text-white"
                  >
                    {actionId === booking.id ? "Accepted" : "Accept"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDecision(booking.id, "cancelled")}
                    className="rounded-full bg-stone-200 px-5 py-3 text-sm font-semibold text-stone-700"
                  >
                    Decline
                  </button>
                </div>
              </div>
            ))}
            {pendingRequests.length === 0 ? (
              <div className="rounded-3xl bg-stone-50 p-6 text-sm text-stone-500">
                No open requests right now. Stay online and new opportunities will appear here.
              </div>
            ) : null}
          </div>
        </div>

        <div className="space-y-6">
          <div className="panel p-6">
            <div className="flex items-start gap-4">
              <div className="rounded-2xl bg-secondary/10 p-3 text-secondary">
                <BriefcaseBusiness className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">Active booking</p>
                <h2 className="mt-2 text-2xl font-bold">
                  {activeBooking ? activeBooking.title : "No active booking"}
                </h2>
                <p className="mt-3 text-sm leading-7 text-stone-600">
                  {activeBooking
                    ? `${activeBooking.elderName} • ${activeBooking.date} • ${activeBooking.time}`
                    : "Accept a request to see your current assignment here."}
                </p>
              </div>
            </div>
          </div>

          <div className="panel p-6">
            <div className="flex items-start gap-4">
              <div className="rounded-2xl bg-primary/10 p-3 text-primary">
                <Clock3 className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Recent activity</p>
                <div className="mt-5 space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="rounded-3xl bg-stone-50 p-4">
                      <p className="font-semibold">{activity.title}</p>
                      <p className="mt-1 text-sm text-stone-500">{activity.meta}</p>
                    </div>
                  ))}
                  {recentActivity.length === 0 ? (
                    <div className="rounded-3xl bg-stone-50 p-4 text-sm text-stone-500">
                      Activity will appear here after you accept or complete requests.
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
