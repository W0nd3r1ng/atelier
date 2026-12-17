"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PointerGlow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = element.getBoundingClientRect();
        element.style.setProperty(
          "--mx",
          `${((event.clientX - rect.left) / rect.width) * 100}%`,
        );
        element.style.setProperty(
          "--my",
          `${((event.clientY - rect.top) / rect.height) * 100}%`,
        );
      });
    };
    element.addEventListener("pointermove", update);
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener("pointermove", update);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "bg-[radial-gradient(circle_at_var(--mx,_75%)_var(--my,_35%),rgb(255_255_255/0.10),transparent_18%)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
