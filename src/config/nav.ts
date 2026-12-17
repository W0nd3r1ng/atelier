import { features } from "@/config/features";

export const navItems = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  ...(features.labs !== "off" ? [{ label: "Labs", href: "/labs" }] : []),
  { label: "Studio", href: "/studio" },
  ...(features.intelligence !== "off"
    ? [{ label: "Intelligence", href: "/intelligence" }]
    : []),
  { label: "Contact", href: "/contact" },
] as const;
