import { StarIcon } from "@/components/icons";

/**
 * Rating glyphs.
 *
 * The gold is a step chosen for >=3:1 against its own surface in each mode
 * (light #b07400, dark #eda100) — a graphical object carrying meaning has to
 * clear the non-text contrast bar, and the usual bright #fab219 does not on a
 * white card. The numeric rating always sits beside the glyphs, so the value
 * never depends on counting shapes.
 */
export function Stars({ rating, size = 15, showValue = false, className = "" }) {
  const rounded = Math.round(rating);
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span className="inline-flex items-center gap-0.5 text-gold" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => (
          <StarIcon key={star} size={size} filled={star <= rounded} />
        ))}
      </span>
      {showValue ? (
        <span className="text-sm font-semibold text-ink-1">
          {rating.toFixed(1)}
        </span>
      ) : null}
      <span className="sr-only">{`${rating.toFixed(1)} out of 5 stars`}</span>
    </span>
  );
}
