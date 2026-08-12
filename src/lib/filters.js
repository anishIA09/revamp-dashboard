import { LOCATIONS, PLATFORMS, RANGES, SORTS } from "@/lib/data";

/**
 * Filter state lives in the URL, so a slice of the dashboard is shareable and
 * survives a reload, and the numbers can be computed on the server.
 *
 * Values arriving from the query string are untrusted: each one is matched
 * against the known option ids and falls back to the default otherwise.
 */
export const FILTER_DEFAULTS = {
  range: "30d",
  platform: "all",
  location: "all",
  sort: "latest",
  rating: "",
  page: "1",
};

export const PAGE_SIZE = 5;

function pick(value, allowed, fallback) {
  return allowed.includes(value) ? value : fallback;
}

export function parseFilters(rawParams = {}) {
  const raw = (key) => {
    const value = rawParams[key];
    return Array.isArray(value) ? value[0] : value;
  };

  const ratingRaw = Number.parseInt(raw("rating") ?? "", 10);
  const pageRaw = Number.parseInt(raw("page") ?? "", 10);

  return {
    range: pick(raw("range"), RANGES.map((r) => r.id), FILTER_DEFAULTS.range),
    platform: pick(
      raw("platform"),
      PLATFORMS.map((p) => p.id),
      FILTER_DEFAULTS.platform,
    ),
    location: pick(
      raw("location"),
      LOCATIONS.map((l) => l.id),
      FILTER_DEFAULTS.location,
    ),
    sort: pick(raw("sort"), SORTS.map((s) => s.id), FILTER_DEFAULTS.sort),
    rating: ratingRaw >= 1 && ratingRaw <= 5 ? ratingRaw : null,
    page: Number.isFinite(pageRaw) && pageRaw > 0 ? pageRaw : 1,
  };
}

/** Build a clean query string, omitting anything still at its default. */
export function buildQuery(filters) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value === null || value === undefined || value === "") continue;
    if (String(value) === FILTER_DEFAULTS[key]) continue;
    search.set(key, String(value));
  }
  return search.toString();
}
