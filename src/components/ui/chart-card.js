"use client";

import { useId, useState } from "react";
import { ChartIcon, TableIcon } from "@/components/icons";

/**
 * Frame shared by every chart on the page.
 *
 * Each chart ships a table-view twin: the WCAG-clean equivalent where every
 * value is plain text. That is what lets the light end of an ordinal ramp and
 * the sub-3:1 fills stay legal, and it means a tooltip never gates a number.
 */
export function ChartCard({
  title,
  subtitle,
  table,
  children,
  footer,
  className = "",
  bodyClassName = "",
  glow = false,
}) {
  const [view, setView] = useState("chart");
  const panelId = useId();

  return (
    <section
      className={`panel panel-sheen flex flex-col ${glow ? "panel-glow" : ""} ${className}`}
      aria-label={title}
    >
      <header className="flex items-start justify-between gap-3 px-4 pt-4 sm:px-5 sm:pt-5">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-ink-1">{title}</h2>
          {subtitle ? (
            <p className="mt-0.5 text-xs text-ink-3">{subtitle}</p>
          ) : null}
        </div>

        {table ? (
          <div
            role="group"
            aria-label={`${title} view`}
            className="flex shrink-0 items-center gap-0.5 rounded-lg bg-surface-2 p-0.5"
          >
            <ViewButton
              active={view === "chart"}
              onClick={() => setView("chart")}
              label="Chart view"
              controls={panelId}
            >
              <ChartIcon size={16} />
            </ViewButton>
            <ViewButton
              active={view === "table"}
              onClick={() => setView("table")}
              label="Table view"
              controls={panelId}
            >
              <TableIcon size={16} />
            </ViewButton>
          </div>
        ) : null}
      </header>

      <div
        id={panelId}
        className={`flex flex-1 flex-col px-4 pb-4 pt-3 sm:px-5 sm:pb-5 ${bodyClassName}`}
      >
        {view === "chart" ? children : table}
      </div>

      {footer ? (
        <div className="border-t border-hairline px-4 py-3 sm:px-5">{footer}</div>
      ) : null}
    </section>
  );
}

function ViewButton({ active, onClick, label, controls, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-controls={controls}
      title={label}
      className={`inline-flex size-7 items-center justify-center rounded-md transition-colors ${
        active
          ? "bg-surface-1 text-ink-1 shadow-card"
          : "text-ink-3 hover:text-ink-1"
      }`}
    >
      {children}
      <span className="sr-only">{label}</span>
    </button>
  );
}

/** Consistent table styling for the chart twins. */
export function DataTable({ caption, columns, rows }) {
  return (
    <div className="scroll-subtle -mx-1 overflow-x-auto px-1">
      <table className="w-full min-w-[18rem] border-collapse text-sm">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr className="border-b border-hairline">
            {columns.map((column, index) => (
              <th
                key={column}
                scope="col"
                className={`py-2 text-xs font-medium text-ink-3 ${
                  index === 0 ? "text-left" : "text-right"
                }`}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="border-b border-hairline last:border-0"
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`py-2 ${
                    cellIndex === 0
                      ? "text-left text-ink-1"
                      : "tnum text-right text-ink-2"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
