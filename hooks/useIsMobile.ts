"use client";

import { useEffect, useState } from "react";

/**
 * Hydration-safe media query hook.
 * Returns `null` during SSR and the very first render pass, then resolves
 * to `true` or `false` on the client. Returning `null` avoids mismatching
 * server HTML against the user's real viewport width.
 */
export function useIsMobile(breakpointPx = 768): boolean | null {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const query = window.matchMedia(`(max-width: ${breakpointPx - 1}px)`);
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [breakpointPx]);

  return isMobile;
}
