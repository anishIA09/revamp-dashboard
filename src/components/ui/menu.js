"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { CheckIcon, ChevronDown } from "@/components/icons";

/**
 * Single-select popover menu.
 *
 * Follows the dataviz reference spec for a selection list: preset rows rather
 * than a grid, selection marked by a 16px bold check, hover as a ghost wash so
 * it never competes with the selected row, and an optional footer behind a
 * hairline for the "custom" escape hatch.
 *
 * Keyboard: Enter/Space/ArrowDown opens, arrows + Home/End move, Enter selects,
 * Escape closes and returns focus to the trigger, Tab closes.
 */
export function Menu({
  label,
  value,
  options,
  onChange,
  icon,
  align = "end",
  triggerClassName = "",
  showValueInTrigger = true,
  iconOnly = false,
  footer,
  menuLabel,
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const itemRefs = useRef([]);
  const menuId = useId();

  const selected = options.find((o) => o.id === value);

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    setActiveIndex(-1);
    if (returnFocus) triggerRef.current?.focus();
  }, []);

  // Dismiss on outside pointer down and on Escape from anywhere in the subtree.
  useEffect(() => {
    if (!open) return;
    function onPointerDown(event) {
      if (!rootRef.current?.contains(event.target)) close(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, close]);

  useEffect(() => {
    if (open && activeIndex >= 0) itemRefs.current[activeIndex]?.focus();
  }, [open, activeIndex]);

  function openWith(index) {
    setOpen(true);
    setActiveIndex(index);
  }

  function onTriggerKeyDown(event) {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const current = options.findIndex((o) => o.id === value);
      openWith(current >= 0 ? current : 0);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      openWith(options.length - 1);
    }
  }

  function onItemKeyDown(event, index) {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setActiveIndex((index + 1) % options.length);
        break;
      case "ArrowUp":
        event.preventDefault();
        setActiveIndex((index - 1 + options.length) % options.length);
        break;
      case "Home":
        event.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        event.preventDefault();
        setActiveIndex(options.length - 1);
        break;
      case "Escape":
        event.preventDefault();
        close();
        break;
      case "Tab":
        close(false);
        break;
      default:
        break;
    }
  }

  function select(id) {
    onChange(id);
    close();
  }

  return (
    <div className="relative" ref={rootRef}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => (open ? close() : openWith(options.findIndex((o) => o.id === value)))}
        onKeyDown={onTriggerKeyDown}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={iconOnly ? (menuLabel ?? label) : undefined}
        className={`inline-flex h-9 max-w-full items-center gap-2 rounded-lg border border-hairline bg-surface-1 px-3 text-sm font-medium text-ink-1 shadow-card transition-colors hover:bg-surface-2 ${triggerClassName}`}
      >
        {icon}
        {iconOnly ? null : (
          <span className="truncate">
            {showValueInTrigger ? (selected?.label ?? label) : label}
          </span>
        )}
        <ChevronDown
          size={16}
          className={`shrink-0 text-ink-3 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open ? (
        <div
          id={menuId}
          role="menu"
          aria-label={menuLabel ?? label}
          className={`absolute z-40 mt-2 min-w-[15rem] overflow-hidden rounded-xl border border-hairline bg-surface-1 py-1.5 shadow-pop ${
            align === "end" ? "right-0" : "left-0"
          }`}
        >
          {options.map((option, index) => {
            const isSelected = option.id === value;
            return (
              <button
                key={option.id}
                ref={(node) => {
                  itemRefs.current[index] = node;
                }}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                tabIndex={index === activeIndex ? 0 : -1}
                onClick={() => select(option.id)}
                onKeyDown={(event) => onItemKeyDown(event, index)}
                onMouseEnter={() => setActiveIndex(index)}
                className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm text-ink-1 transition-colors hover:bg-surface-2 focus:bg-surface-2 focus:outline-none"
              >
                <span className="flex w-4 shrink-0 justify-center text-accent">
                  {isSelected ? <CheckIcon size={16} /> : null}
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-2">
                  {option.icon}
                  <span className={isSelected ? "font-semibold" : ""}>
                    {option.label}
                  </span>
                </span>
                {option.hint ? (
                  <span className="shrink-0 text-xs text-ink-3">{option.hint}</span>
                ) : null}
              </button>
            );
          })}

          {footer ? (
            <div className="mt-1.5 border-t border-hairline px-3 pt-2 pb-1">
              {footer}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
