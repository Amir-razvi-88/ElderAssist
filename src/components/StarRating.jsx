import { Star } from "lucide-react";

function StarRating({
  value = 0,
  onRate,
  readonly = false,
  showValue = true,
  size = "sm",
  className = "",
}) {
  const roundedValue = Math.round(value);
  const iconSize = size === "lg" ? "h-6 w-6" : "h-4 w-4";

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, index) => {
          const active = index < roundedValue;

          if (readonly) {
            return (
              <Star
                key={index}
                className={`${iconSize} ${active ? "fill-amber-400 text-amber-400" : "text-stone-300"}`}
              />
            );
          }

          return (
            <button
              key={index}
              type="button"
              onClick={() => onRate?.(index + 1)}
              className="touch-target rounded-full p-1 transition hover:scale-110"
              aria-label={`Rate ${index + 1} stars`}
            >
              <Star
                className={`${iconSize} ${
                  index < value ? "fill-amber-400 text-amber-400" : "text-stone-300"
                }`}
              />
            </button>
          );
        })}
      </div>
      {showValue ? (
        <span className="text-sm font-semibold text-stone-600">{Number(value).toFixed(1)}</span>
      ) : null}
    </div>
  );
}

export default StarRating;
