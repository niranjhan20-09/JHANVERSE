"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

/**
 * Purposeful scroll-reveal wrapper using Framer Motion.
 * Uses `viewport={{ once: true, amount: 0.2 }}` so content fades into view
 * smoothly once and never hides again on scroll-up.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  yOffset = 18,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
