import { CalendarCheck2, MapPin, ShieldCheck } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import StarRating from "../components/StarRating";
import { addToast } from "../store/uiSlice";

function HelperProfilePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const selectedHelper = useSelector((state) => state.helpers.selected);
  const helperList = useSelector((state) => state.helpers.list);
  const helper = selectedHelper ?? helperList[0];
  const auth = useSelector((state) => state.auth);
  const ratingBreakdown = helper?.ratingBreakdown ?? { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  const totalRatings = Object.values(ratingBreakdown).reduce((sum, count) => sum + count, 0) || 1;

  const handleBook = () => {
    if (!auth.isAuthenticated) {
      navigate("/login", { state: { role: "elder" } });
      return;
    }

    if (auth.role !== "elder") {
      dispatch(
        addToast({
          type: "error",
          title: "Elder account required",
          message: "Please use an elder account to book a helper.",
        }),
      );
      return;
    }

    navigate("/elder/book-service", { state: { helperName: helper.name } });
  };

  if (!helper) {
    return (
      <div className="section-shell py-10">
        <div className="panel p-10 text-center text-sm text-stone-500">
          No helper profile is available right now.
        </div>
      </div>
    );
  }

  return (
    <div className="section-shell py-8">
      <div className="space-y-6">
        <div className="panel p-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div className="flex items-start gap-5">
              <div className="flex h-24 w-24 items-center justify-center rounded-[32px] bg-secondary/10 text-5xl">
                {helper.avatar}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-4xl font-bold">{helper.name}</h1>
                  {helper.verified ? (
                    <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
                      <ShieldCheck className="h-4 w-4" />
                      Verified
                    </span>
                  ) : null}
                </div>
                <p className="mt-3 text-sm text-stone-500">
                  {helper.age} years old • {helper.location}
                </p>
                <StarRating readonly value={helper.rating} className="mt-3" />
                <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-600">{helper.bio}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {helper.services.map((service) => (
                    <span key={service} className="gradient-chip">
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[32px] bg-stone-50 p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <p className="text-sm text-stone-600">{helper.distance} km away from the listed elder</p>
                </div>
                <div className="flex items-center gap-3">
                  <CalendarCheck2 className="h-5 w-5 text-secondary" />
                  <p className="text-sm text-stone-600">{helper.availabilitySchedule.join(" • ")}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleBook}
                className="mt-6 w-full rounded-full bg-primary px-6 py-4 text-base font-semibold text-white transition hover:bg-primary/90"
              >
                Book This Helper
              </button>
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="panel p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Rating breakdown</p>
            <div className="mt-6 space-y-4">
              {[5, 4, 3, 2, 1].map((stars) => {
                const count = ratingBreakdown[stars];
                const percentage = (count / totalRatings) * 100;

                return (
                  <div key={stars} className="flex items-center gap-4">
                    <span className="w-10 text-sm font-semibold text-stone-600">{stars} star</span>
                    <div className="h-3 flex-1 overflow-hidden rounded-full bg-stone-100">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="w-10 text-right text-sm text-stone-500">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="panel p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">Reviews</p>
            <div className="mt-6 space-y-4">
              {helper.reviews.map((review) => (
                <div key={review.id} className="rounded-3xl bg-stone-50 p-4">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold">{review.author}</p>
                      <p className="text-sm text-stone-500">{review.date}</p>
                    </div>
                    <StarRating readonly value={review.rating} showValue={false} />
                  </div>
                  <p className="mt-3 text-sm leading-7 text-stone-600">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HelperProfilePage;
