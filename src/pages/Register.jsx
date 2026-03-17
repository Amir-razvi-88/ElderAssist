import { motion } from "framer-motion";
import { CheckCircle2, UploadCloud } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { DEMO_REDIRECTS, SERVICE_TYPES, roleLabels } from "../data/mockData";
import { loginSuccess, registerUser } from "../store/authSlice";
import { upsertHelper } from "../store/helperSlice";
import { addToast } from "../store/uiSlice";

function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [role, setRole] = useState(location.state?.role ?? "elder");
  const [step, setStep] = useState("details");
  const [form, setForm] = useState({
    name: "",
    age: "",
    phone: "",
    email: "",
    password: "",
    bio: "",
    services: [],
    otp: "",
    idFileName: "",
  });

  const toggleService = (label) => {
    setForm((current) => ({
      ...current,
      services: current.services.includes(label)
        ? current.services.filter((item) => item !== label)
        : [...current.services, label],
    }));
  };

  const handleContinue = (event) => {
    event.preventDefault();
    setStep("otp");
    dispatch(
      addToast({
        type: "success",
        title: "Verification pending",
        message: "Use mock code 123456 to complete registration.",
      }),
    );
  };

  const handleRegister = (event) => {
    event.preventDefault();

    if (!form.otp.trim()) {
      dispatch(
        addToast({
          type: "error",
          title: "OTP required",
          message: "Enter the mock OTP to finish registration.",
        }),
      );
      return;
    }

    const sharedUser = {
      id: `user-${Date.now()}`,
      name: form.name,
      email: form.email,
      age: Number(form.age),
      phone: form.phone,
      role,
      avatar: role === "elder" ? "👵🏻" : "🧑🏻",
      joinedDate: "2026-03-16",
    };

    dispatch(registerUser(sharedUser));

    if (role === "youth") {
      dispatch(
        upsertHelper({
          id: `helper-${Date.now()}`,
          name: form.name,
          avatar: "🧑🏻",
          age: Number(form.age),
          rating: 0,
          reviewsCount: 0,
          distance: 1.7,
          verified: false,
          email: form.email,
          phone: form.phone,
          location: "Bengaluru",
          services: form.services,
          bio: form.bio,
          earnings: 0,
          completedJobs: 0,
          available: true,
          availabilitySchedule: [
            "Mon - Fri | 8:00 AM - 6:00 PM",
            "Saturday | Flexible on request",
            "Sunday | Emergency requests only",
          ],
          ratingBreakdown: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
          reviews: [],
        }),
      );
    }

    dispatch(
      loginSuccess({
        ...sharedUser,
        role,
        bio: form.bio,
        services: form.services,
        emergencyContacts: [],
        address: role === "elder" ? "Add your address" : undefined,
      }),
    );

    dispatch(
      addToast({
        type: "success",
        title: "Registration complete",
        message: `Welcome to ElderAssist, ${form.name.split(" ")[0] || "friend"}.`,
      }),
    );
    navigate(DEMO_REDIRECTS[role]);
  };

  return (
    <div className="section-shell py-8">
      <div className="grid min-h-[calc(100vh-4rem)] items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} className="panel p-8 sm:p-10">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
                Register
              </p>
              <h1 className="mt-3 text-4xl font-bold">Create your ElderAssist account</h1>
            </div>
            <Link to="/login" className="text-sm font-semibold text-stone-500 transition hover:text-primary">
              Login instead
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 rounded-3xl bg-stone-100 p-2">
            {["elder", "youth"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setRole(item);
                  setStep("details");
                }}
                className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  role === item ? "bg-white text-stone-900 shadow-soft" : "text-stone-500"
                }`}
              >
                {roleLabels[item]}
              </button>
            ))}
          </div>

          {step === "details" ? (
            <form className="mt-8 space-y-5" onSubmit={handleContinue}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-stone-600">Full name</label>
                  <input
                    className="soft-input"
                    type="text"
                    value={form.name}
                    onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                    placeholder="Enter full name"
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-stone-600">Age</label>
                  <input
                    className="soft-input"
                    type="number"
                    value={form.age}
                    onChange={(event) => setForm((current) => ({ ...current, age: event.target.value }))}
                    placeholder="Enter age"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-stone-600">Phone</label>
                  <input
                    className="soft-input"
                    type="tel"
                    value={form.phone}
                    onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
                    placeholder="Enter phone number"
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-stone-600">Email</label>
                  <input
                    className="soft-input"
                    type="email"
                    value={form.email}
                    onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                    placeholder="Enter email"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-stone-600">Password</label>
                <input
                  className="soft-input"
                  type="password"
                  value={form.password}
                  onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
                  placeholder="Create password"
                  required
                />
              </div>

              {role === "youth" ? (
                <div className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-stone-600">Short bio</label>
                    <textarea
                      className="soft-textarea min-h-[120px]"
                      value={form.bio}
                      onChange={(event) => setForm((current) => ({ ...current, bio: event.target.value }))}
                      placeholder="Share your experience helping elders"
                    />
                  </div>

                  <div>
                    <label className="mb-3 block text-sm font-semibold text-stone-600">
                      Services offered
                    </label>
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

                  <div className="rounded-3xl border border-dashed border-stone-300 bg-stone-50 p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-3">
                        <div className="rounded-2xl bg-secondary/10 p-3 text-secondary">
                          <UploadCloud className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="font-semibold">ID upload placeholder</p>
                          <p className="mt-1 text-sm text-stone-500">
                            Use a mock file to represent your verification document.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setForm((current) => ({ ...current, idFileName: "mock-id-card.png" }))
                        }
                        className="rounded-full bg-secondary px-5 py-3 text-sm font-semibold text-white transition hover:bg-secondary/90"
                      >
                        Use mock ID
                      </button>
                    </div>
                    {form.idFileName ? (
                      <p className="mt-4 text-sm font-semibold text-secondary">{form.idFileName}</p>
                    ) : null}
                  </div>
                </div>
              ) : null}

              <button
                type="submit"
                className="w-full rounded-full bg-primary px-6 py-4 text-base font-semibold text-white transition hover:bg-primary/90"
              >
                Continue to verification
              </button>
            </form>
          ) : (
            <form className="mt-8 space-y-5" onSubmit={handleRegister}>
              <div className="rounded-3xl border border-primary/20 bg-primary/8 p-5 text-sm text-stone-600">
                Mock verification code: <span className="font-bold text-primary">123456</span>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-stone-600">OTP code</label>
                <input
                  className="soft-input"
                  type="text"
                  maxLength={6}
                  value={form.otp}
                  onChange={(event) => setForm((current) => ({ ...current, otp: event.target.value }))}
                  placeholder="Enter OTP"
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep("details")}
                  className="flex-1 rounded-full border border-stone-200 px-5 py-4 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-full bg-secondary px-5 py-4 text-sm font-semibold text-white transition hover:bg-secondary/90"
                >
                  Verify and continue
                </button>
              </div>
            </form>
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} className="panel bg-secondary p-8 text-white sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/75">
            Why people choose ElderAssist
          </p>
          <h2 className="mt-5 text-4xl font-bold leading-tight">
            Warm design, clear actions, and strong trust signals.
          </h2>
          <div className="mt-10 space-y-4">
            {[
              "Large tap targets for elders and caregivers.",
              "Role-specific dashboards for clear next steps.",
              "Mock data and flows ready for demos and frontend validation.",
            ].map((item) => (
              <div key={item} className="rounded-3xl border border-white/15 bg-white/10 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5" />
                  <p className="text-sm leading-7 text-white/85">{item}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Register;
