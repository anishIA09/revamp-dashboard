import { Sparkline } from "@/components/charts/sparkline";
import { Delta } from "@/components/ui/delta";

/**
 * The four supporting metrics read as one instrument, not four cards.
 *
 * They share a period, a comparison and a subject, so they get one panel with
 * hairline seams instead of four floating tiles with three gutters of dead
 * space between them. The seams come from `gap-px` over a hairline background,
 * which draws exactly one line wherever two cells meet — at any column count,
 * including the wrapped ones, with no per-cell border bookkeeping.
 */
export function StatStrip({ children, className = "" }) {
  return (
    <div
      className={`panel panel-sheen grid grid-cols-1 gap-px overflow-hidden bg-hairline sm:grid-cols-2 xl:grid-cols-4 ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * One cell of the strip: label · value · delta · trend, with a per-cell accent.
 *
 * The accent identifies the METRIC, not a data series — four figures with four
 * different units, each labelled in text, so nobody has to decode a hue to read
 * the cell. That is why these four accents are held to contrast only (>= 3:1 on
 * the card surface) and are free to be vivid, while the colours inside the
 * charts go through the full palette gates.
 *
 * The layout is one column, top to bottom, so nothing competes for width: the
 * old side-by-side value/sparkline pairing truncated every label it had
 * ("Average rat…") and squeezed the trend into 92px. Now the sparkline spans
 * the cell and anchors the bottom edge, which is also what keeps cells of
 * unequal text length aligned with each other.
 *
 * The value keeps proportional figures; `tabular-nums` is for columns that
 * align vertically, and it makes a standalone display number look loose.
 * `goodWhenUp` is per-cell because "up" is not always good: more pending
 * replies and a slower response time are both regressions.
 */
export function StatTile({
  label,
  value,
  suffix,
  delta,
  period,
  goodWhenUp = true,
  spark,
  accent = "var(--accent)",
  Icon,
  hint,
}) {
  return (
    <div className="flex flex-col gap-2 bg-surface-1 p-4 sm:p-5">
      <div className="flex items-center gap-2">
        {Icon ? (
          <span aria-hidden="true" style={{ color: accent }}>
            <Icon size={15} />
          </span>
        ) : null}
        <p className="min-w-0 text-xs font-medium text-ink-2">{label}</p>
      </div>

      <p className="flex items-baseline gap-1 text-[1.75rem] font-semibold leading-none tracking-tight text-ink-1">
        {value}
        {suffix ? (
          <span className="text-sm font-medium text-ink-3">{suffix}</span>
        ) : null}
      </p>

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {typeof delta === "number" ? (
          <Delta value={delta} goodWhenUp={goodWhenUp} period={period} />
        ) : null}
        {hint ? <span className="text-xs text-ink-3">{hint}</span> : null}
      </div>

      {spark ? (
        <Sparkline values={spark} color={accent} fluid height={38} className="mt-auto pt-1" />
      ) : null}
    </div>
  );
}
