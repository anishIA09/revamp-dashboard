"use client";

import { createContext, useContext, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { buildQuery } from "@/lib/filters";

const FilterContext = createContext(null);

/**
 * Holds the navigation behaviour for the filter row and exposes the pending
 * state of the in-flight transition.
 *
 * `children` is server-rendered content passed through a Client Component, so
 * the charts and the feed stay on the server while only the controls ship JS.
 */
export function FilterProvider({ filters, children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function setFilters(updates) {
    const merged = { ...filters, ...updates };
    // Changing any filter invalidates the current page number.
    if (!("page" in updates)) merged.page = 1;

    const query = buildQuery(merged);
    startTransition(() => {
      router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
    });
  }

  return (
    <FilterContext.Provider value={{ filters, setFilters, isPending }}>
      {children}
    </FilterContext.Provider>
  );
}

/**
 * While a new slice loads, the previous render is held at reduced opacity
 * rather than replaced by a skeleton: no layout jump, no flash, and the numbers
 * already on screen stay readable until the new ones arrive. The controls stay
 * at full strength so the row you are interacting with never dims.
 */
export function PendingFrame({ children, className = "" }) {
  const { isPending } = useFilters();
  return (
    <div
      aria-busy={isPending || undefined}
      className={`transition-opacity duration-150 ${
        isPending ? "opacity-60" : "opacity-100"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function useFilters() {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error("useFilters must be used inside a FilterProvider");
  }
  return context;
}
