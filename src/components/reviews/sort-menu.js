"use client";

import { Menu } from "@/components/ui/menu";
import { useFilters } from "./filter-provider";
import { SORTS } from "@/lib/data";

export function SortMenu() {
  const { filters, setFilters } = useFilters();

  return (
    <Menu
      label="Sort by"
      menuLabel="Sort reviews by"
      value={filters.sort}
      options={SORTS}
      onChange={(sort) => setFilters({ sort })}
      align="end"
      triggerClassName="max-w-[14rem]"
    />
  );
}
