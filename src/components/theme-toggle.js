"use client";

import { useSyncExternalStore } from "react";
import { Menu } from "@/components/ui/menu";
import { MoonIcon, SunIcon } from "@/components/icons";

const OPTIONS = [
  { id: "dark", label: "Dark" },
  { id: "light", label: "Light" },
  { id: "system", label: "Match system" },
];

const STORAGE_KEY = "caliper-theme";

/**
 * The theme lives on <html data-theme> and in localStorage — both external
 * systems — so it is read with `useSyncExternalStore` rather than mirrored into
 * component state inside an effect. The server snapshot is "dark", which is
 * also what an unstamped document renders as, so hydration matches; changes
 * made in another tab arrive through the storage event.
 */
const listeners = new Set();

function subscribe(onChange) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getSnapshot() {
  return document.documentElement.getAttribute("data-theme") ?? "dark";
}

function getServerSnapshot() {
  return "dark";
}

function applyTheme(next) {
  const root = document.documentElement;
  if (next === "dark") {
    // Dark is the default, so it needs no stamp — but the choice is still
    // remembered, otherwise "match system" could not be distinguished from it.
    root.removeAttribute("data-theme");
  } else {
    root.setAttribute("data-theme", next);
  }
  window.localStorage.setItem(STORAGE_KEY, next);
  for (const listener of listeners) listener();
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <Menu
      label="Theme"
      menuLabel="Colour theme"
      value={theme}
      options={OPTIONS}
      onChange={applyTheme}
      iconOnly
      align="end"
      triggerClassName="px-2.5 text-ink-2"
      icon={
        <>
          {/* Dark is the default, so the moon shows unless the light theme is
              active — the `light` variant is the one this app defines. */}
          <MoonIcon size={17} className="light:hidden" />
          <SunIcon size={17} className="hidden light:block" />
        </>
      }
    />
  );
}
