import { motion } from "framer-motion";
import {
  AlertTriangle,
  BookOpenCheck,
  BriefcaseBusiness,
  CircleDollarSign,
  Users,
} from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import StatsCard from "../../components/StatsCard";
import { ADMIN_STATS, BOOKINGS_PER_WEEK, formatCurrency } from "../../data/mockData";

function Dashboard() {
  const navigate = useNavigate();
  const bookings = useSelector((state) => state.bookings.list);

  return (
    <div className="space-y-6">
      <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <StatsCard icon={Users} label="Total Elders" value={ADMIN_STATS.totalElders} accent="primary" />
        <StatsCard icon={Users} label="Total Youth" value={ADMIN_STATS.totalYouth} accent="secondary" />
        <StatsCard
          icon={BriefcaseBusiness}
          label="Active Bookings"
          value={ADMIN_STATS.activeBookings}
          accent="success"
        />
        <StatsCard
          icon={BookOpenCheck}
          label="Completed Bookings"
          value={ADMIN_STATS.completedBookings}
          accent="primary"
        />
        <StatsCard
          icon={CircleDollarSign}
          label="Total Revenue"
          value={ADMIN_STATS.totalRevenue}
          accent="secondary"
          formatter={formatCurrency}
        />
        <StatsCard
          icon={AlertTriangle}
          label="Flagged Issues"
          value={ADMIN_STATS.flaggedIssues}
          accent="admin"
        />
      </motion.section>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
        <div className="panel p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Weekly bookings</p>
              <h2 className="mt-2 text-2xl font-bold">Platform demand trend</h2>
            </div>
            <span className="rounded-full bg-stone-100 px-4 py-2 text-sm font-semibold text-stone-600">
              Mock analytics
            </span>
          </div>

          <div className="mt-6 rounded-[32px] bg-stone-50 p-6">
            <svg viewBox="0 0 420 240" className="h-[260px] w-full">
              {BOOKINGS_PER_WEEK.map((point, index) => {
                const barHeight = point.bookings * 5;
                const x = 20 + index * 56;
                const y = 200 - barHeight;

                return (
                  <g key={point.week}>
                    <rect
                      x={x}
                      y={y}
                      width="34"
                      height={barHeight}
                      rx="12"
                      className="fill-primary/80"
                    />
                    <text x={x + 17} y="225" textAnchor="middle" className="fill-stone-500 text-[12px]">
                      {point.week}
                    </text>
                    <text x={x + 17} y={y - 8} textAnchor="middle" className="fill-stone-700 text-[12px]">
                      {point.bookings}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <div className="space-y-6">
          <div className="panel p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">Quick links</p>
            <div className="mt-6 grid gap-4">
              <button
                type="button"
                onClick={() => navigate("/admin/users")}
                className="rounded-3xl bg-secondary p-5 text-left text-white"
              >
                <p className="text-lg font-bold">Manage Users</p>
                <p className="mt-2 text-sm text-white/80">Review account health, roles, and status.</p>
              </button>
              <button
                type="button"
                onClick={() => navigate("/admin/dashboard")}
                className="rounded-3xl bg-stone-100 p-5 text-left"
              >
                <p className="text-lg font-bold text-stone-900">View Issues</p>
                <p className="mt-2 text-sm text-stone-500">
                  Track flagged cases and maintain platform trust.
                </p>
              </button>
            </div>
          </div>

          <div className="panel p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Recent bookings</p>
            <div className="mt-5 space-y-3">
              {bookings.slice(0, 5).map((booking) => (
                <div key={booking.id} className="rounded-3xl bg-stone-50 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold">{booking.serviceType}</p>
                      <p className="text-sm text-stone-500">
                        {booking.elderName} • {booking.helperName || "Awaiting helper"}
                      </p>
                    </div>
                    <span className="rounded-full bg-white px-3 py-2 text-sm font-semibold text-primary">
                      {booking.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-stone-200">
            <thead className="bg-stone-50">
              <tr>
                {["Booking", "Elder", "Helper", "Date", "Status", "Amount"].map((heading) => (
                  <th key={heading} className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 bg-white">
              {bookings.slice(0, 10).map((booking) => (
                <tr key={booking.id}>
                  <td className="px-6 py-4">
                    <p className="font-semibold">{booking.serviceType}</p>
                    <p className="text-sm text-stone-500">{booking.id}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-stone-600">{booking.elderName}</td>
                  <td className="px-6 py-4 text-sm text-stone-600">
                    {booking.helperName || "Awaiting helper"}
                  </td>
                  <td className="px-6 py-4 text-sm text-stone-600">
                    {booking.date} • {booking.time}
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold capitalize text-stone-700">
                    {booking.status}
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-stone-700">
                    {formatCurrency(booking.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
