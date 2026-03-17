import { motion } from "framer-motion";
import { ArrowRight, KeyRound, MailCheck, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { DEFAULT_AUTH_PROFILES, DEMO_REDIRECTS, roleLabels } from "../data/mockData";
import { loginStart, loginSuccess } from "../store/authSlice";
import { setCurrentHelperByName } from "../store/helperSlice";
import { addToast } from "../store/uiSlice";

const roles = ["elder", "youth", "admin"];

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [role, setRole] = useState(location.state?.role ?? "elder");
  const [step, setStep] = useState("credentials");
  const [form, setForm] = useState({
    email: "",
    password: "",
    otp: "",
  });

  const handleContinue = (event) => {
    event.preventDefault();
    setStep("otp");
    dispatch(
      addToast({
        type: "success",
        title: "OTP sent",
        message: "Use mock code 123456 to complete the demo sign in.",
      }),
    );
  };

  const handleLogin = (event) => {
    event.preventDefault();

    if (!form.otp.trim()) {
      dispatch(
        addToast({
          type: "error",
          title: "OTP required",
          message: "Enter the mock OTP before continuing.",
        }),
      );
      return;
    }

    dispatch(loginStart());
    dispatch(
      loginSuccess({
        role,
        email: form.email || DEFAULT_AUTH_PROFILES[role].email,
      }),
    );

    if (role === "youth") {
      dispatch(setCurrentHelperByName(DEFAULT_AUTH_PROFILES.youth.name));
    }

    dispatch(
      addToast({
        type: "success",
        title: `Logged in as ${roleLabels[role]}`,
        message: "Welcome back to ElderAssist.",
      }),
    );
    navigate(DEMO_REDIRECTS[role]);
  };

  return (
    <div className="section-shell py-8">
      <div className="grid min-h-[calc(100vh-4rem)] items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          className="panel overflow-hidden bg-primary text-white"
        >
          <div className="p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/75">
              ElderAssist
            </p>
            <h1 className="mt-5 text-5xl font-bold leading-tight">Care, Closer to Home</h1>
            <p className="mt-5 max-w-lg text-base leading-8 text-white/80">
              A calm, responsive platform that helps elders request trusted daily support in a few
              easy steps.
            </p>

            <div className="mt-10 grid gap-4">
              {[
                {
                  icon: ShieldCheck,
                  title: "Verified helpers",
                  description: "Profiles are transparent, local, and easy to trust.",
                },
                {
                  icon: MailCheck,
                  title: "Mock OTP step",
                  description: "Demo login includes a simple verification experience.",
                },
                {
                  icon: KeyRound,
                  title: "Role-based access",
                  description: "Elder, youth, and admin dashboards each have tailored flows.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="rounded-3xl border border-white/15 bg-white/10 p-5">
                    <div className="flex items-start gap-4">
                      <div className="rounded-2xl bg-white/15 p-3">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold">{item.title}</h3>
                        <p className="mt-2 text-sm leading-7 text-white/80">{item.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} className="panel p-8 sm:p-10">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Login</p>
              <h2 className="mt-3 text-4xl font-bold">Welcome back</h2>
            </div>
            <Link to="/" className="text-sm font-semibold text-stone-500 transition hover:text-primary">
              Back to home
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 rounded-3xl bg-stone-100 p-2">
            {roles.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setRole(item);
                  setStep("credentials");
                }}
                className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  role === item ? "bg-white text-stone-900 shadow-soft" : "text-stone-500"
                }`}
              >
                {roleLabels[item]}
              </button>
            ))}
          </div>

          {step === "credentials" ? (
            <form className="mt-8 space-y-5" onSubmit={handleContinue}>
              <div>
                <label className="mb-2 block text-sm font-semibold text-stone-600">Email</label>
                <input
                  className="soft-input"
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  placeholder={`Enter ${roleLabels[role].toLowerCase()} email`}
                />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label className="block text-sm font-semibold text-stone-600">Password</label>
                  <button
                    type="button"
                    onClick={() =>
                      dispatch(
                        addToast({
                          type: "success",
                          title: "Reset link sent",
                          message: "This is a mock flow, so no real password reset was triggered.",
                        }),
                      )
                    }
                    className="text-sm font-semibold text-secondary"
                  >
                    Forgot Password?
                  </button>
                </div>
                <input
                  className="soft-input"
                  type="password"
                  value={form.password}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, password: event.target.value }))
                  }
                  placeholder="Enter password"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-base font-semibold text-white transition hover:bg-primary/90"
              >
                Continue to OTP
                <ArrowRight className="h-5 w-5" />
              </button>
            </form>
          ) : (
            <form className="mt-8 space-y-5" onSubmit={handleLogin}>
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
                  onClick={() => setStep("credentials")}
                  className="flex-1 rounded-full border border-stone-200 px-5 py-4 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-full bg-secondary px-5 py-4 text-sm font-semibold text-white transition hover:bg-secondary/90"
                >
                  Login as {roleLabels[role]}
                </button>
              </div>
            </form>
          )}

          <p className="mt-8 text-sm text-stone-500">
            Need an account?{" "}
            <Link to="/register" className="font-semibold text-primary">
              Create one here
            </Link>
            .
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default Login;
