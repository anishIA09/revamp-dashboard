"use client";

import { useState } from "react";
import { Stars } from "@/components/ui/stars";
import { formatNumber } from "@/lib/format";

/**
 * Review volume per location.
 *
 * Locations are NOMINAL categories — reordering them changes nothing — so every
 * bar takes the same accent hue rather than a value ramp. Colouring these by
 * size would spend the identity channel re-encoding the bar length, which the
 * bar already shows. One series, so no legend box: the card title names it.
 *
 * Bars are scaled to the largest location so the comparison uses the full
 * width; the count sits at each bar's tip, which is where the eye lands.
 */
export function LocationBars({ locations, onSelect, selected }) {
  const [hovered, setHovered] = useState(null);
  const max = Math.max(1, ...locations.map((entry) => entry.count));

  return (
    <ul className="space-y-2.5">
      {locations.map((entry) => {
        const isSelected = selected === entry.id;
        const isHovered = hovered === entry.id;
        return (
          <li key={entry.id}>
            <button
              type="button"
              onClick={() => onSelect?.(isSelected ? "all" : entry.id)}
              onPointerEnter={() => setHovered(entry.id)}
              onPointerLeave={() => setHovered(null)}
              onFocus={() => setHovered(entry.id)}
              onBlur={() => setHovered(null)}
              aria-pressed={isSelected}
              className={`group flex w-full flex-col gap-1.5 rounded-lg px-2 py-1.5 text-left transition-colors ${
                isSelected ? "bg-surface-2" : "hover:bg-surface-2"
              }`}
            >
              <span className="flex items-baseline justify-between gap-3">
                <span className="min-w-0 truncate text-xs font-medium text-ink-2">
                  {entry.label}
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <Stars rating={entry.average} size={11} />
                  <span className="tnum text-sm font-semibold text-ink-1">
                    {formatNumber(entry.count)}
                  </span>
                </span>
              </span>

              <span className="h-2 w-full overflow-hidden rounded-[4px] bg-surface-2">
                <span
                  className="block h-full rounded-r-[4px] transition-[width,opacity] duration-300"
                  style={{
                    width: `${Math.max((entry.count / max) * 100, entry.count > 0 ? 2 : 0)}%`,
                    background: "var(--accent)",
                    opacity: isHovered || isSelected ? 1 : 0.85,
                  }}
                />
              </span>

              <span className="text-[11px] text-ink-3">
                {entry.city}
                {entry.pending > 0 ? (
                  <>
                    {" · "}
                    <span className="tnum">{entry.pending}</span> awaiting reply
                  </>
                ) : (
                  " · all replied"
                )}
              </span>
              <span className="sr-only">
                {isSelected
                  ? ", selected. Activate to show all locations"
                  : ", activate to filter to this location"}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
