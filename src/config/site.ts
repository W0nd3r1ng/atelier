export const siteConfig = {
  name: "ATELIER",
  tagline: "Ideas. Crafted into impact.",
  description:
    "A creative and technology studio building brands, digital experiences, and intelligent solutions.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  pillars: ["Strategy", "Creativity", "Development", "Intelligence"],
  heroEyebrow: "INDEPENDENT CREATIVE & TECHNOLOGY STUDIO",
  statementWords: ["Strategy", "Creativity", "Development", "Intelligence"],
  intelligencePrompts: [
    "I want to grow my business online.",
    "I need a website or e-commerce platform.",
    "I want to improve my brand identity.",
    "I want to automate business processes.",
    "Show me projects similar to my business.",
  ],
  labsPreviews: ["AI Studio", "Data Studio", "Commerce Lab", "Automation Lab"],
  socialLinks: [] as { label: string; href: string }[],
} as const;
