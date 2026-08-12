/**
 * Formatting helpers.
 *
 * These deliberately avoid `Intl` / `toLocaleString`: ICU data can differ
 * between the Node build and the browser, which shows up as a hydration
 * mismatch on numbers and dates. Everything here is pure string work, so the
 * server and the client always agree.
 */

const MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** 1284 -> "1,284" */
export function formatNumber(n) {
  const rounded = Math.round(n);
  const sign = rounded < 0 ? "-" : "";
  const digits = String(Math.abs(rounded));
  let out = "";
  for (let i = 0; i < digits.length; i++) {
    if (i > 0 && (digits.length - i) % 3 === 0) out += ",";
    out += digits[i];
  }
  return sign + out;
}

/** Stat-tile / hero values: 526 -> "526", 12900 -> "12.9K", 4200000 -> "4.2M" */
export function formatCompact(n) {
  const abs = Math.abs(n);
  if (abs >= 1_000_000) return trimZero(n / 1_000_000) + "M";
  if (abs >= 10_000) return trimZero(n / 1_000) + "K";
  return formatNumber(n);
}

function trimZero(v) {
  const s = v.toFixed(1);
  return s.endsWith(".0") ? s.slice(0, -2) : s;
}

/** Signed percentage for deltas: 12.4 -> "+12.4%" */
export function formatDelta(pct) {
  const rounded = Math.round(pct * 10) / 10;
  const sign = rounded > 0 ? "+" : rounded < 0 ? "−" : "";
  return `${sign}${Math.abs(rounded).toFixed(1)}%`;
}

/** 0.6198 -> "62%" */
export function formatPercent(fraction, decimals = 0) {
  return `${(fraction * 100).toFixed(decimals)}%`;
}

/** UTC-only so the string never depends on the renderer's timezone. */
export function formatDayMonth(isoDate) {
  const d = new Date(isoDate);
  return `${MONTHS_SHORT[d.getUTCMonth()]} ${d.getUTCDate()}`;
}

/** "12 Aug 2026" */
export function formatFullDate(isoDate) {
  const d = new Date(isoDate);
  return `${d.getUTCDate()} ${MONTHS_SHORT[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/** Relative age against the app's fixed "today", for review timestamps. */
export function formatRelative(isoDate, today) {
  const days = Math.round(
    (new Date(today).getTime() - new Date(isoDate).getTime()) / 86_400_000,
  );
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 14) return "last week";
  if (days < 60) return `${Math.floor(days / 7)} weeks ago`;
  return `${Math.floor(days / 30)} months ago`;
}

/** "Sanjay Kumar" -> "SK" */
export function initials(name) {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0].toUpperCase()).join("");
}

/**
 * Round a maximum up to a clean axis bound that still divides evenly by the
 * tick count: 43 -> 45, 12 -> 12, 526 -> 550.
 *
 * A coarse 1/2/5/10 ladder is the usual shortcut, but it can leave half the
 * plot empty (a peak of 30 becomes an axis of 50), which flattens the line for
 * no reason. These steps stay close to the data while keeping tick labels round.
 */
export function niceMax(value, ticks = 2) {
  if (value <= 0) return 1;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const normalized = value / magnitude;
  const steps = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
  for (const step of steps) {
    if (normalized > step + 1e-9) continue;
    const candidate = step * magnitude;
    // Prefer a bound whose intermediate ticks are whole numbers.
    if ((candidate / ticks) % 1 === 0 || candidate >= 10) return candidate;
    return candidate;
  }
  return 10 * magnitude;
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
