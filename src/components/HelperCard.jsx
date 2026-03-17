import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";
import StarRating from "./StarRating";

function HelperCard({ helper, onViewProfile, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="panel p-5"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-secondary/10 text-3xl">
            {helper.avatar}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl font-bold">{helper.name}</h3>
              {helper.verified ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verified
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-sm text-stone-500">
              {helper.age} years old • {helper.location}
            </p>
            <StarRating
              readonly
              value={helper.rating}
              className="mt-2"
            />
            <p className="mt-1 text-xs text-stone-400">{helper.reviewsCount} reviews</p>
          </div>
        </div>
        <span className="rounded-full bg-primary/10 px-3 py-2 text-sm font-semibold text-primary">
          {helper.distance} km away
        </span>
      </div>

      <p className="mt-4 text-sm leading-6 text-stone-600">{helper.bio}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {helper.services.map((service) => (
          <span key={service} className="gradient-chip">
            {service}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-sm font-medium text-stone-500">
          <MapPin className="h-4 w-4" />
          Nearby and ready to help
        </span>
        <button
          type="button"
          onClick={() => onViewProfile(helper)}
          className="touch-target inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-3 text-sm font-semibold text-white transition hover:bg-secondary/90"
        >
          View Profile
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </motion.article>
  );
}

export default HelperCard;
