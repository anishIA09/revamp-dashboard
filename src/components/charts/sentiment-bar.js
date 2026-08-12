"use client";

import { useState } from "react";
import { useElementWidth } from "./use-element-width";
import { ChartTooltip } from "./chart-tooltip";
import { formatNumber, formatPercent } from "@/lib/format";

/**
 * Sentiment share as a DIVERGING STACKED BAR centred on neutral.
 *
 * This replaces the donut it was drawn as. Sentiment is an ordered scale
 * (negative -> neutral -> positive) and the question a reader asks of it is
 * "which way does this lean" — a diverging bar answers that at a glance, where
 * a donut forces an arc-length comparison between three wedges.
 *
 * Colour is the validated diverging pair (violet <-> rose) with a grey neutral
 * midpoint. Two earlier candidates were measured and rejected: green/red
 * collapses under deuteranopia (ΔE 4.1), and teal/rose collapses against the
 * grey midpoint (ΔE 1.5–5.0). Violet holds separation above 8 in both modes.
 */
const SEGMENTS = [
  { key: "negative", label: "Negative", color: "var(--negative)", hint: "1–2 stars" },
  { key: "neutral", label: "Neutral", color: "var(--neutral)", hint: "3 stars" },
  { key: "positive", label: "Positive", color: "var(--positive)", hint: "4–5 stars" },
];

export function SentimentBar({ positive, neutral, negative, total }) {
  const [ref, width] = useElementWidth(360);
  const [hovered, setHovered] = useState(null);

  const counts = { positive, neutral, negative };
  const safeTotal = total > 0 ? total : 1;
  const shares = {
    negative: negative / safeTotal,
    neutral: neutral / safeTotal,
    positive: positive / safeTotal,
  };

  // The zero line sits at the middle of the neutral block, which is what
  // "centred on neutral" means: everything left of it leans negative.
  const midpoint = shares.negative + shares.neutral / 2;

  const hoveredSegment = SEGMENTS.find((segment) => segment.key === hovered);
  const hoveredCenter = hovered
    ? (SEGMENTS.slice(0, SEGMENTS.findIndex((s) => s.key === hovered)).reduce(
        (sum, segment) => sum + shares[segment.key],
        0,
      ) +
        shares[hovered] / 2) *
      width
    : 0;

  return (
    <div className="flex w-full flex-1 flex-col">
      <div ref={ref} className="relative w-full">
        {/* 2px gaps in the surface colour do the separating — no borders. */}
        <div className="flex h-8 w-full gap-[2px]" role="presentation">
          {SEGMENTS.map((segment, index) => {
            const share = shares[segment.key];
            if (counts[segment.key] <= 0) return null;
            return (
              <button
                key={segment.key}
                type="button"
                style={{
                  flexBasis: `${share * 100}%`,
                  background: segment.color,
                  minWidth: 4,
                }}
                onPointerEnter={() => setHovered(segment.key)}
                onPointerLeave={() => setHovered(null)}
                onFocus={() => setHovered(segment.key)}
                onBlur={() => setHovered(null)}
                aria-label={`${segment.label}: ${formatNumber(
                  counts[segment.key],
                )} reviews, ${formatPercent(share)} of total`}
                className={`h-full cursor-default transition-opacity hover:opacity-85 ${
                  index === 0 ? "rounded-l-[4px]" : ""
                } ${index === SEGMENTS.length - 1 ? "rounded-r-[4px]" : ""}`}
              />
            );
          })}
        </div>

        {/* Neutral midpoint tick — the baseline the bar diverges from. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-1.5 -bottom-1.5 w-px bg-axis"
          style={{ left: `${midpoint * 100}%` }}
        />

        {hoveredSegment ? (
          <ChartTooltip
            x={hoveredCenter}
            y={40}
            containerWidth={width}
            width={158}
            heading={hoveredSegment.hint}
            rows={[
              {
                label: hoveredSegment.label,
                value: `${formatNumber(counts[hoveredSegment.key])} · ${formatPercent(
                  shares[hoveredSegment.key],
                )}`,
                color: hoveredSegment.color,
              },
            ]}
          />
        ) : null}
      </div>

      <p className="mt-2.5 text-[11px] text-ink-3">Centred on neutral</p>

      {/* The legend carries every value, so nothing is gated behind hover. */}
      <ul className="mt-4 flex flex-col gap-2">
        {[...SEGMENTS].reverse().map((segment) => (
          <li
            key={segment.key}
            className="flex items-center gap-2.5 rounded-lg border border-hairline bg-surface-2 px-3 py-2 text-sm"
          >
            <span
              aria-hidden="true"
              className="size-2.5 shrink-0 rounded-[2px]"
              style={{ background: segment.color }}
            />
            <span className="min-w-0">
              <span className="block text-ink-2">{segment.label}</span>
              <span className="block text-[11px] text-ink-3">{segment.hint}</span>
            </span>
            <span className="ml-auto tnum font-semibold text-ink-1">
              {formatNumber(counts[segment.key])}
            </span>
            <span className="tnum w-10 shrink-0 text-right text-xs text-ink-3">
              {formatPercent(shares[segment.key])}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
