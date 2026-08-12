"use client";

import { StarIcon } from "@/components/icons";
import { formatNumber, formatPercent } from "@/lib/format";

/**
 * Star distribution as horizontal bars on an ORDINAL colour ramp.
 *
 * 5★→1★ is an ordered scale, so the colour is one hue with monotone lightness
 * steps (validated: monotone L, adjacent ΔL >= 0.06, light end 2.11:1 on the
 * light surface). That is what separates it from the anti-pattern of ramping
 * nominal categories by value — here the ramp encodes the star position, not
 * the bar length.
 *
 * Bar length is the share of total, so it can be read directly against the
 * track without a scale note. Counts and percentages are always visible as
 * text, which is also the relief channel the ramp's light end requires.
 *
 * Rows are toggles: selecting one scopes the review feed to that rating.
 */
const RAMP = {
  5: "var(--star-5)",
  4: "var(--star-4)",
  3: "var(--star-3)",
  2: "var(--star-2)",
  1: "var(--star-1)",
};

export function RatingDistribution({ ratings, selected, onSelect }) {
  return (
    <ul className="space-y-1">
      {ratings.map((rating) => {
        const isSelected = selected === rating.stars;
        return (
          <li key={rating.stars}>
            <button
              type="button"
              onClick={() => onSelect?.(isSelected ? null : rating.stars)}
              aria-pressed={isSelected}
              className={`group flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left transition-colors ${
                isSelected ? "bg-surface-2" : "hover:bg-surface-2"
              }`}
            >
              <span className="flex w-9 shrink-0 items-center gap-1 text-xs font-medium text-ink-2">
                <span className="tnum">{rating.stars}</span>
                <StarIcon size={12} filled className="text-gold" />
              </span>

              {/* Track is a neutral surface step; the fill is the ordinal hue.
                  4px rounded data-end, square where it meets the baseline. */}
              <span className="h-2.5 flex-1 overflow-hidden rounded-[4px] bg-surface-2">
                <span
                  className="block h-full rounded-r-[4px] transition-[width] duration-300"
                  style={{
                    width: `${Math.max(rating.share * 100, rating.count > 0 ? 1.5 : 0)}%`,
                    background: RAMP[rating.stars],
                  }}
                />
              </span>

              <span className="tnum w-12 shrink-0 text-right text-sm font-semibold text-ink-1">
                {formatNumber(rating.count)}
              </span>
              <span className="tnum w-9 shrink-0 text-right text-xs text-ink-3">
                {formatPercent(rating.share)}
              </span>
              <span className="sr-only">
                {isSelected
                  ? `, selected. Activate to clear the ${rating.stars} star filter`
                  : `, activate to show only ${rating.stars} star reviews`}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
