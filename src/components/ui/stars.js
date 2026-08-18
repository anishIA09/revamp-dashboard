import { StarIcon } from "@/components/icons";

/**
 * Rating glyphs.
 *
 * The gold is a step of Bootstrap's yellow chosen to clear its own surface in
 * each mode: #ffc107 on the dark card (9.46:1), but #936e02 on white, because
 * #ffc107 there is only 1.63:1 — a graphical object carrying meaning has to
 * clear the non-text contrast bar. The numeric rating always sits beside the
 * glyphs, so the value never depends on counting shapes.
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
