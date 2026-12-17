// PLACEHOLDER, DO NOT SHIP
// DRAFT COPY — agency to approve.

import type { Service } from "@/types/content";

export const seedServices: Service[] = [
  {
    slug: "creative-direction",
    number: "01",
    title: "Creative Direction",
    tagline: "Distinctive identities and visual systems.",
    problem: "Businesses need a clear, distinctive visual language.",
    provides: [
      "Brand identity and visual systems",
      "Graphic design and creative direction",
      "Content design and visual storytelling",
    ],
    deliverables: ["Visual identity", "Brand guidelines", "Campaign concepts"],
    process: [
      {
        title: "Discover",
        description: "Align on the brand, audience, and ambition.",
      },
      {
        title: "Define",
        description: "Shape the creative territory and visual principles.",
      },
      {
        title: "Create",
        description: "Build, test, and refine the identity system.",
      },
    ],
    order: 1,
    visible: true,
  },
  {
    slug: "digital-growth",
    number: "02",
    title: "Digital Growth",
    tagline: "Content and campaigns that build momentum.",
    problem: "Businesses need consistent, measurable audience growth.",
    provides: [
      "Social media management",
      "Content strategy and campaign management",
      "Digital marketing and performance reporting",
    ],
    deliverables: ["Channel plan", "Campaign assets", "Reporting system"],
    process: [
      {
        title: "Assess",
        description: "Review channels, audiences, and performance.",
      },
      {
        title: "Plan",
        description: "Prioritize content and campaign opportunities.",
      },
      {
        title: "Optimize",
        description: "Measure, learn, and improve the programme.",
      },
    ],
    order: 2,
    visible: true,
  },
  {
    slug: "digital-development",
    number: "03",
    title: "Digital Development",
    tagline: "Useful websites, platforms, and business systems.",
    problem:
      "Businesses need digital products that are dependable and easy to use.",
    provides: [
      "Websites and e-commerce",
      "Web applications",
      "Custom business systems, dashboards, and integrations",
    ],
    deliverables: ["UX and UI", "Responsive build", "CMS integration"],
    process: [
      {
        title: "Map",
        description: "Document requirements and product journeys.",
      },
      {
        title: "Build",
        description: "Implement the experience in focused iterations.",
      },
      {
        title: "Launch",
        description: "Test, deploy, and establish a support path.",
      },
    ],
    order: 3,
    visible: true,
  },
  {
    slug: "ai-intelligence",
    number: "04",
    title: "AI & Intelligence",
    tagline: "Purposeful automation and intelligent tools.",
    problem: "Businesses need AI applied to practical, measurable workflows.",
    provides: [
      "AI assistants and RAG experiences",
      "Workflow automation",
      "Business integrations and intelligent applications",
    ],
    deliverables: ["Use-case strategy", "Prototype", "Measured implementation"],
    process: [
      {
        title: "Frame",
        description: "Identify the highest-value, grounded use case.",
      },
      {
        title: "Prototype",
        description: "Validate the experience and data requirements.",
      },
      {
        title: "Deliver",
        description: "Integrate, monitor, and improve the system.",
      },
    ],
    order: 4,
    visible: true,
  },
];
