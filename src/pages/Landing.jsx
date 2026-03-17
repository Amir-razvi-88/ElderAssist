import { motion } from "framer-motion";
import {
  ArrowRight,
  HeartHandshake,
  MapPinned,
  ShieldCheck,
  ShieldPlus,
  WalletCards,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import {
  FEATURE_HIGHLIGHTS,
  HOW_IT_WORKS,
  TESTIMONIALS,
  formatCurrency,
} from "../data/mockData";

const featureIcons = [ShieldPlus, ShieldCheck, WalletCards, MapPinned];

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="overflow-hidden">
      <header className="section-shell flex items-center justify-between py-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="rounded-2xl bg-primary/10 p-3 text-primary">
            <HeartHandshake className="h-6 w-6" />
          </div>
          <div>
            <p className="font-display text-2xl font-bold">ElderAssist</p>
            <p className="text-sm text-stone-500">Care, Closer to Home</p>
          </div>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="rounded-full border border-stone-200 px-5 py-3 text-sm font-semibold text-stone-700 transition hover:bg-white"
          >
            Login
          </Link>
          <button
            type="button"
            onClick={() => navigate("/register", { state: { role: "elder" } })}
            className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-primary/90"
          >
            Get Started
          </button>
        </div>
      </header>

      <main>
        <section className="section-shell pb-20 pt-8 lg:pb-28 lg:pt-10">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              className="max-w-2xl"
            >
              <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                Trusted support for everyday moments
              </span>
              <h1 className="mt-6 text-5xl font-bold leading-tight sm:text-6xl">
                ElderAssist makes care feel personal, local, and reassuring.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-stone-600">
                Connect elderly neighbors with verified youth helpers for medicine pickup, hospital
                visits, grocery runs, companionship, and urgent assistance.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => navigate("/register", { state: { role: "elder" } })}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-4 text-base font-semibold text-white shadow-soft transition hover:bg-primary/90"
                >
                  Register as Elder
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/register", { state: { role: "youth" } })}
                  className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-4 text-base font-semibold text-white shadow-soft transition hover:bg-secondary/90"
                >
                  Join as Helper
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  { label: "Verified Helpers", value: "200+" },
                  { label: "Average response time", value: "8 mins" },
                  { label: "Typical support request", value: formatCurrency(450) },
                ].map((item) => (
                  <div key={item.label} className="panel p-4">
                    <p className="text-sm text-stone-500">{item.label}</p>
                    <p className="mt-2 text-2xl font-bold">{item.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <div className="pattern-warm panel overflow-hidden p-8">
                <div className="grid gap-4">
                  <div className="rounded-[28px] bg-white p-6 shadow-soft">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-stone-500">Live support request</p>
                        <h3 className="mt-2 text-2xl font-bold">Medicine pickup in 20 minutes</h3>
                      </div>
                      <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
                        Matched
                      </span>
                    </div>
                    <div className="mt-6 rounded-3xl bg-surface p-5">
                      <div className="flex items-center gap-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-secondary/10 text-3xl">
                          🧑🏽
                        </div>
                        <div>
                          <p className="text-lg font-bold">Rohan Mehta</p>
                          <p className="text-sm text-stone-500">1.2 km away • Verified helper</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="panel bg-primary text-white">
                      <div className="p-5">
                        <p className="text-sm text-white/80">Emergency ready</p>
                        <p className="mt-2 text-2xl font-bold">SOS alerts reach helpers fast</p>
                      </div>
                    </div>
                    <div className="panel bg-secondary text-white">
                      <div className="p-5">
                        <p className="text-sm text-white/80">Compassion-first design</p>
                        <p className="mt-2 text-2xl font-bold">Large tap targets and calm flows</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="section-shell py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              How it works
            </p>
            <h2 className="mt-4 text-4xl font-bold">Support in three calm, simple steps</h2>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {HOW_IT_WORKS.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="panel p-6"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-lg font-bold text-primary">
                  {index + 1}
                </span>
                <h3 className="mt-5 text-2xl font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="section-shell py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">
              Features
            </p>
            <h2 className="mt-4 text-4xl font-bold">Built for trust, speed, and peace of mind</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {FEATURE_HIGHLIGHTS.map((feature, index) => {
              const Icon = featureIcons[index];

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  className="panel p-6"
                >
                  <div className="inline-flex rounded-2xl bg-secondary/10 p-3 text-secondary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-stone-600">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="section-shell py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              Voices from the community
            </p>
            <h2 className="mt-4 text-4xl font-bold">Families and helpers trust the experience</h2>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {TESTIMONIALS.map((testimonial, index) => (
              <motion.blockquote
                key={testimonial.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="panel p-6"
              >
                <p className="text-lg leading-8 text-stone-700">"{testimonial.quote}"</p>
                <footer className="mt-6">
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-stone-500">{testimonial.role}</p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </section>
      </main>

      <footer className="section-shell border-t border-stone-200 py-8 text-sm text-stone-500">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>ElderAssist</p>
          <p>Warm support, verified help, and care that stays close to home.</p>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
