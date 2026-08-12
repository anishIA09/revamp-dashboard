import { formatNumber, formatPercent } from "@/lib/format";

/**
 * Reply coverage as a METER — one ratio against a limit.
 *
 * A meter is the right form here rather than a two-slice pie: the question is
 * "how much of the total is covered", and a single filled track answers it
 * without asking anyone to compare two arcs. The unfilled remainder is a
 * lighter step of the same ramp, so the whole bar reads as one scale.
 *
 * Severity comes from the value itself: below 60% coverage the fill switches to
 * the critical token, and the label beside it says so in words.
 */
export function CoverageMeter({ answered, pending, total, rate, previousRate }) {
  const healthy = rate >= 0.75;
  const warning = rate >= 0.6 && rate < 0.75;
  const fill = healthy
    ? "var(--accent)"
    : warning
      ? "var(--gold)"
      : "var(--critical)";
  const state = healthy ? "On track" : warning ? "Slipping" : "Needs attention";
  const change = (rate - previousRate) * 100;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-end justify-between gap-3">
        <p className="text-3xl font-semibold leading-none tracking-tight text-ink-1">
          {formatPercent(rate)}
        </p>
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[11px] font-semibold"
          style={{
            background: healthy
              ? "var(--accent-wash)"
              : warning
                ? "var(--good-wash)"
                : "var(--critical-wash)",
            color: healthy
              ? "var(--accent-ink)"
              : warning
                ? "var(--gold)"
                : "var(--critical-ink)",
          }}
        >
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full"
            style={{ background: fill }}
          />
          {state}
        </span>
      </div>

      <div>
        <div
          className="h-2.5 w-full overflow-hidden rounded-full bg-surface-3"
          role="meter"
          aria-valuenow={Math.round(rate * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Share of reviews that have been answered"
        >
          <div
            className="h-full rounded-full transition-[width] duration-300"
            style={{ width: `${rate * 100}%`, background: fill }}
          />
        </div>
        <p className="mt-2 text-xs text-ink-3">
          <span className="tnum font-medium text-ink-2">
            {formatNumber(answered)}
          </span>{" "}
          of{" "}
          <span className="tnum font-medium text-ink-2">{formatNumber(total)}</span>{" "}
          reviews answered
          {Math.abs(change) >= 0.1 ? (
            <>
              {" · "}
              <span className="tnum">
                {change > 0 ? "+" : "−"}
                {Math.abs(change).toFixed(1)} pts
              </span>{" "}
              vs previous period
            </>
          ) : null}
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-hairline bg-surface-2 px-3 py-2.5">
          <dt className="text-[11px] text-ink-3">Answered</dt>
          <dd className="tnum mt-0.5 text-lg font-semibold text-ink-1">
            {formatNumber(answered)}
          </dd>
        </div>
        <div className="rounded-xl border border-hairline bg-surface-2 px-3 py-2.5">
          <dt className="text-[11px] text-ink-3">Awaiting reply</dt>
          <dd className="tnum mt-0.5 text-lg font-semibold text-ink-1">
            {formatNumber(pending)}
          </dd>
        </div>
      </dl>
    </div>
  );
}
