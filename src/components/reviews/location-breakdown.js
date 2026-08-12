"use client";

import { LocationBars } from "@/components/charts/location-bars";
import { useFilters } from "./filter-provider";

/**
 * Connects the location comparison to the URL filter state, so selecting a bar
 * scopes the whole page — the same control the location menu in the filter row
 * drives, reachable from the chart.
 */
export function LocationBreakdown({ locations }) {
  const { filters, setFilters } = useFilters();

  return (
    <LocationBars
      locations={locations}
      selected={filters.location}
      onSelect={(location) => setFilters({ location })}
    />
  );
}
