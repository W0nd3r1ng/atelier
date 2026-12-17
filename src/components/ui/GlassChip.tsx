import type { AnchorHTMLAttributes } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type BaseProps = {
  active?: boolean;
  className?: string;
};

export function GlassChip({
  active = false,
  className,
  ...props
}: BaseProps & (AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })) {
  return (
    <Link
      {...props}
      className={cn(
        "glass rounded-pill inline-flex min-h-11 items-center px-4 py-2 text-sm",
        active && "glass-glow text-text",
        className,
      )}
    />
  );
}
