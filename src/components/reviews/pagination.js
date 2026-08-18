"use client";

import { useFilters } from "./filter-provider";
import { ChevronLeft, ChevronRight } from "@/components/icons";

/**
 * Pagination that stays usable on a phone: the full number strip on wider
 * screens, a plain "Page x of y" below it.
 */
export function Pagination({ page, totalPages, totalItems, pageSize }) {
  const { setFilters } = useFilters();
  if (totalPages <= 1) return null;

  const first = (page - 1) * pageSize + 1;
  const last = Math.min(page * pageSize, totalItems);

  return (
    <nav
      aria-label="Review pages"
      className="flex flex-col gap-3 border-t border-hairline pt-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="order-2 text-xs text-ink-3 sm:order-1">
        Showing <span className="tnum font-medium text-ink-2">{first}</span>–
        <span className="tnum font-medium text-ink-2">{last}</span> of{" "}
        <span className="tnum font-medium text-ink-2">{totalItems}</span> reviews
      </p>

      <div className="order-1 flex items-center justify-between gap-2 sm:order-2 sm:justify-end">
        <PageButton
          onClick={() => setFilters({ page: page - 1 })}
          disabled={page <= 1}
          label="Previous page"
        >
          <ChevronLeft size={16} />
          <span className="hidden sm:inline">Previous</span>
        </PageButton>

        <ul className="hidden items-center gap-1 sm:flex">
          {pageWindow(page, totalPages).map((entry, index) =>
            entry === "gap" ? (
              <li
                key={`gap-${index}`}
                aria-hidden="true"
                className="px-1 text-sm text-ink-3"
              >
                …
              </li>
            ) : (
              <li key={entry}>
                <button
                  type="button"
                  onClick={() => setFilters({ page: entry })}
                  aria-current={entry === page ? "page" : undefined}
                  className={`tnum inline-flex size-9 items-center justify-center rounded-lg text-sm transition-colors ${
                    entry === page
                      ? "bg-accent-solid font-semibold text-on-accent"
                      : "font-medium text-ink-2 hover:bg-surface-2"
                  }`}
                >
                  {entry}
                  <span className="sr-only">{` page ${entry}`}</span>
                </button>
              </li>
            ),
          )}
        </ul>

        <p className="tnum text-sm font-medium text-ink-2 sm:hidden">
          Page {page} of {totalPages}
        </p>

        <PageButton
          onClick={() => setFilters({ page: page + 1 })}
          disabled={page >= totalPages}
          label="Next page"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight size={16} />
        </PageButton>
      </div>
    </nav>
  );
}

function PageButton({ onClick, disabled, label, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-hairline bg-surface-1 px-2.5 text-sm font-medium text-ink-1 shadow-card transition-colors hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-surface-1 sm:px-3"
    >
      {children}
    </button>
  );
}

/** 1 … 4 5 6 … 12 — keeps the strip a fixed width at any page count. */
function pageWindow(page, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }
  const pages = new Set([1, totalPages, page]);
  if (page - 1 > 1) pages.add(page - 1);
  if (page + 1 < totalPages) pages.add(page + 1);
  if (page <= 3) pages.add(2).add(3);
  if (page >= totalPages - 2) pages.add(totalPages - 1).add(totalPages - 2);

  const sorted = [...pages].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);
  const output = [];
  let previous = 0;
  for (const value of sorted) {
    if (previous && value - previous > 1) output.push("gap");
    output.push(value);
    previous = value;
  }
  return output;
}
