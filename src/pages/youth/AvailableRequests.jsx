import { CheckCircle2, MapPin } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { maskName, SERVICE_TYPES, formatCurrency } from "../../data/mockData";
import { updateBookingStatus } from "../../store/bookingSlice";
import { addToast } from "../../store/uiSlice";

function AvailableRequests() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const bookings = useSelector((state) => state.bookings.list);
  const [serviceFilter, setServiceFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [distanceFilter, setDistanceFilter] = useState("10");
  const [acceptedId, setAcceptedId] = useState(null);

  const requests = bookings.filter((booking) => booking.status === "pending");
  const visibleRequests = requests.filter((booking) => {
    const matchesService =
      serviceFilter === "all" || booking.serviceType === serviceFilter;
    const matchesDate = !dateFilter || booking.date === dateFilter;
    const matchesDistance = booking.distance <= Number(distanceFilter);

    return matchesService && matchesDate && matchesDistance;
  });

  const acceptRequest = (bookingId) => {
    setAcceptedId(bookingId);
    dispatch(
      updateBookingStatus({
        id: bookingId,
        updates: {
          status: "accepted",
          helperName: user?.name,
        },
      }),
    );
    dispatch(
      addToast({
        type: "success",
        title: "Request accepted",
        message: "The booking now appears in your jobs list.",
      }),
    );
    window.setTimeout(() => setAcceptedId(null), 350);
  };

  return (
    <div className="space-y-6">
      <div className="panel p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">Open requests</p>
        <h1 className="mt-3 text-4xl font-bold">Choose requests that fit your schedule</h1>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <select
            className="soft-input"
            value={serviceFilter}
            onChange={(event) => setServiceFilter(event.target.value)}
          >
            <option value="all">All services</option>
            {SERVICE_TYPES.map((service) => (
              <option key={service.key} value={service.label}>
                {service.label}
              </option>
            ))}
          </select>
          <input
            className="soft-input"
            type="date"
            value={dateFilter}
            onChange={(event) => setDateFilter(event.target.value)}
          />
          <select
            className="soft-input"
            value={distanceFilter}
            onChange={(event) => setDistanceFilter(event.target.value)}
          >
            <option value="2">Within 2 km</option>
            <option value="5">Within 5 km</option>
            <option value="10">Within 10 km</option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {visibleRequests.map((request) => (
          <div key={request.id} className="panel p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">
                  {request.serviceType}
                </p>
                <h2 className="mt-2 text-2xl font-bold">{request.title}</h2>
                <p className="mt-3 text-sm text-stone-500">
                  Elder: {maskName(request.elderName)}
                </p>
              </div>
              <span className="rounded-full bg-secondary/10 px-4 py-2 text-sm font-semibold text-secondary">
                {formatCurrency(request.amount)}
              </span>
            </div>

            <div className="mt-5 space-y-2 text-sm text-stone-500">
              <p className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {request.location}
              </p>
              <p>
                {request.date} • {request.time} • {request.distance} km away
              </p>
            </div>

            <p className="mt-5 text-sm leading-7 text-stone-600">{request.notes}</p>

            <button
              type="button"
              onClick={() => acceptRequest(request.id)}
              className={`mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white transition ${
                acceptedId === request.id ? "bg-emerald-600" : "bg-secondary"
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {acceptedId === request.id ? "Accepted" : "Accept Request"}
            </button>
          </div>
        ))}
      </div>

      {visibleRequests.length === 0 ? (
        <div className="panel p-10 text-center text-sm text-stone-500">
          No open requests match your current filters.
        </div>
      ) : null}
    </div>
  );
}

export default AvailableRequests;
