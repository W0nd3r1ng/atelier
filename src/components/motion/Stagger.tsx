"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { stagger } from "@/lib/motion";

export function Stagger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion ? undefined : "visible"}
      variants={stagger}
    >
      {children}
    </motion.div>
  );
}
