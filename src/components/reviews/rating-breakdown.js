"use client";

import { RatingDistribution } from "@/components/charts/rating-distribution";
import { useFilters } from "./filter-provider";

/**
 * Connects the star distribution to the URL filter state, so selecting a band
 * scopes the feed below and the refinement shows up in the filter row.
 */
export function RatingBreakdown({ ratings }) {
  const { filters, setFilters } = useFilters();

  return (
    <RatingDistribution
      ratings={ratings}
      selected={filters.rating}
      onSelect={(stars) => setFilters({ rating: stars })}
    />
  );
}
