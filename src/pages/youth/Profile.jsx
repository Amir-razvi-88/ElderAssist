import { ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import StarRating from "../../components/StarRating";
import StatsCard from "../../components/StatsCard";
import { SERVICE_TYPES, formatCurrency } from "../../data/mockData";
import { updateProfile } from "../../store/authSlice";
import { updateHelperProfile } from "../../store/helperSlice";
import { addToast } from "../../store/uiSlice";

function Profile() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const helpers = useSelector((state) => state.helpers.list);
  const helper = helpers.find((item) => item.name === user?.name) ?? helpers[0];
  const [form, setForm] = useState({
    bio: "",
    services: [],
    schedule: ["", "", ""],
  });

  useEffect(() => {
    setForm({
      bio: helper?.bio ?? "",
      services: helper?.services ?? [],
      schedule: [
        helper?.availabilitySchedule?.[0] ?? "",
        helper?.availabilitySchedule?.[1] ?? "",
        helper?.availabilitySchedule?.[2] ?? "",
      ],
    });
  }, [helper]);

  const toggleService = (serviceLabel) => {
    setForm((current) => ({
      ...current,
      services: current.services.includes(serviceLabel)
        ? current.services.filter((item) => item !== serviceLabel)
        : [...current.services, serviceLabel],
    }));
  };

  const saveProfile = (event) => {
    event.preventDefault();
    dispatch(
      updateHelperProfile({
        id: helper.id,
        updates: {
          bio: form.bio,
          services: form.services,
          availabilitySchedule: form.schedule.filter(Boolean),
        },
      }),
    );
    dispatch(updateProfile({ bio: form.bio, services: form.services }));
    dispatch(
      addToast({
        type: "success",
        title: "Profile updated",
        message: "Your helper profile changes are now live in the demo app.",
      }),
    );
  };

  return (
    <div className="space-y-6">
      <div className="panel p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-5">
            <div className="flex h-24 w-24 items-center justify-center rounded-[32px] bg-secondary/10 text-5xl">
              {helper?.avatar}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-4xl font-bold">{helper?.name}</h1>
                {helper?.verified ? (
                  <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
                    <ShieldCheck className="h-4 w-4" />
                    Verified
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-sm text-stone-500">{helper?.age} years old • {helper?.location}</p>
              <StarRating readonly value={helper?.rating ?? 0} className="mt-3" />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <StatsCard
              icon={ShieldCheck}
              label="Total earnings"
              value={helper?.earnings ?? 0}
              accent="secondary"
              formatter={formatCurrency}
            />
            <StatsCard
              icon={ShieldCheck}
              label="Jobs completed"
              value={helper?.completedJobs ?? 0}
              accent="primary"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
        <form className="panel p-6" onSubmit={saveProfile}>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">Edit profile</p>
          <div className="mt-6 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-stone-600">Bio</label>
              <textarea
                className="soft-textarea min-h-[140px]"
                value={form.bio}
                onChange={(event) => setForm((current) => ({ ...current, bio: event.target.value }))}
              />
            </div>

            <div>
              <label className="mb-3 block text-sm font-semibold text-stone-600">Services offered</label>
              <div className="flex flex-wrap gap-3">
                {SERVICE_TYPES.map((service) => (
                  <button
                    key={service.key}
                    type="button"
                    onClick={() => toggleService(service.label)}
                    className={`rounded-full px-4 py-3 text-sm font-semibold transition ${
                      form.services.includes(service.label)
                        ? "bg-secondary text-white"
                        : "bg-stone-100 text-stone-600"
                    }`}
                  >
                    {service.emoji} {service.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-3 block text-sm font-semibold text-stone-600">Availability schedule</label>
              <div className="space-y-3">
                {form.schedule.map((slot, index) => (
                  <input
                    key={`schedule-${index}`}
                    className="soft-input"
                    type="text"
                    value={slot}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        schedule: current.schedule.map((item, itemIndex) =>
                          itemIndex === index ? event.target.value : item,
                        ),
                      }))
                    }
                    placeholder={`Schedule slot ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 rounded-full bg-secondary px-5 py-4 text-sm font-semibold text-white"
          >
            Save helper profile
          </button>
        </form>

        <div className="panel p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Reviews received</p>
          <div className="mt-6 space-y-4">
            {(helper?.reviews ?? []).map((review) => (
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
  );
}

export default Profile;
