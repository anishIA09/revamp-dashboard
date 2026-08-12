"use client";

import { Menu } from "@/components/ui/menu";
import { useFilters } from "./filter-provider";
import {
  CalendarIcon,
  CloseIcon,
  FacebookIcon,
  FilterIcon,
  GoogleIcon,
  LocationIcon,
  StarIcon,
} from "@/components/icons";
import { LOCATIONS, PLATFORMS, RANGES } from "@/lib/data";

/**
 * One filter row, above everything it scopes.
 *
 * Every card below re-renders against the same slice, so the tiles, the charts
 * and the feed can never disagree. Date range comes first because it is the
 * control readers reach for; presets before any custom range.
 */
export function FilterBar() {
  const { filters, setFilters } = useFilters();

  const rangeOptions = RANGES.map((range) => ({ id: range.id, label: range.label }));

  const locationOptions = LOCATIONS.map((location) => ({
    id: location.id,
    label: location.id === "all" ? location.name : location.name.replace("Royal Enfield — ", ""),
    hint: location.city || undefined,
  }));

  const activeRating = filters.rating;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Menu
          label="Date range"
          menuLabel="Date range"
          value={filters.range}
          options={rangeOptions}
          onChange={(range) => setFilters({ range })}
          icon={<CalendarIcon size={16} className="shrink-0 text-ink-3" />}
          align="start"
          footer={
            <button
              type="button"
              className="w-full rounded-md py-1 text-left text-sm text-accent-ink transition-colors hover:underline"
            >
              Custom range…
            </button>
          }
        />

        {/* Three options, so a segmented control beats a menu: the current
            platform stays visible instead of hiding behind a trigger. */}
        <fieldset className="flex shrink-0 items-center gap-0.5 rounded-lg border border-hairline bg-surface-2 p-0.5">
          <legend className="sr-only">Platform</legend>
          {PLATFORMS.map((platform) => {
            const active = filters.platform === platform.id;
            return (
              <button
                key={platform.id}
                type="button"
                onClick={() => setFilters({ platform: platform.id })}
                aria-pressed={active}
                className={`inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-surface-1 text-ink-1 shadow-card"
                    : "text-ink-2 hover:text-ink-1"
                }`}
              >
                {platform.id === "google" ? <GoogleIcon size={15} /> : null}
                {platform.id === "facebook" ? <FacebookIcon size={15} /> : null}
                {platform.short}
              </button>
            );
          })}
        </fieldset>

        <Menu
          label="Location"
          menuLabel="Location"
          value={filters.location}
          options={locationOptions}
          onChange={(location) => setFilters({ location })}
          icon={<LocationIcon size={16} className="shrink-0 text-ink-3" />}
          align="start"
          triggerClassName="max-w-[13rem]"
        />

        <button
          type="button"
          className="ml-auto inline-flex h-9 items-center gap-2 rounded-lg border border-hairline bg-surface-1 px-3 text-sm font-medium text-ink-1 shadow-card transition-colors hover:bg-surface-2"
        >
          <FilterIcon size={16} className="text-ink-3" />
          More filters
        </button>
      </div>

      {/* Active refinements that were set from a chart, so they stay visible
          and removable from the filter row rather than only in the chart. */}
      {activeRating ? (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-ink-3">Refined by</span>
          <button
            type="button"
            onClick={() => setFilters({ rating: null })}
            className="inline-flex h-7 items-center gap-1.5 rounded-full border border-hairline bg-surface-2 pl-2.5 pr-2 text-xs font-medium text-ink-1 transition-colors hover:bg-surface-3"
          >
            <StarIcon size={12} filled className="text-gold" />
            {activeRating} star only
            <CloseIcon size={13} className="text-ink-3" />
            <span className="sr-only">Clear rating filter</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
