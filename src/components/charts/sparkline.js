"use client";

import { useId } from "react";
import { useElementWidth } from "@/components/charts/use-element-width";

/**
 * 12-point sparkline for a stat tile.
 *
 * The run sits in the de-emphasis grey and only the current period wears the
 * tile's accent, so a row of tiles reads as four numbers with trends rather
 * than four competing colours.
 *
 * `fluid` measures the container and draws at real pixels instead of scaling a
 * fixed viewBox: stretching one would distort the 2px stroke and the 3.5px end
 * dot, which are the two marks the whole thing is made of.
 */
export function Sparkline({
  values,
  width = 92,
  height = 34,
  accentFrom = 0.72,
  color = "var(--accent)",
  fluid = false,
  className = "",
}) {
  const gradientId = useId();
  // The fixed mode never reads this; the fluid one starts near a strip cell's
  // real width so the first paint is close and the observer barely moves it.
  const [ref, measured] = useElementWidth(fluid ? 240 : width);
  if (!values || values.length < 2) return null;

  const box = fluid ? measured : width;
  const inset = 4; // keeps the stroke and the end dot inside the box
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;

  const x = (index) => inset + (index / (values.length - 1)) * (box - inset * 2);
  const y = (value) => inset + (1 - (value - min) / span) * (height - inset * 2);

  const toPath = (from) =>
    values
      .slice(from)
      .map((value, i) => `${i === 0 ? "M" : "L"}${x(from + i)} ${y(value)}`)
      .join(" ");

  const accentStart = Math.max(0, Math.floor((values.length - 1) * accentFrom));
  const lastIndex = values.length - 1;
  const areaPath = `${toPath(0)} L${x(lastIndex)} ${height} L${x(0)} ${height} Z`;

  const chart = (
    <svg
      width={box}
      height={height}
      aria-hidden="true"
      focusable="false"
      className="block shrink-0 overflow-visible"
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

  if (!fluid) return chart;

  return (
    <div ref={ref} className={`w-full ${className}`}>
      {chart}
    </div>
  );
}
