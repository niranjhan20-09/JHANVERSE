"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which page section is currently active in the viewport.
 *
 * Why scroll-position geometry instead of IntersectionObserver ratios?
 * With tall sections + a short final section (`#contact` + Footer),
 * IntersectionObserver's shrunk rootMargin often keeps the previous section
 * (`#lab / journal`) selected even when the visitor scrolls all the way down.
 * Checking `getBoundingClientRect().top` plus a bottom-of-page guard guarantees
 * every section — including `Contact` — highlights accurately.
 */
export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "home");

  useEffect(() => {
    let rafId = 0;

    const computeActive = () => {
      rafId = 0;
      const elements = sectionIds
        .map((id) => ({ id, el: document.getElementById(id) }))
        .filter((item): item is { id: string; el: HTMLElement } => item.el !== null);

      if (elements.length === 0) return;

      // If scrolled to the very bottom of the document, highlight the final section (Contact)
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 64;
      if (nearBottom) {
        setActiveId(elements[elements.length - 1].id);
        return;
      }

      // Otherwise pick the last section whose top crossed the reading line (~30% from top)
      const activationLine = Math.max(120, window.innerHeight * 0.32);
      let current = elements[0].id;
      for (const item of elements) {
        if (item.el.getBoundingClientRect().top <= activationLine) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    const schedule = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(computeActive);
      }
    };

    computeActive();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sectionIds]);

  return activeId;
}
