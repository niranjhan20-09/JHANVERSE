"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Wraps the app in Framer Motion's <MotionConfig reducedMotion="user">.
 *
 * Why this is its own tiny client component:
 * `app/layout.tsx` stays a Server Component (good for SEO and faster initial
 * HTML), while only this lightweight motion provider opts into client rendering.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
