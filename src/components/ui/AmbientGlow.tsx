import { cn } from "@/lib/utils";

type AmbientGlowProps = {
  size?: string;
  x?: string;
  y?: string;
  opacity?: number;
  className?: string;
};

export function AmbientGlow({
  size = "40rem",
  x = "50%",
  y = "50%",
  opacity = 0.18,
  className,
}: AmbientGlowProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute", className)}
      style={{
        width: size,
        height: size,
        left: x,
        top: y,
        transform: "translate(-50%, -50%)",
        background:
          "radial-gradient(closest-side, rgb(255 79 163 / " +
          opacity +
          "), transparent)",
      }}
    />
  );
}
