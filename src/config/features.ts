export type Mode = "off" | "preview" | "live";

const mode = (value?: string): Mode =>
  value === "live" || value === "preview" ? value : "off";

export const features = {
  labs: mode(process.env.NEXT_PUBLIC_FEATURE_LABS),
  intelligence: mode(process.env.NEXT_PUBLIC_FEATURE_INTELLIGENCE),
  hero3d: process.env.NEXT_PUBLIC_FEATURE_HERO_3D === "true",
} as const;
