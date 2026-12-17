import type { ElementType, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type GlassPanelProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  variant?: "base" | "strong";
  glow?: boolean;
  radius?: "md" | "lg";
  interactive?: boolean;
};

export function GlassPanel({
  as: Component = "div",
  variant = "base",
  glow = false,
  radius = "md",
  interactive = false,
  className,
  ...props
}: GlassPanelProps) {
  return (
    <Component
      className={cn(
        variant === "strong" ? "glass-strong" : "glass",
        glow && "glass-glow",
        radius === "lg" && "rounded-3xl",
        interactive &&
          "transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5",
        className,
      )}
      {...props}
    />
  );
}
