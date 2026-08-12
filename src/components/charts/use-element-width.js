"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Measure a container so SVG charts can be laid out in real pixels.
 *
 * The alternative — a fixed viewBox stretched with `preserveAspectRatio="none"`
 * — distorts stroke widths and text, so every mark spec (2px lines, 4px radii,
 * 8px markers) would only be correct at one viewport size.
 *
 * The initial value is used for the server render and the first client render
 * alike, so hydration matches; the observer corrects it on mount.
 */
export function useElementWidth(initialWidth = 640) {
  const ref = useRef(null);
  const [width, setWidth] = useState(initialWidth);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const measure = (next) => {
      if (next > 0) setWidth(Math.round(next));
    };

    measure(element.getBoundingClientRect().width);

    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) measure(entry.contentRect.width);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [ref, width];
}
