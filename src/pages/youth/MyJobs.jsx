import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import BookingCard from "../../components/BookingCard";
import { updateBookingStatus } from "../../store/bookingSlice";
import { addToast } from "../../store/uiSlice";

const tabs = [
  { id: "active", label: "Active", statuses: ["accepted"] },
  { id: "completed", label: "Completed", statuses: ["completed"] },
  { id: "cancelled", label: "Cancelled", statuses: ["cancelled"] },
];

function MyJobs() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const bookings = useSelector((state) => state.bookings.list);
  const [activeTab, setActiveTab] = useState("active");

  const ownJobs = bookings.filter((booking) => booking.helperName === user?.name);
  const visibleJobs = ownJobs.filter((booking) =>
    tabs.find((tab) => tab.id === activeTab)?.statuses.includes(booking.status),
  );

  const markAsCompleted = (bookingId) => {
    dispatch(updateBookingStatus({ id: bookingId, updates: { status: "completed" } }));
    dispatch(
      addToast({
        type: "success",
        title: "Job completed",
        message: "The elder can now leave a rating and review.",
      }),
    );
  };

  return (
    <div className="space-y-6">
      <div className="panel p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">Jobs</p>
        <h1 className="mt-3 text-4xl font-bold">Track active and completed support work</h1>
        <div className="mt-6 flex flex-wrap gap-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                activeTab === tab.id ? "bg-secondary text-white" : "bg-stone-100 text-stone-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {visibleJobs.map((job, index) => {
          const actions =
            job.status === "accepted"
              ? [
                  {
                    label: "Mark as Completed",
                    variant: "secondary",
                    onClick: () => markAsCompleted(job.id),
                  },
                ]
              : [];

          return (
            <BookingCard
              key={job.id}
              booking={job}
              audience="youth"
              actions={actions}
              index={index}
            />
          );
        })}
      </div>

      {visibleJobs.length === 0 ? (
        <div className="panel p-10 text-center text-sm text-stone-500">
          No jobs are available under this tab right now.
        </div>
      ) : null}
    </div>
  );
}

export default MyJobs;
