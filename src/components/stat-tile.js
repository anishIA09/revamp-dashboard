import { Sparkline } from "@/components/charts/sparkline";
import { Delta } from "@/components/ui/delta";

/**
 * Stat tile: label · value · delta · trend, with a per-tile accent.
 *
 * The accent colour identifies the CARD, not a data series — four metrics with
 * four different units, each labelled in text, so nobody has to decode a hue to
 * read the tile. That is why these four accents are held to contrast only
 * (>= 3:1 on the card surface) and are free to be vivid, while the colours
 * inside the charts go through the full palette gates.
 *
 * The label gets its own row rather than competing with the sparkline for
 * width: sharing a line truncated every one of them ("Average rat…").
 *
 * The value keeps proportional figures; `tabular-nums` is for columns that
 * align vertically, and it makes a standalone display number look loose.
 * `goodWhenUp` is per-tile because "up" is not always good: more pending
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
    <div className="panel panel-sheen flex flex-col gap-3 overflow-hidden p-4 sm:p-5">
      <div className="flex items-center gap-2.5">
        {Icon ? (
          <span
            aria-hidden="true"
            className="flex size-8 shrink-0 items-center justify-center rounded-lg"
            style={{
              background: `color-mix(in oklab, ${accent} 18%, transparent)`,
              color: accent,
            }}
          >
            <Icon size={16} />
          </span>
        ) : null}
        <p className="min-w-0 text-xs font-medium text-ink-2">{label}</p>
      </div>

      <div className="flex items-end justify-between gap-3">
        <p className="flex items-baseline gap-1 text-[1.75rem] font-semibold leading-none tracking-tight text-ink-1">
          {value}
          {suffix ? (
            <span className="text-sm font-medium text-ink-3">{suffix}</span>
          ) : null}
        </p>
        {spark ? <Sparkline values={spark} color={accent} /> : null}
      </div>

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {typeof delta === "number" ? (
          <Delta value={delta} goodWhenUp={goodWhenUp} period={period} />
        ) : null}
        {hint ? <span className="text-xs text-ink-3">{hint}</span> : null}
      </div>
    </div>
  );
}
