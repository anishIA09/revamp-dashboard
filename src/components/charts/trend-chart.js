"use client";

import { useId, useMemo, useState } from "react";
import { useElementWidth } from "./use-element-width";
import { ChartTooltip } from "./chart-tooltip";
import { formatDayMonth, formatNumber, niceMax } from "@/lib/format";

/**
 * Review volume over time, current period against the previous one.
 *
 * Form: EMPHASIS, not categorical. One series is the point and the other is
 * context, so the current period takes the accent hue and the comparison drops
 * to the de-emphasis grey plus a dash pattern — a second, non-colour channel
 * that keeps the two apart in print, in forced-colours, and under full CVD.
 *
 * One y-axis only. Both series count reviews, so they share the scale.
 */
export function TrendChart({
  points,
  currentLabel = "This period",
  compareLabel = "Previous period",
}) {
  const [ref, width] = useElementWidth(720);
  const [hoverIndex, setHoverIndex] = useState(null);
  const gradientId = useId();

  const compact = width < 480;
  const height = compact ? 190 : 250;
  const padding = {
    top: 14,
    right: compact ? 12 : 16,
    bottom: 26, // the x-axis band lives inside the height, never outside it
    left: compact ? 34 : 44,
  };

  const plotWidth = Math.max(1, width - padding.left - padding.right);
  const plotHeight = Math.max(1, height - padding.top - padding.bottom);

  const geometry = useMemo(() => {
    const max = niceMax(
      Math.max(...points.map((p) => Math.max(p.current, p.previous))),
    );
    const stepX = points.length > 1 ? plotWidth / (points.length - 1) : 0;
    const x = (index) => padding.left + index * stepX;
    const y = (value) => padding.top + plotHeight * (1 - value / max);

    const toPath = (key) =>
      points
        .map((point, index) => `${index === 0 ? "M" : "L"}${x(index)} ${y(point[key])}`)
        .join(" ");

    const areaPath =
      `${toPath("current")} L${x(points.length - 1)} ${padding.top + plotHeight}` +
      ` L${x(0)} ${padding.top + plotHeight} Z`;

    return {
      max,
      x,
      y,
      currentPath: toPath("current"),
      previousPath: toPath("previous"),
      areaPath,
      ticks: [0, max / 2, max],
    };
  }, [points, plotWidth, plotHeight, padding.left, padding.top]);

  // Label every nth point so the axis never becomes a comb.
  const labelStride = Math.max(1, Math.ceil(points.length / (compact ? 3 : 6)));

  function indexFromPointer(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const offsetX = event.clientX - bounds.left - padding.left;
    const stepX = points.length > 1 ? plotWidth / (points.length - 1) : 1;
    const index = Math.round(offsetX / stepX);
    return Math.min(points.length - 1, Math.max(0, index));
  }

  function onKeyDown(event) {
    const last = points.length - 1;
    const current = hoverIndex ?? last;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setHoverIndex(Math.min(last, current + 1));
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setHoverIndex(Math.max(0, current - 1));
    } else if (event.key === "Home") {
      event.preventDefault();
      setHoverIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setHoverIndex(last);
    } else if (event.key === "Escape") {
      setHoverIndex(null);
    }
  }

  const lastIndex = points.length - 1;
  const active = hoverIndex ?? null;
  const activePoint = active === null ? null : points[active];

  const summary = `Review volume, ${currentLabel.toLowerCase()} versus ${compareLabel.toLowerCase()}. ${formatNumber(
    points.reduce((sum, p) => sum + p.current, 0),
  )} reviews across ${points.length} points, from ${formatDayMonth(
    points[0].date,
  )} to ${formatDayMonth(points[lastIndex].date)}.`;

  return (
    <div className="w-full">
      <div ref={ref} className="relative w-full">
        <svg
          width={width}
          height={height}
          role="img"
          aria-label={summary}
          tabIndex={0}
          onKeyDown={onKeyDown}
          onBlur={() => setHoverIndex(null)}
          className="block touch-pan-y select-none"
        >
          <defs>
            {/* The area stays a wash, not a block: it starts at ~28% and fades
                to nothing, so the fill reads as atmosphere under the line
                rather than as a second, competing mark. */}
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
              <stop offset="55%" stopColor="var(--accent)" stopOpacity="0.08" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Gridlines: solid hairlines one step off the surface, recessive. */}
          {geometry.ticks.map((tick) => (
            <line
              key={tick}
              x1={padding.left}
              x2={width - padding.right}
              y1={geometry.y(tick)}
              y2={geometry.y(tick)}
              stroke="var(--grid)"
              strokeWidth="1"
              shapeRendering="crispEdges"
            />
          ))}

          {geometry.ticks.map((tick) => (
            <text
              key={`label-${tick}`}
              x={padding.left - 8}
              y={geometry.y(tick) + 4}
              textAnchor="end"
              className="tnum"
              fontSize="11"
              fill="var(--ink-3)"
            >
              {formatNumber(tick)}
            </text>
          ))}

          {points.map((point, index) =>
            index % labelStride === 0 || index === lastIndex ? (
              <text
                key={point.date}
                x={geometry.x(index)}
                y={height - 8}
                textAnchor={
                  index === 0 ? "start" : index === lastIndex ? "end" : "middle"
                }
                fontSize="11"
                fill="var(--ink-3)"
              >
                {formatDayMonth(point.date)}
              </text>
            ) : null,
          )}

          <path d={geometry.areaPath} fill={`url(#${gradientId})`} />

          {/* Context series first, so the accent line reads on top. */}
          <path
            d={geometry.previousPath}
            fill="none"
            stroke="var(--series-compare)"
            strokeWidth="2"
            strokeDasharray="5 4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={geometry.currentPath}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Crosshair: readers aim at a date, not at a 2px line. */}
          {active !== null ? (
            <>
              <line
                x1={geometry.x(active)}
                x2={geometry.x(active)}
                y1={padding.top}
                y2={padding.top + plotHeight}
                stroke="var(--axis)"
                strokeWidth="1"
                shapeRendering="crispEdges"
              />
              <circle
                cx={geometry.x(active)}
                cy={geometry.y(activePoint.previous)}
                r="4"
                fill="var(--series-compare)"
                stroke="var(--surface-1)"
                strokeWidth="2"
              />
              <circle
                cx={geometry.x(active)}
                cy={geometry.y(activePoint.current)}
                r="4.5"
                fill="var(--accent)"
                stroke="var(--surface-1)"
                strokeWidth="2"
              />
            </>
          ) : null}

          {/* End marker + the one direct label worth carrying on the plot. */}
          <circle
            cx={geometry.x(lastIndex)}
            cy={geometry.y(points[lastIndex].current)}
            r="4.5"
            fill="var(--accent)"
            stroke="var(--surface-1)"
            strokeWidth="2"
          />
          {active === null ? (
            <text
              x={geometry.x(lastIndex) - 8}
              y={Math.max(
                padding.top + 10,
                geometry.y(points[lastIndex].current) - 10,
              )}
              textAnchor="end"
              className="tnum"
              fontSize="12"
              fontWeight="600"
              fill="var(--ink-1)"
            >
              {formatNumber(points[lastIndex].current)}
            </text>
          ) : null}

          {/* Hit layer spans the full plot, so the pointer only needs the X. */}
          <rect
            x={padding.left}
            y={padding.top}
            width={plotWidth}
            height={plotHeight}
            fill="transparent"
            onPointerMove={(event) => setHoverIndex(indexFromPointer(event))}
            onPointerLeave={() => setHoverIndex(null)}
          />
        </svg>

        {active !== null ? (
          <ChartTooltip
            x={geometry.x(active)}
            y={padding.top}
            containerWidth={width}
            heading={formatDayMonth(activePoint.date)}
            rows={[
              {
                label: currentLabel,
                value: formatNumber(activePoint.current),
                color: "var(--accent)",
              },
              {
                label: compareLabel,
                value: formatNumber(activePoint.previous),
                color: "var(--series-compare)",
                dashed: true,
              },
            ]}
          />
        ) : null}
      </div>

      {/* Two series, so a legend is always present. */}
      <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
        <LegendItem color="var(--accent)" label={currentLabel} />
        <LegendItem color="var(--series-compare)" label={compareLabel} dashed />
      </ul>
    </div>
  );
}

function LegendItem({ color, label, dashed = false }) {
  return (
    <li className="flex items-center gap-2 text-xs text-ink-2">
      <span
        aria-hidden="true"
        className="h-0.5 w-4 rounded-full"
        style={
          dashed
            ? {
                background: `repeating-linear-gradient(90deg, ${color} 0 5px, transparent 5px 9px)`,
              }
            : { background: color }
        }
      />
      {label}
    </li>
  );
}
