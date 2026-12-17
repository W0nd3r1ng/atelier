import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Tone = "obsidian" | "graphite" | "glow-right" | "glow-center" | "grid";

export function SectionShell({
  tone = "obsidian",
  className,
  ...props
}: HTMLAttributes<HTMLElement> & { tone?: Tone }) {
  return (
    <section
      className={cn(
        "relative",
        tone === "obsidian" && "bg-bg",
        tone === "graphite" && "bg-surface",
        tone === "glow-right" &&
          "bg-[radial-gradient(circle_at_92%_50%,rgb(255_79_163/0.12),transparent_28%),var(--color-bg)]",
        tone === "glow-center" &&
          "bg-[radial-gradient(circle_at_50%_50%,rgb(255_79_163/0.12),transparent_32%),var(--color-bg)]",
        tone === "grid" && "bg-bg",
        className,
      )}
      {...props}
    />
  );
}
