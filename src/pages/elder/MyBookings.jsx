import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import BookingCard from "../../components/BookingCard";
import Modal from "../../components/Modal";
import StarRating from "../../components/StarRating";
import { addReview, setFilter, updateBookingStatus } from "../../store/bookingSlice";
import { addToast } from "../../store/uiSlice";

const tabs = ["all", "pending", "accepted", "completed"];

function MyBookings() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const bookings = useSelector((state) => state.bookings.list);
  const filter = useSelector((state) => state.bookings.filter);
  const [reviewBooking, setReviewBooking] = useState(null);
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    review: "",
  });

  const elderBookings = bookings.filter((booking) => booking.elderName === user?.name);
  const visibleBookings =
    filter === "all"
      ? elderBookings
      : elderBookings.filter((booking) => booking.status === filter);

  const handleCancel = (bookingId) => {
    dispatch(updateBookingStatus({ id: bookingId, updates: { status: "cancelled" } }));
    dispatch(
      addToast({
        type: "success",
        title: "Booking cancelled",
        message: "Your pending request has been cancelled.",
      }),
    );
  };

  const openReviewModal = (booking) => {
    setReviewBooking(booking);
    setReviewForm({
      rating: booking.rating || 5,
      review: booking.review || "",
    });
  };

  const saveReview = () => {
    dispatch(
      addReview({
        id: reviewBooking.id,
        rating: reviewForm.rating,
        review: reviewForm.review,
      }),
    );
    dispatch(
      addToast({
        type: "success",
        title: "Review saved",
        message: "Thank you for rating your helper.",
      }),
    );
    setReviewBooking(null);
  };

  return (
    <div className="space-y-6">
      <div className="panel p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Bookings</p>
        <h1 className="mt-3 text-4xl font-bold">Track every service request</h1>
        <div className="mt-6 flex flex-wrap gap-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => dispatch(setFilter(tab))}
              className={`rounded-full px-5 py-3 text-sm font-semibold capitalize transition ${
                filter === tab ? "bg-primary text-white" : "bg-stone-100 text-stone-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="popLayout">
        <div className="space-y-4">
          {visibleBookings.map((booking, index) => {
            const actions = [];

            if (booking.status === "completed") {
              actions.push({
                label: booking.rating ? "Update Review" : "Rate Helper",
                variant: "secondary",
                onClick: () => openReviewModal(booking),
              });
            }

            if (booking.status === "pending") {
              actions.push({
                label: "Cancel",
                variant: "danger",
                onClick: () => handleCancel(booking.id),
              });
            }

            return (
              <BookingCard
                key={booking.id}
                booking={booking}
                actions={actions}
                index={index}
              />
            );
          })}
        </div>
      </AnimatePresence>

      {visibleBookings.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="panel p-10 text-center text-sm text-stone-500">
          No bookings match this filter right now.
        </motion.div>
      ) : null}

      <Modal
        open={Boolean(reviewBooking)}
        onClose={() => setReviewBooking(null)}
        title="Rate your helper"
        description="Your feedback helps families and elders make better choices."
        footer={
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setReviewBooking(null)}
              className="flex-1 rounded-full border border-stone-200 px-5 py-3 text-sm font-semibold text-stone-700"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={saveReview}
              className="flex-1 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white"
            >
              Save review
            </button>
          </div>
        }
      >
        <div className="space-y-5">
          <div>
            <p className="text-sm font-semibold text-stone-600">Star rating</p>
            <StarRating
              readonly={false}
              value={reviewForm.rating}
              onRate={(rating) => setReviewForm((current) => ({ ...current, rating }))}
              showValue={false}
              size="lg"
              className="mt-3"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-stone-600">Your review</label>
            <textarea
              className="soft-textarea min-h-[140px]"
              value={reviewForm.review}
              onChange={(event) =>
                setReviewForm((current) => ({ ...current, review: event.target.value }))
              }
              placeholder="Share what went well and anything future users should know"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default MyBookings;
