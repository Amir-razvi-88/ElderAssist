import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ShieldAlert, TriangleAlert, X } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeToast } from "../store/uiSlice";

const toneMap = {
  success: {
    icon: CheckCircle2,
    card: "border-emerald-200 bg-emerald-50 text-emerald-800",
  },
  error: {
    icon: TriangleAlert,
    card: "border-rose-200 bg-rose-50 text-rose-800",
  },
  sos: {
    icon: ShieldAlert,
    card: "border-rose-200 bg-rose-50 text-rose-800",
  },
};

function ToastNotification() {
  const dispatch = useDispatch();
  const toasts = useSelector((state) => state.ui.toasts);

  useEffect(() => {
    const timers = toasts.map((toast) =>
      window.setTimeout(() => dispatch(removeToast(toast.id)), toast.duration),
    );

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [dispatch, toasts]);

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[60] flex w-full max-w-sm flex-col gap-3">
      <AnimatePresence>
        {toasts.map((toast) => {
          const tone = toneMap[toast.type] ?? toneMap.success;
          const Icon = tone.icon;

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              className={`pointer-events-auto rounded-3xl border px-4 py-4 shadow-soft ${tone.card}`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 rounded-2xl bg-white/70 p-2">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold">{toast.title}</p>
                  <p className="mt-1 text-sm">{toast.message}</p>
                </div>
                <button
                  type="button"
                  onClick={() => dispatch(removeToast(toast.id))}
                  className="rounded-full bg-white/60 p-2"
                  aria-label="Dismiss notification"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

export default ToastNotification;
