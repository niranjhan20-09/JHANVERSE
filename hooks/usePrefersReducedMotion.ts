"use client";

import { useEffect, useState } from "react";

/**
 * Tracks the visitor's OS-level reduced-motion preference (`prefers-reduced-motion`).
 * Framer Motion honors this automatically via <MotionConfig reducedMotion="user">,
 * and our Three.js / React Three Fiber desk scene reads this hook so camera
 * parallax and continuous animations calm down for sensitive visitors.
 */
export function usePrefersReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return prefersReduced;
}
