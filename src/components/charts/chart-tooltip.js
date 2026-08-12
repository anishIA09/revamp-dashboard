"use client";

import { clamp } from "@/lib/format";

/**
 * Hover/focus readout shared by the charts.
 *
 * Value leads and the series name follows — the legend's hierarchy inverted,
 * because by the time someone is hovering they already know the series and want
 * the number. Series are keyed with a short stroke rather than a filled box:
 * at this density a block of colour is data-weight ink doing a label's job.
 */
export function ChartTooltip({ x, y, width, containerWidth, rows, heading }) {
  const tooltipWidth = width ?? 168;
  const left = clamp(x + 14, 4, Math.max(4, containerWidth - tooltipWidth - 4));

  return (
    <div
      role="status"
      aria-live="polite"
      style={{ left, top: y, width: tooltipWidth }}
      className="pointer-events-none absolute z-20 rounded-lg border border-hairline bg-surface-1 px-3 py-2 shadow-pop"
    >
      {heading ? (
        <p className="mb-1.5 text-[11px] font-medium text-ink-3">{heading}</p>
      ) : null}
      <ul className="space-y-1">
        {rows.map((row) => (
          <li key={row.label} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-0.5 w-3 shrink-0 rounded-full"
              style={{
                background: row.color,
                ...(row.dashed
                  ? {
                      background: `repeating-linear-gradient(90deg, ${row.color} 0 4px, transparent 4px 7px)`,
                    }
                  : null),
              }}
            />
            <span className="tnum text-sm font-semibold text-ink-1">
              {row.value}
            </span>
            <span className="ml-auto truncate text-[11px] text-ink-3">
              {row.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
