// PLACEHOLDER, DO NOT SHIP

import type { Project } from "@/types/content";

const image = (
  number: string,
  width: number,
  height: number,
): Project["coverImage"] => ({
  src: `/placeholders/project-${number}.svg`,
  alt: `Placeholder mockup artwork for Sample Project ${number}`,
  width,
  height,
});

export const seedProjects: Project[] = [
  {
    id: "sample-project-01",
    slug: "sample-project-01",
    clientName: "Sample Client 01",
    title: "Sample Project 01",
    summary:
      "A placeholder brand identity and campaign system for local portfolio testing.",
    categories: ["branding"],
    services: ["creative-direction"],
    coverImage: image("01", 1600, 1000),
    gallery: [
      {
        ...image("01", 1600, 1000),
        caption: "Placeholder — browser mockup",
      },
    ],
    layoutHint: "feature",
    featured: true,
    order: 1,
    publishedAt: "2026-01-01T00:00:00.000Z",
    status: "active",
    caseStudy: {
      overview:
        "Sample Project 01 demonstrates an identity-led creative engagement.",
      challenge: "Create a clear visual system for a fictional organization.",
      objectives: [
        "Establish a coherent identity",
        "Prepare launch-ready assets",
      ],
      approach:
        "Build a focused concept, test it across applications, and document the system.",
      deliverables: ["Brand identity", "Visual guidelines", "Campaign concept"],
      results: [],
    },
    testimonial: {
      quote: "A clearly structured placeholder testimonial.",
      author: "Sample Reviewer",
      role: "Placeholder role",
    },
    relatedSlugs: ["sample-project-02", "sample-project-03"],
    isPlaceholder: true,
  },
  {
    id: "sample-project-02",
    slug: "sample-project-02",
    clientName: "Sample Client 02",
    title: "Sample Project 02",
    summary:
      "A placeholder social campaign built around a repeatable content system.",
    categories: ["social-media"],
    services: ["digital-growth"],
    coverImage: image("02", 800, 1000),
    gallery: [
      {
        ...image("02", 800, 1000),
        caption: "Placeholder — social poster mockup",
      },
    ],
    layoutHint: "tall",
    featured: true,
    order: 2,
    publishedAt: "2026-01-02T00:00:00.000Z",
    status: "active",
    caseStudy: {
      overview:
        "Sample Project 02 demonstrates a fictional social growth programme.",
      challenge: "Create consistency across a fictional campaign channel.",
      objectives: ["Plan repeatable content", "Create a campaign template"],
      approach:
        "Combine a channel plan with an adaptable set of visual formats.",
      deliverables: ["Content plan", "Campaign templates", "Reporting summary"],
      results: [
        {
          label: "Placeholder engagement",
          value: "Not verified",
          note: "Demonstration only",
        },
      ],
    },
    relatedSlugs: ["sample-project-01", "sample-project-04"],
    isPlaceholder: true,
  },
  {
    id: "sample-project-03",
    slug: "sample-project-03",
    clientName: "Sample Client 03",
    title: "Sample Project 03",
    summary:
      "A placeholder responsive website for testing editorial and commerce layouts.",
    categories: ["web-development"],
    services: ["digital-development"],
    coverImage: image("03", 1200, 800),
    gallery: [
      {
        ...image("03", 1200, 800),
        caption: "Placeholder — website mockup",
      },
    ],
    layoutHint: "standard",
    featured: true,
    order: 3,
    publishedAt: "2026-01-03T00:00:00.000Z",
    status: "active",
    caseStudy: {
      overview:
        "Sample Project 03 demonstrates a fictional digital development engagement.",
      challenge:
        "Present a fictional service offering clearly across screen sizes.",
      objectives: [
        "Define a usable information architecture",
        "Build a responsive visual system",
      ],
      approach:
        "Prototype key journeys, establish reusable components, and test responsive layouts.",
      deliverables: [
        "Website prototype",
        "Responsive UI",
        "CMS-ready structure",
      ],
      results: [],
    },
    testimonial: {
      quote: "A fictional testimonial used only to test the case-study block.",
      author: "Sample Contact",
    },
    relatedSlugs: ["sample-project-01", "sample-project-06"],
    isPlaceholder: true,
  },
  {
    id: "sample-project-04",
    slug: "sample-project-04",
    clientName: "Sample Client 04",
    title: "Sample Project 04",
    summary: "A placeholder operations dashboard and business system concept.",
    categories: ["systems"],
    services: ["digital-development"],
    coverImage: image("04", 2100, 900),
    gallery: [
      {
        ...image("04", 2100, 900),
        caption: "Placeholder — dashboard mockup",
      },
    ],
    layoutHint: "wide",
    featured: true,
    order: 4,
    publishedAt: "2026-01-04T00:00:00.000Z",
    status: "active",
    caseStudy: {
      overview:
        "Sample Project 04 demonstrates a fictional custom business system.",
      challenge: "Make sample operational information easier to understand.",
      objectives: [
        "Create a clear dashboard hierarchy",
        "Test repeatable workflows",
      ],
      approach: "Map the sample workflow and prototype a focused interface.",
      deliverables: [
        "System prototype",
        "Dashboard concepts",
        "Integration map",
      ],
      results: [
        {
          label: "Prototype status",
          value: "Demo",
          note: "Placeholder result",
        },
      ],
    },
    testimonial: {
      quote: "This is placeholder feedback for component testing.",
      author: "Sample Operations Lead",
    },
    isPlaceholder: true,
  },
  {
    id: "sample-project-05",
    slug: "sample-project-05",
    clientName: "Sample Client 05",
    title: "Sample Project 05",
    summary:
      "A placeholder AI assistant experience retained to test archived behavior.",
    categories: ["ai"],
    services: ["ai-intelligence"],
    coverImage: image("05", 800, 1000),
    gallery: [
      {
        ...image("05", 800, 1000),
        caption: "Placeholder — phone interface mockup",
      },
    ],
    layoutHint: "standard",
    featured: true,
    order: 5,
    publishedAt: "2026-01-05T00:00:00.000Z",
    status: "archived",
    caseStudy: {
      overview:
        "This archived sample is intentionally absent from published lists.",
      challenge: "Test archive filtering and direct-link behavior.",
      objectives: ["Verify hidden archive state"],
      approach: "Mark this fictional project as archived in the local seed.",
      deliverables: ["Placeholder archive test"],
      results: [],
    },
    isPlaceholder: true,
  },
  {
    id: "sample-project-06",
    slug: "sample-project-06",
    clientName: "Sample Client 06",
    title: "Sample Project 06",
    summary:
      "A second archived placeholder for testing cross-category archive behavior.",
    categories: ["branding", "web-development", "systems"],
    services: ["creative-direction", "digital-development"],
    coverImage: image("06", 1500, 1000),
    gallery: [
      {
        ...image("06", 1500, 1000),
        caption: "Placeholder — campaign grid mockup",
      },
    ],
    layoutHint: "wide",
    featured: false,
    order: 6,
    publishedAt: "2026-01-06T00:00:00.000Z",
    status: "archived",
    caseStudy: {
      overview:
        "This second archived sample should remain unavailable through public routes.",
      challenge:
        "Test archive behavior across branding and development categories.",
      objectives: ["Verify archived filtering"],
      approach: "Keep this project visible only in source data.",
      deliverables: ["Placeholder archive test"],
      results: [{ label: "Status", value: "Archived" }],
    },
    testimonial: {
      quote: "This archived testimonial should not appear publicly.",
      author: "Sample Archived Client",
    },
    isPlaceholder: true,
  },
  {
    id: "sample-project-07",
    slug: "sample-project-07",
    clientName: "Sample Client 07",
    title: "Sample Project 07",
    summary:
      "A placeholder commerce and systems project for reviewing the final editorial slot.",
    categories: ["web-development", "systems"],
    services: ["digital-development"],
    coverImage: image("07", 1600, 1000),
    gallery: [
      {
        ...image("07", 1600, 1000),
        caption: "Placeholder — commerce interface mockup",
      },
    ],
    layoutHint: "feature",
    featured: true,
    order: 7,
    publishedAt: "2026-01-07T00:00:00.000Z",
    status: "active",
    caseStudy: {
      overview:
        "Sample Project 07 demonstrates a fictional commerce and business-system engagement.",
      challenge:
        "Make a fictional product journey easier to understand across desktop and mobile.",
      objectives: [
        "Test an editorial commerce layout",
        "Present a repeatable system workflow",
      ],
      approach:
        "Combine a focused interface mockup with a clear digital-system hierarchy.",
      deliverables: [
        "Commerce interface concept",
        "Responsive system screens",
        "Integration map",
      ],
      results: [],
    },
    isPlaceholder: true,
  },
  {
    id: "sample-project-08",
    slug: "sample-project-08",
    clientName: "Sample Client 08",
    title: "Sample Project 08",
    summary:
      "A placeholder AI and brand project for completing the repeated editorial grid.",
    categories: ["branding", "ai"],
    services: ["creative-direction", "ai-intelligence"],
    coverImage: image("08", 2100, 900),
    gallery: [
      {
        ...image("08", 2100, 900),
        caption: "Placeholder — brand and AI concept mockup",
      },
    ],
    layoutHint: "wide",
    featured: true,
    order: 8,
    publishedAt: "2026-01-08T00:00:00.000Z",
    status: "active",
    caseStudy: {
      overview:
        "Sample Project 08 demonstrates a fictional brand and intelligent-tool engagement.",
      challenge:
        "Create a clear visual language for a fictional AI-enabled brand.",
      objectives: [
        "Unify brand and product language",
        "Prepare a coherent campaign concept",
      ],
      approach:
        "Prototype a shared visual system across a brand canvas and an intelligent interface.",
      deliverables: [
        "Brand and interface concepts",
        "Campaign canvas",
        "Prototype workflow",
      ],
      results: [
        {
          label: "Verification",
          value: "Not verified",
          note: "Placeholder only",
        },
      ],
    },
    testimonial: {
      quote: "A placeholder testimonial used only to test the review block.",
      author: "Sample Product Lead",
    },
    isPlaceholder: true,
  },
];
