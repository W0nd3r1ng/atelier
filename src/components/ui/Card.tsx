import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-card border-border bg-surface duration-base border transition-transform hover:-translate-y-1",
        className,
      )}
      {...props}
    />
  );
}
