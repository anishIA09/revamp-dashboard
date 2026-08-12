import { ArrowDownRight, ArrowUpRight, MinusIcon } from "@/components/icons";
import { formatDelta } from "@/lib/format";

/**
 * Period-over-period change.
 *
 * Colour encodes direction x whether up is good — so "pending replies up 12%"
 * reads as bad while "reviews up 12%" reads as good. Colour is never alone: an
 * arrow icon carries the direction and the comparison period is named in text.
 */
export function Delta({ value, goodWhenUp = true, period, className = "" }) {
  const flat = Math.abs(value) < 0.05;
  const up = value > 0;
  const isGood = flat ? null : up === goodWhenUp;

  const tone = flat
    ? "text-ink-3"
    : isGood
      ? "text-good-ink"
      : "text-critical-ink";

  const Arrow = flat ? MinusIcon : up ? ArrowUpRight : ArrowDownRight;

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs ${className}`}>
      <span className={`inline-flex items-center gap-0.5 font-semibold ${tone}`}>
        <Arrow size={14} />
        <span className="tnum">{flat ? "0.0%" : formatDelta(value)}</span>
      </span>
      {period ? <span className="text-ink-3">vs {period}</span> : null}
    </span>
  );
}
