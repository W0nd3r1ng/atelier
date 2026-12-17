import type { AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Tag({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "rounded-pill text-text-muted border border-white/15 px-3 py-1 text-xs",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function FilterChip({
  active = false,
  className,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { active?: boolean }) {
  return (
    <a
      aria-pressed={active}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-pill inline-flex min-h-11 items-center border px-4 text-sm transition-colors",
        active
          ? "border-accent bg-accent text-obsidian"
          : "text-text-muted hover:border-accent hover:text-text border-white/15",
        className,
      )}
      {...props}
    />
  );
}
