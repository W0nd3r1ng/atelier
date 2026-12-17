import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  className?: string;
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  className,
  id,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? (
        <p className="text-accent mb-4 text-xs font-semibold tracking-[0.24em] uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2 id={id} className="text-h2 font-semibold">
        {title}
      </h2>
    </div>
  );
}
