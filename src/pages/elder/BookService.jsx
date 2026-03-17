import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Sparkles } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import ServiceTypeGrid from "../../components/ServiceTypeGrid";
import { SERVICE_TYPES, formatCurrency, getServiceByLabel } from "../../data/mockData";
import { addBooking } from "../../store/bookingSlice";
import { addToast } from "../../store/uiSlice";

function BookService() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector((state) => state.auth.user);
  const [submitted, setSubmitted] = useState(false);
  const preferredHelper = location.state?.helperName ?? "";
  const [form, setForm] = useState({
    serviceType: SERVICE_TYPES[0].label,
    date: "",
    time: "",
    address: user?.address ?? "",
    notes: preferredHelper ? `Requested helper: ${preferredHelper}` : "",
  });

  const selectedService = getServiceByLabel(form.serviceType);
  const estimatedAmount =
    selectedService.baseAmount +
    (form.notes.length > 80 ? 120 : 0) +
    (preferredHelper ? 75 : 0);

  const handleSubmit = (event) => {
    event.preventDefault();

    const booking = {
      id: `BK-${Date.now()}`,
      serviceType: form.serviceType,
      title: preferredHelper ? `Request ${preferredHelper} for ${form.serviceType}` : `${form.serviceType} request`,
      status: preferredHelper ? "accepted" : "pending",
      helperName: preferredHelper,
      elderName: user?.name,
      date: form.date,
      time: form.time,
      amount: estimatedAmount,
      rating: 0,
      review: "",
      location: form.address,
      distance: 1.5,
      notes: form.notes || "No extra notes provided.",
    };

    dispatch(addBooking(booking));
    dispatch(
      addToast({
        type: "success",
        title: "Booking submitted",
        message: preferredHelper
          ? `${preferredHelper} has been assigned to your request.`
          : "Your service request is now waiting for a helper.",
      }),
    );
    setSubmitted(true);
    window.setTimeout(() => navigate("/elder/bookings"), 1600);
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="panel p-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Request support</p>
          <h1 className="mt-3 text-4xl font-bold">Book a service in a few calm steps</h1>
          <p className="mt-4 text-base leading-8 text-stone-600">
            Pick the task, share your timing and address, and ElderAssist will line up the help you
            need.
          </p>
        </div>

        {preferredHelper ? (
          <div className="mt-6 rounded-3xl border border-secondary/20 bg-secondary/8 p-5 text-sm text-stone-600">
            Booking request will be sent directly to{" "}
            <span className="font-semibold text-secondary">{preferredHelper}</span>.
          </div>
        ) : null}

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mt-8 rounded-[32px] bg-emerald-50 p-8 text-center"
            >
              <motion.div
                initial={{ scale: 0.6, rotate: -15 }}
                animate={{ scale: 1, rotate: 0 }}
                className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-white"
              >
                <CheckCircle2 className="h-10 w-10" />
              </motion.div>
              <h2 className="mt-5 text-3xl font-bold">Request confirmed</h2>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                Your booking has been added and you are being redirected to My Bookings.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onSubmit={handleSubmit}
              className="mt-8 space-y-6"
            >
              <div>
                <label className="mb-3 block text-sm font-semibold text-stone-600">Choose service</label>
                <ServiceTypeGrid
                  value={form.serviceType}
                  onSelect={(service) =>
                    setForm((current) => ({ ...current, serviceType: service.label }))
                  }
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-stone-600">Date</label>
                  <input
                    className="soft-input"
                    type="date"
                    value={form.date}
                    onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-stone-600">Time</label>
                  <input
                    className="soft-input"
                    type="time"
                    value={form.time}
                    onChange={(event) => setForm((current) => ({ ...current, time: event.target.value }))}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-stone-600">Address</label>
                <input
                  className="soft-input"
                  type="text"
                  value={form.address}
                  onChange={(event) => setForm((current) => ({ ...current, address: event.target.value }))}
                  placeholder="Enter pickup or support address"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-stone-600">Notes</label>
                <textarea
                  className="soft-textarea min-h-[150px]"
                  value={form.notes}
                  onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))}
                  placeholder="Share any health, access, or delivery notes"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-primary px-6 py-4 text-base font-semibold text-white transition hover:bg-primary/90"
              >
                Submit booking request
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      <div className="space-y-6">
        <div className="panel p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">Estimate</p>
          <h2 className="mt-3 text-3xl font-bold">{formatCurrency(estimatedAmount)}</h2>
          <p className="mt-4 text-sm leading-7 text-stone-600">
            Estimate includes the selected service, travel buffer, and extra coordination if you
            requested a specific helper.
          </p>
        </div>

        <div className="panel p-6">
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-secondary/10 p-3 text-secondary">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Booking tips</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-stone-600">
                <li>Keep notes short and practical so helpers can prepare quickly.</li>
                <li>Choose a clear pickup point or entrance if mobility support is needed.</li>
                <li>Add medicine names, store preferences, or appointment details when relevant.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookService;
