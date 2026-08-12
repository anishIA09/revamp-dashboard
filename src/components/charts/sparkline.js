"use client";

import { useId } from "react";

/**
 * 12-point sparkline for a stat tile.
 *
 * The run sits in the de-emphasis grey and only the current period wears the
 * tile's accent, so a row of tiles reads as four numbers with trends rather
 * than four competing colours. Fixed intrinsic size: a sparkline has no axis to
 * reflow, and stretching a viBox would distort the 2px stroke.
 */
export function Sparkline({
  values,
  width = 92,
  height = 34,
  accentFrom = 0.72,
  color = "var(--accent)",
}) {
  const gradientId = useId();
  if (!values || values.length < 2) return null;

  const inset = 4; // keeps the stroke and the end dot inside the box
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;

  const x = (index) => inset + (index / (values.length - 1)) * (width - inset * 2);
  const y = (value) => inset + (1 - (value - min) / span) * (height - inset * 2);

  const toPath = (from) =>
    values
      .slice(from)
      .map((value, i) => `${i === 0 ? "M" : "L"}${x(from + i)} ${y(value)}`)
      .join(" ");

  const accentStart = Math.max(0, Math.floor((values.length - 1) * accentFrom));
  const lastIndex = values.length - 1;
  const areaPath = `${toPath(0)} L${x(lastIndex)} ${height} L${x(0)} ${height} Z`;

  return (
    <svg
      width={width}
      height={height}
      aria-hidden="true"
      focusable="false"
      className="shrink-0 overflow-visible"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.16" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>

      <path d={areaPath} fill={`url(#${gradientId})`} />
      <path
        d={toPath(0)}
        fill="none"
        stroke="var(--series-compare)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.55"
      />
      <path
        d={toPath(accentStart)}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={x(lastIndex)}
        cy={y(values[lastIndex])}
        r="3.5"
        fill={color}
        stroke="var(--surface-1)"
        strokeWidth="2"
      />
    </svg>
  );
}
