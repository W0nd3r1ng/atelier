import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  labelledBy?: string;
}

export function Section({ className, labelledBy, ...props }: SectionProps) {
  return (
    <section
      aria-labelledby={labelledBy}
      className={cn("relative py-24 md:py-32", className)}
      {...props}
    />
  );
}
