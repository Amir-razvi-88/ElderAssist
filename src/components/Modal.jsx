import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

function Modal({ open, onClose, title, description, children, footer, wide = false }) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/45 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(event) => event.stopPropagation()}
            className={`panel w-full ${wide ? "max-w-3xl" : "max-w-xl"} p-6`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold">{title}</h3>
                {description ? <p className="mt-2 text-sm text-stone-500">{description}</p> : null}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="touch-target rounded-full bg-stone-100 p-2 text-stone-600 transition hover:bg-stone-200"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-6">{children}</div>
            {footer ? <div className="mt-6">{footer}</div> : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default Modal;
